import { StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';

type Props = {
  xpAtual: number;
  xpMeta: number;
};

export function CartaoMeta({ xpAtual, xpMeta }: Props) {
  const percentual = Math.min(100, Math.round((xpAtual / xpMeta) * 100));

  return (
    <View style={styles.cartao}>
      <Text style={styles.titulo}>Meta de hoje</Text>
      <View style={styles.barraFundo}>
        <View style={[styles.barraPreenchida, { width: `${percentual}%` }]} />
      </View>
      <Text style={styles.texto}>
        {xpAtual} XP de {xpMeta} XP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: Cores.fundoCartao,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Cores.borda,
  },
  titulo: {
    color: Cores.textoClaro,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
  },
  barraFundo: {
    height: 12,
    backgroundColor: '#1e2942',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  barraPreenchida: {
    height: '100%',
    backgroundColor: Cores.verde,
  },
  texto: {
    color: Cores.textoSecundario,
    fontSize: 13,
  },
});