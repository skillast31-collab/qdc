import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';
import { questoesExemplo } from '../dados/questoesExemplo';
import { useProgresso } from '../estado/ProgressoContexto';
import { calcularXpQuestao } from '../regras/xp';

export default function Questao() {
  const router = useRouter();
  const { registrarAcerto, registrarErro } = useProgresso();
  const [indice, setIndice] = useState(0);
  const [marcada, setMarcada] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [confirmada, setConfirmada] = useState(false);
  const [mostrarTodas, setMostrarTodas] = useState(false);
  const [xpGanho, setXpGanho] = useState(0);

  const questao = questoesExemplo[indice];
  if (!questao) return null;

  const acertou = marcada === questao.gabarito;

  function confirmar() {
    if (!marcada) {
      Alert.alert('Escolha uma alternativa', 'Marque uma alternativa antes de confirmar.');
      return;
    }
    const acertouAgora = marcada === questao.gabarito;
    const xp = calcularXpQuestao(questao.dificuldade, acertouAgora);
    setXpGanho(xp);
    if (acertouAgora) {
      registrarAcerto(xp);
    } else {
      registrarErro();
    }
    setConfirmada(true);
  }

  function continuar() {
    if (indice + 1 >= questoesExemplo.length) {
      Alert.alert('Fim da rodada', 'Você concluiu as 10 questões de exemplo.');
      router.replace('/inicio');
      return;
    }
    setIndice(indice + 1);
    setMarcada(null);
    setConfirmada(false);
    setMostrarTodas(false);
    setXpGanho(0);
  }

  function desistir() {
    Alert.alert(
      'Desistir da rodada?',
      'A rodada atual será descartada.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Desistir', style: 'destructive', onPress: () => router.replace('/inicio') },
      ]
    );
  }

  function voltar() {
    if (confirmada) return;
    setMarcada(null);
  }

  return (
    <View style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <Pressable onPress={desistir} style={styles.desistir}>
            <Text style={styles.textoDesistir}>Desistir</Text>
          </Pressable>
          <Text style={styles.contador}>
            {indice + 1} / {questoesExemplo.length}
          </Text>
        </View>

        <Text style={styles.fonte}>
          {questao.fonte} · {questao.materia} · {questao.tema}
        </Text>

        <Text style={styles.enunciado}>{questao.enunciado}</Text>

        {questao.alternativas.map((alt) => {
          const selecionada = marcada === alt.letra;
          const correta = confirmada && alt.letra === questao.gabarito;
          const erradaMarcada = confirmada && selecionada && alt.letra !== questao.gabarito;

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
            <Pressable style={styles.botaoVoltar} onPress={voltar}>
              <Text style={styles.textoVoltar}>Voltar</Text>
            </Pressable>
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
                ? `Você marcou a alternativa correta. +${xpGanho} XP`
                : `A alternativa correta é a ${questao.gabarito}.`}
            </Text>

            <Text style={styles.explicacaoCerta}>
              {questao.alternativas.find((a) => a.letra === questao.gabarito)?.explicacao}
            </Text>

            <Pressable onPress={() => setMostrarTodas(!mostrarTodas)}>
              <Text style={styles.verTodas}>
                {mostrarTodas ? 'Ocultar explicações' : 'Ver explicação de todas as alternativas'}
              </Text>
            </Pressable>

            {mostrarTodas &&
              questao.alternativas.map((alt) => (
                <View key={alt.letra} style={styles.itemExplicacao}>
                  <Text style={styles.itemTitulo}>
                    {alt.letra}
                    {alt.letra === questao.gabarito ? ' · Correta' : ''}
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

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 120,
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
  fonte: {
    color: Cores.textoSecundario,
    fontSize: 12,
    marginBottom: 12,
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
    borderColor: Cores.laranja,
    backgroundColor: '#2a3650',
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
    color: Cores.laranja,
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
  botaoVoltar: {
    flex: 1,
    backgroundColor: Cores.fundoBotaoEscuro,
    borderWidth: 1,
    borderColor: Cores.borda,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  textoVoltar: {
    color: Cores.textoDiscreto,
    fontSize: 16,
    fontWeight: '700',
  },
  botaoConfirmar: {
    flex: 2,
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
  explicacaoCerta: {
    color: Cores.textoDiscreto,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  verTodas: {
    color: Cores.laranjaSuave,
    fontSize: 14,
    fontWeight: '700',
    paddingVertical: 6,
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