import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';

type Props = {
  xpAtual: number;
  xpMeta: number;
  combo: number;
  nivel: string;
  metaBatida: boolean;
};

export function CartaoMeta({ xpAtual, xpMeta, combo, nivel, metaBatida }: Props) {
  const percentual = Math.min(100, Math.round((xpAtual / xpMeta) * 100));
  const [piscar, setPiscar] = useState(true);

  useEffect(() => {
    if (!metaBatida) return;
    const timer = setInterval(() => setPiscar((v) => !v), 1000);
    return () => clearInterval(timer);
  }, [metaBatida]);

  return (
    <View style={styles.cartao}>
      {metaBatida ? (
        <Text style={[styles.tituloMetaBatida, { opacity: piscar ? 1 : 0 }]}>
          META BATIDA
        </Text>
      ) : (
        <Text style={styles.titulo}>Meta de hoje</Text>
      )}

      <View style={styles.barraFundo}>
        <View style={[styles.barraPreenchida, { width: `${percentual}%` }]} />
      </View>

      <View style={styles.linhaInfo}>
        <Text style={styles.texto}>
          {xpAtual} XP de {xpMeta} XP
        </Text>
        <Text style={styles.textoInfo}>
          {combo > 0 ? `Combo ${combo} · ` : ''}
          {nivel}
        </Text>
      </View>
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
  tituloMetaBatida: {
    color: Cores.verde,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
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
  linhaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  texto: {
    color: Cores.textoSecundario,
    fontSize: 13,
  },
  textoInfo: {
    color: Cores.textoSecundario,
    fontSize: 12,
    fontWeight: '600',
  },
});