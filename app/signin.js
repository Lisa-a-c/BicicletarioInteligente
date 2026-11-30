import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

import { apiService } from "../services/api";
import styles from "./signinStyles";
import Header from "../components/header";
import InputField from "../components/inputfield";
import ButtonUp from "../components/buttonSignup";

export default function SignIn() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (loading) return;

    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim().toLowerCase();
    const telefoneLimpo = telefone.trim();

    if (!nomeLimpo || !emailLimpo) {
      Alert.alert(
        "PREENCHA TODOS OS CAMPOS",
        "Nome e e-mail são obrigatórios para o cadastro."
      );
      return;
    }

    setLoading(true);

    try {
      // 1. Envia os dados para a API gravar no Firebase Firestore
      const resposta = await apiService.cadastrarUsuario({
        nome: nomeLimpo,
        email: emailLimpo,
        telefone: telefoneLimpo,
      });

      // 2. Salva os dados localmente usando o mesmo padrão da tela de Login
      await AsyncStorage.setItem(
        "@Bicicletario:usuario",
        JSON.stringify({
          id: resposta.id,
          nome: nomeLimpo,
          email: emailLimpo,
          telefone: telefoneLimpo,
        })
      );

      Alert.alert("Sucesso!", "Cadastro realizado com sucesso!");

      // 3. Redireciona para a próxima tela do seu fluxo
      router.replace("/processando");
    } catch (erro) {
      // Exibe erros da API (ex: "Este e-mail já está cadastrado.") ou falha de conexão
      Alert.alert(
        "Erro no Cadastro",
        erro.message || "Não foi possível concluir o cadastro."
      );
    } finally {
      setLoading(false);
    }
  };

      return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Header />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboard}
        >
          <ScrollView
            contentContainerStyle={styles.body}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.card}>
              <Text style={styles.cardText}>
                Preencha seus dados para criar sua conta
              </Text>
            </View>

            <InputField
              label="NOME COMPLETO:"
              placeholder="nome"
              value={nome}
              onChangeText={setNome}
            />

            <InputField
              label="E-MAIL:"
              placeholder="nome@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <InputField
              label="TELEFONE (Opcional):"
              placeholder="(99) 99999-9999"
              value={telefone}
              onChangeText={setTelefone}
              keyboardType="phone-pad"
            />

            <ButtonUp
              text={loading ? "CADASTRANDO..." : "CADASTRAR"}
              onPress={handleSignIn}
            />

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Já possui cadastro?</Text>
              <Pressable
                style={styles.loginLink}
                hitSlop={8}
                onPress={() => router.push("/login")}
              >
                <Text style={styles.loginLinkText}>Acesse aqui</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}