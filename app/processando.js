
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';

const etapas = [
  'Verificando informações...',
  'Processando dados...',
  'Inicializando sistema...',
];

export default function Processando() {
  const [progresso, setProgresso] = useState(0);
  const [etapa, setEtapa] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setProgresso((atual) => {
        const proximo = Math.min(atual + 2, 100);

        setEtapa(
          Math.min(
            Math.floor(proximo / 25),
            etapas.length - 1
          )
        );

        return proximo;
      });
    }, 100);

    const finalizacao = setTimeout(() => {
      router.replace('/home');
    }, 2000);

    return () => {
      clearInterval(intervalo);
      clearTimeout(finalizacao);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Processando...
      </Text>

      <Text style={styles.mensagem}>
        {etapas[etapa]}
      </Text>

      <View style={styles.barra}>
        <View
          style={[
            styles.progresso,
            { width: `${progresso}%` },
          ]}
        />
      </View>

      <Text style={styles.porcentagem}>
        {progresso}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  mensagem: {
    color: '#CBD5E1',
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  barra: {
    width: '100%',
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progresso: {
    height: '100%',
    backgroundColor: '#60A5FA',
  },
  porcentagem: {
    color: '#93C5FD',
    marginTop: 12,
    fontSize: 14,
  },
});
