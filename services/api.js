
const BASE_URL = 'http://192.168.0.107:3000/api' //sempre confira o ip gerado na sua maquina

export const apiService = {
  // Cadastro de usuário
  cadastrarUsuario: async (dados) => {
    const response = await fetch(`${BASE_URL}/cadastrar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dados),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erro || 'Falha ao cadastrar usuário');
    }

    return data;
  },

  // Login
  fazerLogin: async (email) => {
    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erro || 'Falha ao realizar login');
    }

    return data;
  },

  // Envio de alerta IoT
  enviarAlertaIoT: async (dados) => {
    const response = await fetch(`${BASE_URL}/alerta-iot`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dados),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erro || 'Falha ao enviar alerta');
    }

    return data;
  }
};
