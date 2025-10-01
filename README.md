# Meu Dia PWA 📝

![Status do Projeto](https://img.shields.io/badge/status-concluído-brightgreen)

Um Progressive Web App (PWA) simples e funcional para a gestão de tarefas diárias. O objetivo deste projeto é permitir que usuários organizem sua rotina, adicionando tarefas com horários específicos e acompanhando o seu progresso ao longo do dia. A aplicação foi desenvolvida utilizando tecnologias web modernas, com foco em performance, responsividade e uma experiência de usuário próxima a de um aplicativo nativo.

---

## ✨ Funcionalidades Principais

* **Autenticação de Usuários:** Sistema completo de Login e Cadastro utilizando Firebase Authentication.
* **Gestão de Tarefas:** Adição de tarefas diárias com título e horário.
* **Acompanhamento de Progresso:** Marque tarefas como concluídas e veja um resumo do seu dia.
* **Perfil de Usuário:** Tela para gestão da conta, com opções para redefinir a senha e excluir o perfil.
* **Progressive Web App (PWA):**
    * **Instalável:** A aplicação pode ser instalada na tela de início de dispositivos móveis e desktops.
    * **Suporte Offline:** O Service Worker garante que a aplicação continue funcionando mesmo sem conexão com a internet.
* **Analytics:** Integração com o Google Analytics via Firebase para monitoramento de eventos chave (login, cadastro, adição de tarefas).

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído com as seguintes tecnologias:

* **Frontend:**
    * [React.js](https://reactjs.org/)
    * [Vite](https://vitejs.dev/) como ferramenta de build
    * [React Router](https://reactrouter.com/) para o roteamento de páginas
* **UI (Interface do Usuário):**
    * [Material-UI (MUI)](https://mui.com/) para componentes de UI
* **Backend & Serviços (BaaS):**
    * [Google Firebase](https://firebase.google.com/)
        * **Firebase Authentication** para gestão de usuários
        * **Cloud Firestore** como banco de dados NoSQL em tempo real
        * **Firebase Analytics** para a coleta de dados de uso

---

## ⚙️ Como Executar o Projeto Localmente

Para rodar este projeto na sua máquina, siga os passos abaixo:

```bash
# 1. Clone o repositório
git clone [https://github.com/seu-usuario/pwa-lista-tarefas.git](https://github.com/seu-usuario/pwa-lista-tarefas.git)

# 2. Navegue até a pasta do projeto
cd pwa-lista-tarefas

# 3. Instale as dependências
npm install

# 5. Inicie o servidor de desenvolvimento
npm run dev
```

---

Projeto desenvolvido como parte de um exercício prático de desenvolvimento full-stack com foco em tecnologias serverless e PWA.