# API Connect - MVP de Gerenciamento de Usuários

## 📌 Sobre o Projeto
A **API Connect** é um Produto Mínimo Viável (MVP) desenvolvido para demonstrar uma arquitetura RESTful escalável, limpa e modularizada no back-end. A API tem como objetivo gerenciar o ciclo de vida completo de usuários (CRUD: Criar, Ler, Atualizar e Deletar) com foco em resiliência, validação rígida de dados de entrada e padronização semântica das respostas e códigos de status HTTP.

Para manter a agilidade no protótipo, a persistência dos dados ocorre em memória de forma volátil durante a execução do servidor, associada à geração de identificadores únicos (UUID v4).

---

## 🛠️ Tecnologias Utilizadas
- **Node.js** (Ambiente de execução JavaScript no servidor)
- **Express.js** (Framework web para roteamento e middlewares)
- **UUID (v4)** (Geração de identificadores únicos universais)
- **Nodemon** (Gerenciamento do ambiente de desenvolvimento local)

---

## 📁 Estrutura de Diretórios

```text
api-connect/
├── src/
│   ├── controllers/
│   │   └── userController.js      # Regras de negócio e envio de respostas HTTP
│   ├── middlewares/
│   │   └── validationMiddleware.js # Validação e sanitização de dados de entrada
│   ├── models/
│   │   └── userModel.js           # Estrutura e simulação de persistência em memória
│   ├── routes/
│   │   └── userRoutes.js          # Mapeamento dos endpoints e verbos HTTP
│   └── app.js                     # Configurações globais do Express
├── .gitignore                     # Arquivos ignorados pelo Git
├── package.json                   # Dependências e scripts do Node.js
├── README.md                      # Documentação técnica do projeto
└── server.js                      # Ponto de entrada (boot) do servidor