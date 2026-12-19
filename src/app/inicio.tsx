import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BotaoGrande } from '../components/BotaoGrande';
import { CartaoMeta } from '../components/CartaoMeta';
import { Cores } from '../constants/cores';
import { useProgresso } from '../estado/ProgressoContexto';

export default function Inicio() {
  const router = useRouter();
  const { xpHoje, streak, metaDiaria, contadorQuestoes, combo } = useProgresso();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <View style={styles.topo}>
        <View style={styles.seloStreak}>
          <Text style={styles.textoStreak}>🔥 {streak} dias</Text>
        </View>
        <Text style={styles.logo}>QDC</Text>
        <View style={styles.espacoEngrenagem} />
      </View>

      <CartaoMeta xpAtual={xpHoje} xpMeta={metaDiaria} />

      {combo > 0 && (
        <Text style={styles.combo}>Combo atual: {combo}</Text>
      )}

      <BotaoGrande
        titulo="COMEÇAR"
        subtitulo="Escolha teu concurso uma vez"
        cor={Cores.laranja}
        corBorda={Cores.bordaBotaoClaro}
        onPress={() => router.push('/questao')}
      />

      <BotaoGrande
        titulo="MINIGAME"
        subtitulo="Conceitos rápidos"
        cor={Cores.roxo}
        corBorda={Cores.roxoBorda}
        onPress={() => Alert.alert('Em construção', 'O minigame entra nas próximas fases.')}
      />

      <BotaoGrande
        titulo="COISAS CHATAS 😤"
        subtitulo="Porquês, crase, atalhos e datas"
        cor={Cores.amarelo}
        corBorda={Cores.amareloBorda}
        onPress={() => Alert.alert('Em construção', 'As Coisas Chatas entram nas próximas fases.')}
      />

      <Pressable
        style={styles.montarTrilha}
        onPress={() => Alert.alert('Em construção', 'A montagem da trilha entra nas próximas fases.')}
      >
        <Text style={styles.textoMontar}>⚙ Montar ou trocar a trilha</Text>
      </Pressable>

      <Pressable
        style={styles.buscarQuestoes}
        onPress={() => Alert.alert('Em construção', 'A busca de questões entra nas fases seguintes.')}
      >
        <Text style={styles.textoBuscar}>🔍 Buscar questões</Text>
      </Pressable>

      <Text style={styles.contador}>
        {String(contadorQuestoes).padStart(6, '0')} QUESTÕES
      </Text>
      <Text style={styles.credito}>desenvolvido por Carlos das funerárias</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 36,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  seloStreak: {
    backgroundColor: '#1a2238',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  textoStreak: {
    color: Cores.laranjaSuave,
    fontSize: 13,
    fontWeight: '700',
  },
  logo: {
    color: Cores.laranja,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
  },
  espacoEngrenagem: {
    width: 60,
  },
  combo: {
    color: Cores.laranjaSuave,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  montarTrilha: {
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 8,
  },
  textoMontar: {
    color: Cores.textoDiscreto,
    fontSize: 15,
    fontWeight: '600',
  },
  buscarQuestoes: {
    backgroundColor: Cores.fundoBotaoEscuro,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Cores.borda,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  textoBuscar: {
    color: Cores.textoClaro,
    fontSize: 16,
    fontWeight: '700',
  },
  contador: {
    textAlign: 'center',
    color: Cores.textoContador,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  credito: {
    textAlign: 'center',
    color: Cores.textoCredito,
    fontSize: 12,
  },
});