import { StyleSheet, Text, View } from 'react-native';

export default function Inicio() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Tela inicial em construção</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050814', alignItems: 'center', justifyContent: 'center' },
  texto: { color: '#fff', fontSize: 18 },
});