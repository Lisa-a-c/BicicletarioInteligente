import { Text, View, Pressable } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import styles from './introStyles';
import Header from '../components/header';
import ButtonUp from '../components/buttonSignup';

export default function Intro() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Header />

        <View style={styles.body}>
          <View style={styles.card}>
            <Text style={styles.cardText}>
              Utilize o bicicletário inteligente para garantir mais segurança
              para sua bicicleta dentro da UNESP.
            </Text>
          </View>

          <ButtonUp text="CADASTRE-SE" onPress={() => router.push('/signin')} />

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Já possui cadastro?</Text>
            <Pressable
              style={styles.loginLink}
              hitSlop={8}
              onPress={() => router.push('/login')}
            >
              <Text style={styles.loginLinkText}>Acesse aqui</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}