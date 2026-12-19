import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Cores } from '../constants/cores';
import { conceitosExemplo } from '../dados/conceitosExemplo';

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

export default function Minigame() {
  const router = useRouter();

  function abrirMateria(materia: string) {
    if (materia === 'Misturar tudo') {
      Alert.alert('Em construção', 'A rodada do minigame entra na próxima parte.');
      return;
    }
    const temConceito = conceitosExemplo.some((c) => c.materia === materia);
    if (!temConceito) {
      Alert.alert('Sem conceitos ainda', 'Essa matéria ainda não tem conceito de exemplo.');
      return;
    }
    Alert.alert('Em construção', 'A rodada do minigame entra na próxima parte.');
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
  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 36,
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
});