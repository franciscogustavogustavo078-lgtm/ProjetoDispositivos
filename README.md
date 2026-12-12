# Projeto Fornecedor

Projeto acadêmico desenvolvido com backend em Node.js e aplicativo mobile em React Native com Expo.

## Estrutura

- Backend: API REST com Node.js, Express e Sequelize.
- Mobile: aplicativo com React Native e Expo.
- Banco de dados: MySQL.

## 1. Banco de dados

É necessário ter o MySQL instalado e em execução.

Crie o banco de dados:

    CREATE DATABASE pw3;

Confira as credenciais em Backend/models/Bd.js.

Configuração original:
- Host: localhost
- Banco: pw3
- Usuário: root
- Senha: vazia

## 2. Executar o backend

Entre na pasta Backend e execute:

    npm install
    node main.js

O servidor será iniciado na porta 3000.

## 3. Executar o aplicativo mobile

Entre na pasta Mobile e execute:

    npm install

Antes de iniciar, abra Mobile/src/service/api.js e configure o IP do computador que executa o backend.

O endereço deve seguir este formato:

    http://IP_DO_COMPUTADOR:3000/api/v1

O celular e o computador devem estar na mesma rede Wi-Fi.

Inicie o aplicativo:

    npx expo start --lan

Leia o QR Code com o Expo Go.

Mantenha o backend em execução durante o uso do aplicativo.

## 4. Rotas de fornecedores

| Método | Rota | Operação |
|---|---|---|
| GET | /api/v1/fornecedores | Listar |
| GET | /api/v1/fornecedores/:id | Consultar |
| POST | /api/v1/fornecedores | Cadastrar |
| PUT | /api/v1/fornecedores/:id | Atualizar |
| DELETE | /api/v1/fornecedores/:id | Excluir |

## 5. Tecnologias

- Node.js
- Express
- Sequelize
- MySQL
- React Native
- Expo
- Axios
