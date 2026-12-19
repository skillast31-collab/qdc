import { StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';

type Alternativa = {
  letra: 'A' | 'B' | 'C' | 'D';
  texto: string;
  explicacao: string;
};

type Props = {
  acertou: boolean;
  xpGanho: number;
  gabarito: 'A' | 'B' | 'C' | 'D';
  marcada: 'A' | 'B' | 'C' | 'D' | null;
  alternativas: Alternativa[];
};

export function FeedbackBox({ acertou, xpGanho, gabarito, marcada, alternativas }: Props) {
  return (
    <View style={[styles.feedback, acertou ? styles.feedbackCerto : styles.feedbackErrado]}>
      <Text style={styles.veredito}>{acertou ? 'Certo!' : 'Errado.'}</Text>
      <Text style={styles.porque}>
        {acertou
          ? `+${xpGanho} XP`
          : `A alternativa correta é a ${gabarito}.`}
      </Text>

      {alternativas.map((alt) => (
        <View key={alt.letra} style={styles.itemExplicacao}>
          <Text style={styles.itemTitulo}>
            {alt.letra}
            {alt.letra === gabarito ? ' · Correta' : ''}
            {marcada === alt.letra ? ' · Você marcou' : ''}
          </Text>
          <Text style={styles.itemTexto}>{alt.texto}</Text>
          <Text style={styles.itemExplicacaoTexto}>{alt.explicacao}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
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
});