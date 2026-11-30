require('dotenv').config();
const express = require('express');
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const cors = require('cors');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');

const serviceAccount = require('./firebase-key.json');

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();
const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;

// -----------------------------------------------------------------------------
// MIDDLEWARE DE MONITORAMENTO: Exibe no terminal toda requisição que chega
// -----------------------------------------------------------------------------
app.use((req, res, next) => {
  const horario = new Date().toLocaleTimeString('pt-BR');
  console.log(`\n==================================================`);
  console.log(`[${horario}] Nova requisição: ${req.method} ${req.url}`);
  console.log(`Dados brutos recebidos (req.body):`, req.body);
  next();
});

// Configuração do Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
  user: process.env.EMAIL_USER,
  pass: process.env.EMAIL_PASS
}
});

// ROTA INICIAL: Verificar funcionamento da API
app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API do funcionando!',
    status: 'online'
  });
});

async function enviarEmailAlerta(destino, assunto, mensagem) {
  try {
    console.log(`[E-MAIL] Preparando envio para: ${destino}...`);
    await transporter.sendMail({
      from: `"Bicicletário IoT" <${process.env.EMAIL_USER}>`,
      to: destino,
      subject: assunto,
      text: mensagem
    });
    console.log(`[E-MAIL] ✅ Notificação enviada com sucesso!`);
  } catch (erro) {
    console.error('[E-MAIL] ❌ Falha ao enviar notificação:', erro.message);
  }
}

// -----------------------------------------------------------------------------
// ROTA 1: Cadastrar Usuário
// -----------------------------------------------------------------------------
app.post('/api/cadastrar', async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    if (!nome || !email) {
      console.log(`[CADASTRO] ⚠️ Falha: Nome ou e-mail ausente.`);
      return res.status(400).json({ erro: 'Nome e e-mail são obrigatórios.' });
    }

    // Tratamento/limpeza dos dados antes de salvar
    const dadosTratados = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      telefone: telefone ? telefone.trim() : '',
      criadoEm: new Date().toISOString()
    };

    console.log(`[CADASTRO] Dados após tratamento:`, dadosTratados);

    // Verifica duplicidade
    const usuarioExistente = await db.collection('usuarios').where('email', '==', dadosTratados.email).get();
    if (!usuarioExistente.empty) {
      console.log(`[CADASTRO] ⚠️ Bloqueado: O e-mail "${dadosTratados.email}" já existe no banco.`);
      return res.status(400).json({ erro: 'Este e-mail já está cadastrado.' });
    }

    const docRef = await db.collection('usuarios').add(dadosTratados);
    console.log(`[CADASTRO] ✅ Salvo no Firestore com ID: ${docRef.id}`);

    return res.status(201).json({
      mensagem: 'Usuário cadastrado com sucesso!',
      id: docRef.id
    });
  } catch (erro) {
    console.error('[CADASTRO] ❌ Erro interno:', erro);
    return res.status(500).json({ erro: 'Erro interno ao cadastrar usuário.' });
  }
});

// -----------------------------------------------------------------------------
// ROTA 2: Login por E-mail
// -----------------------------------------------------------------------------
app.post('/api/login', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      console.log(`[LOGIN] ⚠️ Falha: Nenhum e-mail foi enviado.`);
      return res.status(400).json({ erro: 'Por favor, informe o e-mail.' });
    }

    const emailTratado = email.trim().toLowerCase();
    console.log(`[LOGIN] Buscando no Firestore pelo e-mail tratado: "${emailTratado}"`);

    const snapshot = await db.collection('usuarios').where('email', '==', emailTratado).get();

    if (snapshot.empty) {
      console.log(`[LOGIN] ❌ Usuário não encontrado para o e-mail: "${emailTratado}"`);
      return res.status(404).json({ erro: 'E-mail não encontrado na base de dados.' });
    }

    const usuarioDoc = snapshot.docs[0];
    const usuarioData = usuarioDoc.data();

    console.log(`[LOGIN] ✅ Usuário encontrado:`, { id: usuarioDoc.id, nome: usuarioData.nome });

    const token = jwt.sign(
      { id: usuarioDoc.id, email: usuarioData.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log(`[LOGIN] Token JWT gerado com sucesso.`);

    return res.status(200).json({
      mensagem: 'Login realizado com sucesso!',
      token,
      usuario: {
        id: usuarioDoc.id,
        nome: usuarioData.nome,
        email: usuarioData.email,
        telefone: usuarioData.telefone
      }
    });
  } catch (erro) {
    console.error('[LOGIN] ❌ Erro interno:', erro);
    return res.status(500).json({ erro: 'Erro interno ao validar login.' });
  }
});

// -----------------------------------------------------------------------------
// ROTA 3: Receber Status do Arduino / ESP32
// -----------------------------------------------------------------------------
app.post('/api/alerta-iot', async (req, res) => {
  try {
    const { status, emailUsuario, mensagemAlerta } = req.body;

    if (!status || !emailUsuario) {
      console.log(`[IOT] ⚠️ Falha: Dados incompletos enviados pelo dispositivo.`);
      return res.status(400).json({ erro: 'Campos "status" e "emailUsuario" são obrigatórios.' });
    }

    const dadosIoTTratados = {
      status: status.trim().toUpperCase(),
      emailUsuario: emailUsuario.trim().toLowerCase(),
      mensagemAlerta: mensagemAlerta ? mensagemAlerta.trim() : 'Possível violação detectada!'
    };

    console.log(`[IOT] Leitura tratada do sensor:`, dadosIoTTratados);

    if (dadosIoTTratados.status === 'ALERTA_VIOLACAO' || dadosIoTTratados.status === 'PERIGO') {
      console.log(`[IOT] 🚨 Status crítico identificado! Acionando alerta por e-mail...`);
      await enviarEmailAlerta(
        dadosIoTTratados.emailUsuario,
        '🚨 ALERTA: Notificação do Bicicletário',
        `⚠️Atenção! ${dadosIoTTratados.mensagemAlerta}`
      );
    } else {
      console.log(`[IOT] ℹ️ Status normal (${dadosIoTTratados.status}). Nenhum alerta disparado.`);
    }

    return res.status(200).json({ mensagem: 'Evento IoT processado com sucesso.' });
  } catch (erro) {
    console.error('[IOT] ❌ Erro interno:', erro);
    return res.status(500).json({ erro: 'Erro ao processar dados do evento.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 API rodando com sucesso em http://localhost:${PORT}`);
  console.log(`Aguardando requisições do App e do Arduino...`);
});