import { Pressable, StyleSheet, Text } from 'react-native';
import { Cores } from '../constants/cores';

type Props = {
  letra: 'A' | 'B' | 'C' | 'D';
  texto: string;
  selecionada: boolean;
  confirmada: boolean;
  correta: boolean;
  erradaMarcada: boolean;
  corDestaque?: string;
  onPress: () => void;
};

export function AlternativaCard({
  letra,
  texto,
  selecionada,
  confirmada,
  correta,
  erradaMarcada,
  corDestaque = Cores.roxoBorda,
  onPress,
}: Props) {
  return (
    <Pressable
      disabled={confirmada}
      onPress={onPress}
      style={[
        styles.alternativa,
        selecionada && !confirmada && { borderColor: corDestaque, backgroundColor: '#2a2448', borderWidth: 2 },
        correta && styles.alternativaCorreta,
        erradaMarcada && styles.alternativaErrada,
      ]}
    >
      <Text style={[styles.letra, { color: corDestaque }]}>{letra}</Text>
      <Text style={styles.textoAlternativa}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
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
  alternativaCorreta: {
    borderColor: Cores.verde,
    backgroundColor: '#10331f',
  },
  alternativaErrada: {
    borderColor: '#e5484d',
    backgroundColor: '#3a1418',
  },
  letra: {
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
});