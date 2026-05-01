# React Firebase App — Guia de Configuração

## Pré-requisitos
- Node.js 18+
- Conta no [Firebase](https://console.firebase.google.com)

---

## 1. Configurar o Firebase

### 1.1 — Criar o projeto no Firebase
1. Acesse https://console.firebase.google.com
2. Clique em **"Adicionar projeto"** e siga o wizard
3. Desative o Google Analytics (opcional) e clique em **Criar projeto**

### 1.2 — Ativar Authentication (E-mail/Senha)
1. No menu lateral, clique em **Authentication**
2. Clique em **Começar**
3. Na aba **Método de login**, clique em **E-mail/senha**
4. Ative a primeira opção e salve

### 1.3 — Criar o Firestore Database
1. No menu lateral, clique em **Firestore Database**
2. Clique em **Criar banco de dados**
3. Escolha **Modo de produção** (ou teste) e selecione uma região
4. Clique em **Ativar**

> **Regras de segurança para teste** — no Firestore, aba "Regras":
> ```
> rules_version = '2';
> service cloud.firestore {
>   match /databases/{database}/documents {
>     match /usuarios/{uid} {
>       allow read, write: if request.auth != null && request.auth.uid == uid;
>     }
>   }
> }
> ```

### 1.4 — Obter as credenciais do app
1. Em **Configurações do projeto** (ícone de engrenagem), aba **Geral**
2. Role até **Seus apps** → clique em **</>** (Web)
3. Registre um app (sem Firebase Hosting por enquanto)
4. Copie o objeto `firebaseConfig`

### 1.5 — Colar as credenciais no projeto
Abra `src/firebase/config.js` e substitua os valores:

```js
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJECT_ID.firebaseapp.com",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_PROJECT_ID.appspot.com",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};
```

---

## 2. Instalar e rodar localmente

```bash
npm install
npm start
```

A aplicação abre em http://localhost:3000

---

## 3. Build e Deploy — Firebase Hosting

```bash
# Instalar Firebase CLI globalmente
npm install -g firebase-tools

# Login
firebase login

# Inicializar Hosting no projeto
firebase init hosting
# → Use existing project → selecione seu projeto
# → Public directory: build
# → Single-page app: YES
# → Sobrescrever build/index.html: NO

# Gerar o build de produção
npm run build

# Fazer o deploy
firebase deploy --only hosting
```

O terminal mostrará a URL pública (ex: `https://SEU_PROJETO.web.app`).

---

## Estrutura de arquivos entregues

```
src/
├── firebase/
│   └── config.js          ← Configuração do Firebase
├── routes/
│   └── AppRoutes.jsx      ← Arquivo de rotas (React Router Dom)
├── pages/
│   ├── Cadastro.jsx       ← Página 1: cadastro com Firebase Auth + Firestore
│   ├── Login.jsx          ← Página 2: login com validação no Firebase Auth
│   └── Principal.jsx      ← Página 3: exibe dados do usuário logado
├── styles/
│   └── global.css         ← Estilos globais
├── App.js                 ← Ponto de entrada (apenas importa AppRoutes)
└── index.js               ← ReactDOM.createRoot
```
