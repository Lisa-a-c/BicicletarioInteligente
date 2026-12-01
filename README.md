# Bicicletário Inteligente

Sistema de monitoramento de vagas de bicicletário com **alerta de roubo em tempo real**. Um sensor ultrassônico ligado a um ESP32 detecta se a bicicleta está na vaga, e o aplicativo mobile avisa o usuário (na tela e por e-mail) quando ela é retirada sem autorização.

Pensado para aumentar a segurança das bicicletas dentro da UNESP.

---

## Demonstração

**Vídeo do funcionamento:** [Assistir no Google Drive](https://drive.google.com/drive/folders/1w0cn3e6lnNRaBef1MyFe9e2Ja4PGQ0gH?usp=sharing)

### Telas do app

<table>
  <tr>
    <td align="center"><img src="docs/app-01-intro.png" alt="Tela inicial" width="240"><br><sub>Tela inicial</sub></td>
    <td align="center"><img src="docs/app-02-cadastro.png" alt="Cadastro" width="240"><br><sub>Cadastro</sub></td>
    <td align="center"><img src="docs/app-03-login.png" alt="Login" width="240"><br><sub>Login</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/app-04-monitoramento.png" alt="Seleção da vaga" width="240"><br><sub>Seleção da vaga</sub></td>
    <td align="center"><img src="docs/app-05-monitorando.png" alt="Monitorando" width="240"><br><sub>Monitorando</sub></td>
    <td align="center"><img src="docs/app-06-alerta-roubo.png" alt="Alerta de roubo" width="240"><br><sub>Alerta de roubo</sub></td>
  </tr>
</table>

---

## Sumário

- [Divisão de responsabilidades](#divisão-de-responsabilidades)
- [Como funciona](#como-funciona)
- [Arquitetura](#arquitetura)
- [Hardware](#hardware)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar](#como-executar)
- [Configuração de rede (importante)](#configuração-de-rede-importante)
- [Segredos e variáveis de ambiente](#segredos-e-variáveis-de-ambiente)
- [Referência das rotas](#referência-das-rotas)
- [Solução de problemas](#solução-de-problemas)
- [Escopo e limitações](#escopo-e-limitações)
- [Autores](#autores)

---

## Divisão de responsabilidades

| Integrante | Responsabilidades |
|---|---|
| **Elisa** | Design e estrutura do aplicativo, validação de dados e criação da API (cadastro, login e integração com o banco). |
| **Enzo** | Programação completa do ESP32, montagem e conexão do hardware, integração entre o hardware e o app, sistema de detecção e de aviso de roubo e configuração do sistema de notificação do app. |

---

## Como funciona

1. O usuário **cria uma conta** ou **entra com o e-mail** cadastrado.
2. Na tela de monitoramento, o app **encontra o ESP32** na rede local e mostra o estado da conexão.
3. O usuário **seleciona a vaga** e toca em **MONITORAR**. Antes de começar, o app confirma que há uma bicicleta na vaga.
4. Com o monitoramento ativo, o app consulta o sensor **a cada 1 segundo**.
5. Se o sensor deixar de detectar a bicicleta, o app espera **3 segundos** (margem para evitar falso alarme). Se ela não voltar:
   - o app mostra o **alerta de roubo** e o botão passa para **RESETAR**;
   - a API envia um **e-mail de alerta** para o endereço do usuário logado.
6. O LED do ESP32 acompanha o estado da vaga.

### Estados do LED

| Situação | LED |
|---|---|
| Monitoramento desligado (aguardando) | Verde |
| Monitorando, bicicleta presente | Verde |
| Monitorando, bicicleta ausente | Vermelho |

### Estados do botão do app

`BUSCANDO ESP32...` → `SEM CONEXÃO` → `MONITORAR` → `MONITORANDO` → `VERIFICANDO` → `RESETAR`

---

## Arquitetura

```mermaid
flowchart LR
    App["App mobile<br/>(React Native / Expo)"]
    ESP["ESP32<br/>HC-SR04 + LED RGB"]
    API["API<br/>(Node.js / Express)"]
    DB[("Firebase<br/>Firestore")]
    Mail["Gmail<br/>(Nodemailer)"]

    App -- "HTTP: /ping, /status, /monitor" --> ESP
    App -- "HTTP: /api/cadastrar, /api/login, /api/alerta-iot" --> API
    API --> DB
    API -- "e-mail de alerta" --> Mail
```

O ESP32 funciona como um **servidor HTTP** na rede local e o app o consulta periodicamente. O ESP32 não se comunica com a API: quem aciona o alerta por e-mail é o app, ao confirmar a retirada da bicicleta.

---

## Hardware

### Componentes

- 1 × **ESP32** (placa `esp32dev`)
- 1 × **sensor ultrassônico HC-SR04**
- 1 × **LED RGB** (usando os canais vermelho e verde; o azul não é utilizado)
- Protoboard, jumpers e resistores para o LED

### Ligações

| Componente | Pino do componente | Pino do ESP32 |
|---|---|---|
| HC-SR04 | TRIG | GPIO 25 |
| HC-SR04 | ECHO | GPIO 34 |
| LED RGB | Canal vermelho | GPIO 27 |
| LED RGB | Canal verde | GPIO 26 |

O firmware acende o LED com nível **alto** (`HIGH`), portanto o LED RGB é de **cátodo comum** (terminal comum ligado ao GND, com resistor em cada canal usado).

![Montagem do hardware: ESP32, sensor HC-SR04 e LED na protoboard](docs/montagem-hardware.jpg)

<sub>Protótipo montado: ESP32 e protoboard à direita, sensor HC-SR04 fixado na placa de acrílico e LED indicador.</sub>

### Como a detecção funciona

O HC-SR04 emite um pulso ultrassônico e mede o tempo do eco. O firmware converte esse tempo em distância (`duração / 58`, em cm). Se a distância for **menor que 4 cm**, a bicicleta é considerada presente na vaga. Sem eco dentro do tempo limite, a leitura retorna `999` (nada detectado).

### Rotas do ESP32

| Método | Rota | Resposta |
|---|---|---|
| `GET` | `/ping` | `{ "device": "bicicletario" }` |
| `GET` | `/status` | `{ "detected": true, "distancia": 2.5 }` |
| `POST` | `/monitor` | corpo `{ "monitoring": true }` → `{ "ok": true }` |

---

## Tecnologias utilizadas

| Camada | Tecnologias |
|---|---|
| **App mobile** | React Native, Expo, Expo Router, AsyncStorage |
| **API** | Node.js, Express, Firebase Admin SDK (Firestore), JSON Web Token (JWT), Nodemailer, CORS, dotenv |
| **Banco de dados** | Firebase Firestore |
| **Firmware** | C++ (framework Arduino), PlatformIO, bibliotecas `WiFi` e `WebServer` do ESP32 |
| **Ferramentas** | Git e GitHub, VS Code, Expo Go |

---

## Estrutura do projeto

```
BicicletarioInteligente/
├── app/                      # telas do app (Expo Router): intro, login, signin, processando, home
├── components/               # componentes reutilizáveis (Header, InputField, botões, Droplist)
├── services/
│   └── api.js                # chamadas HTTP à API
├── assets/                   # imagens e ícones
├── docs/                     # imagens do README (prints do app)
├── api/                      # backend (Node.js + Express)
│   ├── server.js
│   ├── .env.example          # modelo das variáveis de ambiente
│   └── firebase-key.json     # NÃO versionado (chave do Firebase)
└── firmware/                 # código do ESP32 (PlatformIO)
    ├── src/main.cpp
    └── include/
        ├── secrets.example.h # modelo das credenciais de Wi-Fi
        └── secrets.h         # NÃO versionado (Wi-Fi)
```

---

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org) (versão LTS)
- [VS Code](https://code.visualstudio.com) com a extensão **PlatformIO IDE**
- Aplicativo **Expo Go** no celular
- Um projeto no **Firebase** com o **Firestore** ativado
- Uma conta Google com **senha de app** (para enviar os e-mails de alerta)

> **Antes de tudo:** o celular, o computador que roda a API e o ESP32 precisam estar **na mesma rede Wi-Fi**. Veja [Configuração de rede](#configuração-de-rede-importante).

### 1. API

```bash
cd api
npm install
```

1. Copie `.env.example` para `.env` e preencha (veja [Segredos](#segredos-e-variáveis-de-ambiente)).
2. Coloque o arquivo `firebase-key.json` dentro de `api/`.
3. Inicie o servidor:

```bash
node server.js
```

Teste abrindo `http://localhost:3000` no navegador: deve aparecer "API do Bicicletário Inteligente funcionando!".

### 2. Firmware (ESP32)

1. Abra a pasta `firmware/` no VS Code com o PlatformIO.
2. Copie `include/secrets.example.h` para `include/secrets.h` e preencha o nome e a senha do Wi-Fi.
3. Em `platformio.ini`, ajuste `upload_port` e `monitor_port` para a porta COM da sua máquina (ou remova as duas linhas para o PlatformIO detectar sozinho).
4. Grave o firmware (**Upload**) e abra o **Serial Monitor** (115200 baud).
5. Anote o IP que aparece em `IP do ESP32: ...`. Você vai precisar dele no app.

### 3. App

Na raiz do projeto:

```bash
npm install
npx expo start
```

Escaneie o QR code com o Expo Go.

---

## Configuração de rede (importante)

O sistema só funciona com os três dispositivos na **mesma rede**. Antes de rodar, confira estes pontos:

1. **IP do computador (API):** descubra com `ipconfig` (campo IPv4 do adaptador em uso) e atualize o `BASE_URL` em `services/api.js`:

   ```js
   const BASE_URL = 'http://SEU_IP_AQUI:3000/api';
   ```

2. **IP do ESP32:** o valor que apareceu no Serial Monitor deve ser colocado em `DEBUG_IP`, no arquivo `app/home.js`:

   ```js
   const DEBUG_IP = "http://IP_DO_ESP32";
   ```

   Se `DEBUG_IP` ficar vazio, o app tenta encontrar o ESP32 varrendo a rede, o que é mais lento e menos confiável.

3. **Firewall do Windows:** libere a porta 3000 para o celular alcançar a API (PowerShell como administrador):

   ```powershell
   netsh advfirewall firewall add rule name="API Bicicletario" dir=in action=allow protocol=TCP localport=3000
   ```

   A rede do computador também deve estar como **Privada**.

4. **Sempre que trocar de rede** (casa, faculdade, hotspot), os IPs mudam e os passos 1 e 2 precisam ser refeitos. Para evitar isso, reserve um IP fixo para o computador e para o ESP32 nas configurações do roteador.

---

## Segredos e variáveis de ambiente

Estes arquivos **não são versionados** (estão no `.gitignore`) e precisam ser criados em cada máquina:

| Arquivo | Para que serve | Modelo |
|---|---|---|
| `api/.env` | Credenciais da API | `api/.env.example` |
| `api/firebase-key.json` | Chave de conta de serviço do Firebase | gerada no Console do Firebase |
| `firmware/include/secrets.h` | Nome e senha do Wi-Fi do ESP32 | `firmware/include/secrets.example.h` |

Variáveis do `api/.env`:

| Variável | Descrição |
|---|---|
| `EMAIL_USER` | Gmail que envia os alertas |
| `EMAIL_PASS` | **Senha de app** do Google (não é a senha normal da conta) |
| `JWT_SECRET` | Texto longo e aleatório usado para assinar os tokens de login |
| `PORT` | (opcional) porta da API; o padrão é 3000 |

Para gerar a chave do Firebase: Console do Firebase → Configurações do projeto → Contas de serviço → **Gerar nova chave privada**. Salve o arquivo como `api/firebase-key.json`.

> Nunca commite esses arquivos. Quem tem o `firebase-key.json` tem acesso total ao banco de dados.

---

## Referência das rotas

Base: `http://IP_DO_COMPUTADOR:3000`

| Método | Rota | Corpo | Resposta |
|---|---|---|---|
| `GET` | `/` | — | Status da API |
| `POST` | `/api/cadastrar` | `{ nome, email, telefone? }` | `201` com `{ mensagem, id }`. `400` se faltar nome/e-mail ou se o e-mail já existir. |
| `POST` | `/api/login` | `{ email }` | `200` com `{ mensagem, token, usuario }`. `404` se o e-mail não estiver cadastrado. |
| `POST` | `/api/alerta-iot` | `{ status, emailUsuario, mensagemAlerta? }` | `200`. Se `status` for `ALERTA_VIOLACAO` ou `PERIGO`, envia o e-mail de alerta. |

Os usuários são salvos na coleção `usuarios` do Firestore com os campos `nome`, `email`, `telefone` e `criadoEm`.

---

## Solução de problemas

| Sintoma | Causa provável |
|---|---|
| `Network request failed` no cadastro ou no login | O IP do computador mudou, a API não está rodando, o celular está em outra rede ou o firewall bloqueia a porta 3000. |
| `Cannot find module './firebase-key.json'` ao iniciar a API | Falta o arquivo `api/firebase-key.json` (ele não vem do Git). |
| "ESP32 não encontrado" | O ESP32 está em outra rede, o `DEBUG_IP` está desatualizado ou o ESP32 não conectou ao Wi-Fi. Confira o Serial Monitor. |
| O e-mail de alerta não chega | `EMAIL_PASS` não é uma senha de app, o `.env` não foi preenchido, ou o e-mail caiu na caixa de spam. |
| `secrets.h: No such file` ao compilar o firmware | Falta criar `firmware/include/secrets.h` a partir do modelo. |

---

## Escopo e limitações

Este projeto é uma **prova de conceito**: uma ideia de bicicletário inteligente colocada em prática em um protótipo funcional. Seu funcionamento foi verificado apenas em ambiente de demonstração, **sem testes em condições reais de uso**, com bicicletas e usuários de verdade.

Por isso, o protótipo trabalha com **uma única vaga (A1)**, e valores como a distância de detecção (4 cm) e o tempo de espera antes do alerta (3 segundos) foram definidos para a demonstração, sem calibração em campo.

Levar a ideia para um uso real exigiria testes em campo, suporte a várias vagas e uma revisão de segurança do sistema.

---

## Autores

- **Elisa**: design e estrutura do app, validação de dados e API
- **Enzo**: firmware, montagem do hardware, integração com o app, detecção e sistema de aviso de roubo
