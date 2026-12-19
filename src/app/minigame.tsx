import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';
import { conceitosExemplo } from '../dados/conceitosExemplo';
import { useProgresso } from '../estado/ProgressoContexto';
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
  const { registrarAcerto, registrarErro } = useProgresso();

  const [materiaAtual, setMateriaAtual] = useState<string | null>(null);
  const [fila, setFila] = useState<Conceito[]>([]);
  const [indice, setIndice] = useState(0);
  const [marcada, setMarcada] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [confirmada, setConfirmada] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [xpGanho, setXpGanho] = useState(0);
  const [xpGanhoTotal, setXpGanhoTotal] = useState(0);

  const conceito = fila[indice];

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
      registrarAcerto(xp);
    } else {
      registrarErro();
    }
    setConfirmada(true);
  }

  function continuar() {
    if (indice + 1 >= fila.length) {
      Alert.alert(
        'Rodada concluída',
        `Acertos: ${acertos} de ${fila.length}. XP ganho: ${xpGanhoTotal}.`,
        [{ text: 'OK', onPress: () => setMateriaAtual(null) }]
      );
      return;
    }
    setIndice(indice + 1);
    setMarcada(null);
    setConfirmada(false);
    setXpGanho(0);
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
            setMateriaAtual(null);
            setFila([]);
            setIndice(0);
          },
        },
      ]
    );
  }

  if (materiaAtual && conceito) {
    const acertou = marcada === conceito.gabarito;

    return (
      <View style={styles.tela}>
        <ScrollView contentContainerStyle={styles.conteudo}>
          <View style={styles.cabecalho}>
            <Pressable onPress={desistir} style={styles.desistir}>
              <Text style={styles.textoDesistir}>Desistir</Text>
            </Pressable>
            <Text style={styles.contador}>
              {indice + 1} / {fila.length}
            </Text>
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
                onPress={() => setMarcada(alt.letra)}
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

          {!confirmada && (
            <View style={styles.linhaBotoes}>
              <Pressable style={styles.botaoConfirmar} onPress={confirmar}>
                <Text style={styles.textoConfirmar}>Confirmar</Text>
              </Pressable>
            </View>
          )}

          {confirmada && (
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

        {confirmada && (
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
  contador: {
    color: Cores.textoDiscreto,
    fontSize: 14,
    fontWeight: '700',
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
});