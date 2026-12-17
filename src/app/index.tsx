import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function PressStart() {
  const [aceso, setAceso] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => setAceso((v) => !v), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Pressable style={styles.container} onPress={() => router.replace('/inicio')}>
      <View style={styles.logoArea}>
        <Text style={styles.logo}>QDC</Text>
        <Text style={styles.ficha}>🪙</Text>
      </View>

      <Text style={[styles.pressStart, { opacity: aceso ? 1 : 0 }]}>
        PRESS START
      </Text>

      <Text style={styles.credito}>© 2026 CARLOS DAS FUNERÁRIAS</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050814',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 48,
  },
  logo: {
    color: '#ff7a1a',
    fontSize: 72,
    fontWeight: '900',
    letterSpacing: 2,
  },
  ficha: {
    fontSize: 42,
  },
  pressStart: {
    color: '#ffb347',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 3,
  },
  credito: {
    position: 'absolute',
    bottom: 40,
    color: '#3a4255',
    fontSize: 11,
    letterSpacing: 1,
  },
});