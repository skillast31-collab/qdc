import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';
import { conceitosExemplo } from '../dados/conceitosExemplo';
import { useProgresso } from '../estado/ProgressoContexto';
import { progressoNivelMateria } from '../regras/nivelMateria';
import { calcularXpConceito } from '../regras/xpConceito';
import { Conceito } from '../tipos/conceito';

const MATERIAS = [
  'Língua Portuguesa',
  'Matemática',
  'Raciocínio Lógico',
  'Informática',
  'Ciências',
  'História',
  'Geografia',
  'Direito Administrativo',
  'Direito Constitucional',
  'Legislação',
  'Inglês',
  'Misturar tudo',
];

type Modo = 'livre' | 'relogio' | 'sobrevivencia' | 'frenesi';

function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export default function Minigame() {
  const router = useRouter();
  const { registrarAcerto, registrarErro, acertosPorMateria } = useProgresso();

  const [modo, setModo] = useState<Modo>('livre');
  const [materiaAtual, setMateriaAtual] = useState<string | null>(null);
  const [fila, setFila] = useState<Conceito[]>([]);
  const [indice, setIndice] = useState(0);
  const [marcada, setMarcada] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [confirmada, setConfirmada] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [xpGanho, setXpGanho] = useState(0);
  const [xpGanhoTotal, setXpGanhoTotal] = useState(0);

  const [tempo, setTempo] = useState(60);
  const [rodadaAtiva, setRodadaAtiva] = useState(false);

  const [vidas, setVidas] = useState(3);
  const [acertosSeguidos, setAcertosSeguidos] = useState(0);

  const [multiplicador, setMultiplicador] = useState(1);
  const [multiplicadorMax, setMultiplicadorMax] = useState(1);

  const [erradosNaRodada, setErradosNaRodada] = useState<Conceito[]>([]);
  const [flashcard, setFlashcard] = useState<Conceito | null>(null);
  const [flashVirado, setFlashVirado] = useState(false);
  const [flashRespondido, setFlashRespondido] = useState(false);
  const [contadorQuestoes, setContadorQuestoes] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const conceito = fila[indice];

  useEffect(() => {
    if (modo !== 'relogio' && modo !== 'frenesi') return;
    if (!rodadaAtiva) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTempo((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          finalizarRodada(modo === 'frenesi' ? 'Frenesi encerrado' : 'Tempo esgotado');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [modo, rodadaAtiva]);

  function finalizarRodada(motivo: string) {
    setRodadaAtiva(false);
    const extra =
      modo === 'frenesi'
        ? ` Multiplicador máximo: x${multiplicadorMax}.`
        : '';
    Alert.alert(
      motivo,
      `Acertos: ${acertos} de ${fila.length}. XP ganho: ${xpGanhoTotal}.${extra}`,
      [
        {
          text: 'OK',
          onPress: () => {
            setMateriaAtual(null);
            setFila([]);
            setIndice(0);
          },
        },
      ]
    );
  }

  function abrirMateria(materia: string) {
    const pool =
      materia === 'Misturar tudo'
        ? conceitosExemplo
        : conceitosExemplo.filter((c) => c.materia === materia);

    if (pool.length === 0) {
      Alert.alert('Sem conceitos ainda', 'Essa matéria ainda não tem conceito de exemplo.');
      return;
    }

    setMateriaAtual(materia);
    setFila(embaralhar(pool));
    setIndice(0);
    setMarcada(null);
    setConfirmada(false);
    setAcertos(0);
    setXpGanho(0);
    setXpGanhoTotal(0);
    setTempo(modo === 'frenesi' ? 30 : 60);
    setVidas(3);
    setAcertosSeguidos(0);
    setMultiplicador(1);
    setMultiplicadorMax(1);
    setErradosNaRodada([]);
    setFlashcard(null);
    setFlashVirado(false);
    setFlashRespondido(false);
    setContadorQuestoes(0);
    setRodadaAtiva(true);
  }

  function talvezAbrirFlashcard() {
    if (modo === 'frenesi') return false;
    if ((contadorQuestoes + 1) % 5 !== 0) return false;
    const pool = erradosNaRodada.length > 0 ? erradosNaRodada : conceitosExemplo;
    const escolhido = pool[Math.floor(Math.random() * pool.length)];
    setFlashcard(escolhido);
    setFlashVirado(false);
    setFlashRespondido(false);
    return true;
  }

  function processarResposta(letra: 'A' | 'B' | 'C' | 'D') {
    if (!conceito) return;
    if (confirmada) return;

    const acertou = letra === conceito.gabarito;
    const xpBase = calcularXpConceito(conceito.dificuldade, acertou);

    if (modo === 'frenesi') {
      if (acertou) {
        const novoMult = Math.min(5, multiplicador + 1);
        const xpFinal = xpBase * novoMult;
        setMultiplicador(novoMult);
        setMultiplicadorMax((m) => Math.max(m, novoMult));
        setXpGanho(xpFinal);
        setXpGanhoTotal((v) => v + xpFinal);
        setAcertos((v) => v + 1);
        registrarAcerto(xpFinal, conceito.materia);
        setTempo((t) => Math.min(45, t + 2));
      } else {
        setMultiplicador(1);
        setXpGanho(0);
        registrarErro();
        setErradosNaRodada((v) => [...v, conceito]);
      }
      setMarcada(letra);
      setContadorQuestoes((c) => c + 1);
      setTimeout(() => {
        avancar();
      }, 250);
      return;
    }

    setMarcada(letra);
  }

  function confirmar() {
    if (!marcada || !conceito) {
      Alert.alert('Escolha uma alternativa', 'Marque uma alternativa antes de confirmar.');
      return;
    }
    const acertou = marcada === conceito.gabarito;
    const xp = calcularXpConceito(conceito.dificuldade, acertou);
    setXpGanho(xp);
    setXpGanhoTotal((v) => v + xp);

    if (acertou) {
      setAcertos((v) => v + 1);
      registrarAcerto(xp, conceito.materia);

      if (modo === 'relogio') {
        setTempo((t) => Math.min(90, t + 2));
      }
      if (modo === 'sobrevivencia') {
        const novosSeguidos = acertosSeguidos + 1;
        setAcertosSeguidos(novosSeguidos);
        if (novosSeguidos % 8 === 0) {
          setVidas((v) => Math.min(5, v + 1));
        }
      }
    } else {
      registrarErro();
      setErradosNaRodada((v) => [...v, conceito]);
      if (modo === 'sobrevivencia') {
        setAcertosSeguidos(0);
        setVidas((v) => {
          const novas = v - 1;
          if (novas <= 0) {
            setTimeout(() => finalizarRodada('GAME OVER'), 200);
          }
          return novas;
        });
      }
    }

    setContadorQuestoes((c) => c + 1);
    setConfirmada(true);
  }

  function avancar() {
    const precisaFlash = talvezAbrirFlashcard();
    setMarcada(null);
    setConfirmada(false);
    setXpGanho(0);
    if (precisaFlash) return;
    if (indice + 1 >= fila.length) {
      finalizarRodada('Rodada concluída');
      return;
    }
    setIndice(indice + 1);
  }

  function responderFlash(sabia: boolean) {
    if (!flashcard) return;
    if (sabia) {
      const xpBonus = 8;
      setXpGanhoTotal((v) => v + xpBonus);
      registrarAcerto(xpBonus, flashcard.materia);
    }
    setFlashRespondido(true);
  }

  function fecharFlashcard() {
    setFlashcard(null);
    if (indice + 1 >= fila.length) {
      finalizarRodada('Rodada concluída');
      return;
    }
    setIndice(indice + 1);
  }

  function continuar() {
    if (modo === 'sobrevivencia' && vidas <= 0) return;
    avancar();
  }

  function desistir() {
    Alert.alert(
      'Desistir da rodada?',
      'A rodada atual será descartada.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Desistir',
          style: 'destructive',
          onPress: () => {
            if (timerRef.current) clearInterval(timerRef.current);
            setRodadaAtiva(false);
            setMateriaAtual(null);
            setFila([]);
            setIndice(0);
            setFlashcard(null);
          },
        },
      ]
    );
  }

  if (flashcard) {
    return (
      <View style={styles.tela}>
        <ScrollView contentContainerStyle={styles.conteudo}>
          <Text style={styles.materiaTag}>FLASHCARD · {flashcard.materia}</Text>
          <Text style={styles.enunciado}>{flashcard.enunciado}</Text>

          {!flashVirado && (
            <Pressable style={styles.flashBotaoVirar} onPress={() => setFlashVirado(true)}>
              <Text style={styles.textoVirar}>Tocar para ver a resposta</Text>
            </Pressable>
          )}

          {flashVirado && (
            <View style={styles.flashResposta}>
              <Text style={styles.flashRespostaTitulo}>Resposta</Text>
              <Text style={styles.flashRespostaTexto}>
                {flashcard.alternativas.find((a) => a.letra === flashcard.gabarito)?.texto}
              </Text>
            </View>
          )}

          {flashVirado && !flashRespondido && (
            <View style={styles.linhaBotoes}>
              <Pressable style={styles.botaoFlashNao} onPress={() => responderFlash(false)}>
                <Text style={styles.textoFlashNao}>Não sabia</Text>
              </Pressable>
              <Pressable style={styles.botaoFlashSim} onPress={() => responderFlash(true)}>
                <Text style={styles.textoFlashSim}>Sabia</Text>
              </Pressable>
            </View>
          )}

          {flashRespondido && (
            <Pressable style={styles.botaoContinuar} onPress={fecharFlashcard}>
              <Text style={styles.textoContinuar}>Continuar</Text>
            </Pressable>
          )}
        </ScrollView>
      </View>
    );
  }

  if (materiaAtual && conceito) {
    const acertou = marcada === conceito.gabarito;
    const acertosDaMateria = acertosPorMateria[conceito.materia] ?? 0;
    const progressoMat = progressoNivelMateria(acertosDaMateria);

    return (
      <View style={styles.tela}>
        <ScrollView contentContainerStyle={styles.conteudo}>
          <View style={styles.cabecalho}>
            <Pressable onPress={desistir} style={styles.desistir}>
              <Text style={styles.textoDesistir}>Desistir</Text>
            </Pressable>
            <View style={styles.placarTopo}>
              {modo === 'relogio' && <Text style={styles.placar}>⏱ {tempo}s</Text>}
              {modo === 'frenesi' && (
                <>
                  <Text style={styles.placar}>⏱ {tempo}s</Text>
                  <Text style={styles.placar}>x{multiplicador}</Text>
                </>
              )}
              {modo === 'sobrevivencia' && (
                <Text style={styles.placar}>{'❤️'.repeat(Math.max(0, vidas))}</Text>
              )}
              <Text style={styles.contador}>
                {indice + 1} / {fila.length}
              </Text>
            </View>
          </View>

          <View style={styles.escadaArea}>
            <Text style={styles.escadaTexto}>
              {conceito.materia} · Nível {progressoMat.nivel}
              {progressoMat.proximo
                ? ` (${progressoMat.atual}/${progressoMat.proximo})`
                : ' (máximo)'}
            </Text>
            <View style={styles.escadaFundo}>
              <View
                style={[
                  styles.escadaPreenchida,
                  {
                    width: progressoMat.proximo
                      ? `${Math.min(100, (progressoMat.atual / progressoMat.proximo) * 100)}%`
                      : '100%',
                  },
                ]}
              />
            </View>
          </View>

          <Text style={styles.materiaTag}>{materiaAtual}</Text>
          <Text style={styles.enunciado}>{conceito.enunciado}</Text>

          {conceito.alternativas.map((alt) => {
            const selecionada = marcada === alt.letra;
            const correta = confirmada && alt.letra === conceito.gabarito;
            const erradaMarcada = confirmada && selecionada && alt.letra !== conceito.gabarito;

            return (
              <Pressable
                key={alt.letra}
                disabled={confirmada}
                onPress={() => processarResposta(alt.letra)}
                style={[
                  styles.alternativa,
                  selecionada && !confirmada && styles.alternativaMarcada,
                  correta && styles.alternativaCorreta,
                  erradaMarcada && styles.alternativaErrada,
                ]}
              >
                <Text style={styles.letra}>{alt.letra}</Text>
                <Text style={styles.textoAlternativa}>{alt.texto}</Text>
              </Pressable>
            );
          })}

          {modo !== 'frenesi' && !confirmada && (
            <View style={styles.linhaBotoes}>
              <Pressable style={styles.botaoConfirmar} onPress={confirmar}>
                <Text style={styles.textoConfirmar}>Confirmar</Text>
              </Pressable>
            </View>
          )}

          {modo !== 'frenesi' && confirmada && (
            <View style={[styles.feedback, acertou ? styles.feedbackCerto : styles.feedbackErrado]}>
              <Text style={styles.veredito}>{acertou ? 'Certo!' : 'Errado.'}</Text>
              <Text style={styles.porque}>
                {acertou
                  ? `+${xpGanho} XP`
                  : `A alternativa correta é a ${conceito.gabarito}.`}
              </Text>

              {conceito.alternativas.map((alt) => (
                <View key={alt.letra} style={styles.itemExplicacao}>
                  <Text style={styles.itemTitulo}>
                    {alt.letra}
                    {alt.letra === conceito.gabarito ? ' · Correta' : ''}
                    {marcada === alt.letra ? ' · Você marcou' : ''}
                  </Text>
                  <Text style={styles.itemTexto}>{alt.texto}</Text>
                  <Text style={styles.itemExplicacaoTexto}>{alt.explicacao}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {modo !== 'frenesi' && confirmada && (
          <View style={styles.rodape}>
            <Pressable style={styles.botaoContinuar} onPress={continuar}>
              <Text style={styles.textoContinuar}>Continuar</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Pressable onPress={() => router.replace('/inicio')} style={styles.voltar}>
        <Text style={styles.textoVoltar}>← Voltar</Text>
      </Pressable>

      <Text style={styles.titulo}>MINIGAME</Text>
      <Text style={styles.subtitulo}>Conceitos rápidos</Text>

      <Text style={styles.secao}>Modo</Text>
      <View style={styles.modos}>
        {(['livre', 'relogio', 'sobrevivencia', 'frenesi'] as Modo[]).map((m) => (
          <Pressable
            key={m}
            onPress={() => setModo(m)}
            style={[styles.modoBotao, modo === m && styles.modoBotaoAtivo]}
          >
            <Text style={[styles.modoTexto, modo === m && styles.modoTextoAtivo]}>
              {m === 'livre'
                ? 'Livre'
                : m === 'relogio'
                ? 'Relógio'
                : m === 'sobrevivencia'
                ? 'Sobreviv.'
                : 'Frenesi'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.secao}>Matéria</Text>
      <View style={styles.grade}>
        {MATERIAS.map((materia) => (
          <Pressable
            key={materia}
            style={styles.materia}
            onPress={() => abrirMateria(materia)}
          >
            <Text style={styles.textoMateria}>{materia}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  tela: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 120,
  },
  voltar: {
    marginBottom: 18,
  },
  textoVoltar: {
    color: Cores.textoDiscreto,
    fontSize: 15,
    fontWeight: '600',
  },
  titulo: {
    color: Cores.roxoBorda,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 4,
  },
  subtitulo: {
    color: Cores.textoSecundario,
    fontSize: 14,
    marginBottom: 20,
  },
  secao: {
    color: Cores.textoDiscreto,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 8,
  },
  modos: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  modoBotao: {
    flex: 1,
    backgroundColor: Cores.fundoCartao,
    borderWidth: 1,
    borderColor: Cores.borda,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modoBotaoAtivo: {
    backgroundColor: Cores.roxo,
    borderColor: Cores.roxoBorda,
  },
  modoTexto: {
    color: Cores.textoDiscreto,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  modoTextoAtivo: {
    color: Cores.textoNormal,
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  materia: {
    width: '48%',
    backgroundColor: Cores.fundoCartao,
    borderWidth: 1,
    borderColor: Cores.roxoBorda,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  textoMateria: {
    color: Cores.textoClaro,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  desistir: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  textoDesistir: {
    color: Cores.textoSecundario,
    fontSize: 14,
    fontWeight: '600',
  },
  placarTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  placar: {
    color: Cores.laranjaSuave,
    fontSize: 15,
    fontWeight: '800',
  },
  contador: {
    color: Cores.textoDiscreto,
    fontSize: 14,
    fontWeight: '700',
  },
  escadaArea: {
    marginBottom: 14,
  },
  escadaTexto: {
    color: Cores.textoDiscreto,
    fontSize: 11,
    marginBottom: 4,
  },
  escadaFundo: {
    height: 6,
    backgroundColor: '#1e2942',
    borderRadius: 3,
    overflow: 'hidden',
  },
  escadaPreenchida: {
    height: '100%',
    backgroundColor: Cores.roxoBorda,
  },
  materiaTag: {
    color: Cores.roxoBorda,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
  },
  enunciado: {
    color: Cores.textoNormal,
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    marginBottom: 18,
  },
  alternativa: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Cores.fundoCartao,
    borderWidth: 1,
    borderColor: Cores.borda,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  alternativaMarcada: {
    borderColor: Cores.roxoBorda,
    backgroundColor: '#2a2448',
    borderWidth: 2,
  },
  alternativaCorreta: {
    borderColor: Cores.verde,
    backgroundColor: '#10331f',
  },
  alternativaErrada: {
    borderColor: '#e5484d',
    backgroundColor: '#3a1418',
  },
  letra: {
    color: Cores.roxoBorda,
    fontSize: 16,
    fontWeight: '800',
    marginRight: 10,
    marginTop: 1,
  },
  textoAlternativa: {
    flex: 1,
    color: Cores.textoClaro,
    fontSize: 15,
    lineHeight: 22,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  botaoConfirmar: {
    flex: 1,
    backgroundColor: Cores.verde,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  textoConfirmar: {
    color: Cores.textoBotao,
    fontSize: 16,
    fontWeight: '800',
  },
  feedback: {
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
  },
  feedbackCerto: {
    backgroundColor: '#0f2d1b',
    borderColor: Cores.verde,
  },
  feedbackErrado: {
    backgroundColor: '#301317',
    borderColor: '#e5484d',
  },
  veredito: {
    color: Cores.textoNormal,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 6,
  },
  porque: {
    color: Cores.textoClaro,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
  },
  itemExplicacao: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#24314b',
    paddingTop: 10,
  },
  itemTitulo: {
    color: Cores.textoNormal,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  itemTexto: {
    color: Cores.textoClaro,
    fontSize: 13,
    marginBottom: 4,
  },
  itemExplicacaoTexto: {
    color: Cores.textoSecundario,
    fontSize: 13,
    lineHeight: 19,
  },
  rodape: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 18,
    backgroundColor: Cores.fundo,
  },
  botaoContinuar: {
    backgroundColor: Cores.verde,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  textoContinuar: {
    color: Cores.textoBotao,
    fontSize: 18,
    fontWeight: '900',
  },
  flashBotaoVirar: {
    backgroundColor: Cores.roxo,
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: Cores.roxoBorda,
  },
  textoVirar: {
    color: Cores.textoNormal,
    fontSize: 16,
    fontWeight: '800',
  },
  flashResposta: {
    backgroundColor: Cores.fundoCartao,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Cores.roxoBorda,
    marginTop: 10,
  },
  flashRespostaTitulo: {
    color: Cores.roxoBorda,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  flashRespostaTexto: {
    color: Cores.textoClaro,
    fontSize: 16,
    lineHeight: 22,
  },
  botaoFlashNao: {
    flex: 1,
    backgroundColor: '#3a1418',
    borderWidth: 1,
    borderColor: '#e5484d',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  textoFlashNao: {
    color: Cores.textoClaro,
    fontSize: 15,
    fontWeight: '800',
  },
  botaoFlashSim: {
    flex: 1,
    backgroundColor: Cores.verde,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  textoFlashSim: {
    color: Cores.textoBotao,
    fontSize: 15,
    fontWeight: '800',
  },
});