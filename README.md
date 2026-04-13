# Chat API

Esta é uma API para um sistema de chat em tempo real desenvolvida com **Node.js**, **Express**, **Socket.io**, e **Prisma ORM** utilizando **MySQL** como banco de dados.

## Tecnologias Utilizadas

- Node.js
- Express (Servidor Web HTTP)
- Socket.io (Comunicação bidirecional e eventos em tempo real)
- Prisma (ORM para modelagem e acesso a dados)
- MySQL (Banco de Dados Relacional)
- JWT (Autenticação baseada em tokens JSON Web Tokens)
- Bcrypt (Criptografia de senhas armazenadas)

## Estrutura de Dados (Modelos Prisma)

### `User` (Usuários)
- `id`: String / UUID (Chave Primária)
- `name`: String
- `email`: String (Único)
- `password`: String (Armazenada em hash)

### `Message` (Mensagens)
- `id`: String / UUID (Chave Primária)
- `content`: String
- `userId`: String (Referência/Chave Estrangeira para o Usuário)
- `createdAt`: DateTime

## Rodando o Projeto

1. Entre na pasta do backend e instale as dependências:
   ```bash
   cd backend
   npm install
   ```

2. Configure as variáveis de ambiente:
   Caso ainda não possua, crie um arquivo `.env` na pasta `backend` contendo a string de conexão para seu MySQL e o seu segredo do JWT. (Um exemplo já pode estar em andamento ou no arquivo docker-compose.yml):
   ```env
   DATABASE_URL="mysql://root:root@localhost:3306/chat_db"
   JWT_SECRET="seu_segredo_jwt_aqui"
   ```

3. Execute as migrações do Prisma para criar as tabelas do banco de dados:
   ```bash
   npx prisma migrate dev
   ```

4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
   A API e os WebSockets estarão rodando na porta **3000** (`http://localhost:3000`).

## Endpoints da API REST (HTTP)

*Observação: Todas as rotas abaixo (exceto as de `/auth`) exigem autenticação. O token retornado no Login deve ser enviado pelo cabeçalho HTTP de cada requisição no seguinte formato:*
`Authorization: Bearer <seu_token>`

### 🔐 Autenticação (`/auth`)

* **`POST /auth/register`**
  * **Descrição**: Registra um novo usuário no banco de dados.
  * **Body esperado**:
    ```json
    {
      "name": "Nome Sobrenome",
      "email": "email@exemplo.com",
      "password": "senha_super_secreta",
      "confirmPassword": "senha_super_secreta"
    }
    ```

* **`POST /auth/login`**
  * **Descrição**: Autentica um usuário existente e retorna o token JWT para ser usado nas conexões.
  * **Body esperado**:
    ```json
    {
      "email": "email@exemplo.com",
      "password": "senha_super_secreta"
    }
    ```

### ✉️ Mensagens (`/messages`)

* **`GET /messages`**
  * **Descrição**: Retorna a lista de mensagens salvas. Dependendo do fluxo, pode haver paginação.

* **`POST /messages`**
  * **Descrição**: Cria uma nova mensagem utilizando a API REST (útil em caso de fallback, embora o WebSockets cubra envio de mensagens em tempo real).
  * **Body esperado**:
    ```json
    {
      "content": "Olá! Tudo bem?"
    }
    ```

### 🧑‍💻 Usuários (`/users`)

* **`GET /users`**
  * **Descrição**: Retorna uma listagem pública de todos os usuários do chat.

* **`GET /users/me`**
  * **Descrição**: Retorna o perfil contendo as informações do usuário atual logado (identificado pelo token JWT).

## WebSockets (`Socket.io`)

A conexão Socket.io fornece todos os dados assíncronos e atualizações do chat para o frontend. A conexão pode ser realizada na url base (`http://localhost:3000`).

### ➡ Eventos Emitidos pelo Cliente (Ouvido pelo Backend)

* `send_message`
  * **Ação**: Envia instantaneamente uma nova mensagem para o bate-papo. O servidor processa e salva na base.
  * **Payload**:
    ```json
    {
      "content": "Texto da mensagem",
      "userId": "uuid-do-usuario"
    }
    ```

### ⬅ Eventos Emitidos pelo Servidor (Ouvido pelos Clientes)

* `receive_message`
  * **Ação**: O servidor emite para todos os clientes conectados (Broadcast) com os dados da mensagem recém criada.
  * **Payload Recebido**:
    ```json
    {
      "id": "uuid-da-mensagem",
      "content": "Texto da mensagem",
      "userId": "uuid-do-usuario",
      "createdAt": "2026-04-13T10:00:00.000Z"
    }
    ```
