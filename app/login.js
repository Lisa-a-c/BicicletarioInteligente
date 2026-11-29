import React, { useState } from 'react';
import { View, Text, Alert, Pressable } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './loginStyles';
import { apiService } from '../services/api';
import Header from '../components/header';
import InputField from '../components/inputfield';
import ButtonUp from '../components/buttonSignup';

export default function Login() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (loading) return;

    const emailFormatado = email.trim().toLowerCase();

    if (!emailFormatado) {
      Alert.alert('Atenção', 'Por favor, digite o seu e-mail.');
      return;
    }

    setLoading(true);

    try {
      const resultado = await apiService.fazerLogin(emailFormatado);

      // Salva o token e os dados do usuário no dispositivo para uso nas próximas telas
      await AsyncStorage.setItem('@Bicicletario:token', resultado.token);
      await AsyncStorage.setItem('@Bicicletario:usuario', JSON.stringify(resultado.usuario));

      Alert.alert('Sucesso!', `Bem-vindo(a), ${resultado.usuario.nome}!`);

      // Redireciona para a tela principal (altere "/home" para a rota do seu monitoramento)
      router.replace('/home');
    } catch (erro) {
      Alert.alert('Erro no Login', erro.message || 'Não foi possível realizar o login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.ViewInstruction}>
        <Text style={styles.textinstruction}>
          Insira o Email cadastrado para acessar o monitoramento
        </Text>
      </View>

      <View style={styles.ViewLogin}>
        <InputField
          label="E-MAIL:"
          placeholder="e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <ButtonUp
        text={loading ? 'ENTRANDO...' : 'LOGIN'}
        onPress={handleLogin}
      />

      <View style={styles.ViewSingin}>
        <Text style={styles.LoginText}>
          Não possui cadastro?
        </Text>
        <Pressable
          style={styles.PressableLogin}
          onPress={() => router.push('/signin')}
        >
          <Text style={styles.PressLoginText}>
            Acesse aqui
          </Text>
        </Pressable>
      </View>
    </View>
  );
}