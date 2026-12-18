import { Pressable, StyleSheet, Text } from 'react-native';
import { Cores } from '../constants/cores';

type Props = {
  titulo: string;
  subtitulo?: string;
  cor?: string;
  corBorda?: string;
  onPress?: () => void;
};

export function BotaoGrande({
  titulo,
  subtitulo,
  cor = Cores.laranja,
  corBorda = Cores.bordaBotaoClaro,
  onPress,
}: Props) {
  return (
    <Pressable
      style={[styles.botao, { backgroundColor: cor, borderColor: corBorda }]}
      onPress={onPress}
    >
      <Text style={styles.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
  },
  titulo: {
    color: Cores.textoBotao,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitulo: {
    color: Cores.textoBotaoSuave,
    fontSize: 14,
    marginTop: 4,
    fontWeight: '600',
  },
});