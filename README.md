# 🧠 Fast Quiz

Um jogo de perguntas e respostas (Quiz) desenvolvido com React Native e Expo.

## 📋 Sobre o Projeto

Fast Quiz é um aplicativo mobile de quiz onde o jogador deve responder perguntas de conhecimentos gerais dentro de um tempo limite. O jogo utiliza banco de dados local (SQLite) para armazenar as perguntas e garante que não haja repetição durante uma partida.

### Funcionalidades

- ⏱️ Timer de 8 segundos por pergunta
- 📊 30 perguntas disponíveis no banco de dados
- 🎯 10 perguntas por partida (sem repetição)
- 💾 Armazenamento local com SQLite
- 🎨 Interface moderna e responsiva

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **expo-sqlite** - Banco de dados local SQLite
- **React Hooks** - useState, useEffect, useCallback, useRef

## 📁 Estrutura do Projeto

```
hello_world/
├── App.js                 # Componente principal (navegação entre telas)
├── database.js            # Funções de acesso ao SQLite
├── questions.json         # Dados das perguntas
├── index.js               # Ponto de entrada
├── screens/
│   ├── HomeScreen.js      # Tela inicial
│   ├── GameScreen.js      # Tela do jogo (pergunta, feedback, fim)
│   └── LoadingScreen.js   # Tela de carregamento
├── components/
│   ├── QuestionModal.js   # Modal de pergunta (não utilizado)
│   ├── FeedbackModal.js   # Modal de feedback (não utilizado)
│   └── EndGameModal.js    # Modal de fim de jogo (não utilizado)
├── styles/
│   └── ...                # Arquivos de estilos
└── assets/
    └── ...                # Imagens e ícones
```

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) instalado no seu dispositivo móvel (Android/iOS)

### Instalação

1. **Clone o repositório** (ou navegue até a pasta do projeto):
   ```bash
   cd hello_world
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm start
   ```
   ou
   ```bash
   npx expo start
   ```

4. **Execute no dispositivo**:
   - Escaneie o QR Code com o app **Expo Go** (Android) ou câmera (iOS)
   - Ou pressione `a` para abrir no emulador Android
   - Ou pressione `i` para abrir no simulador iOS

### Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o servidor Expo |
| `npm run android` | Inicia no Android |
| `npm run ios` | Inicia no iOS |
| `npm run web` | Inicia no navegador |

## 🎮 Como Jogar

1. Na tela inicial, toque em **Iniciar Jogo**
2. Uma pergunta será exibida com duas opções de resposta
3. Você tem **8 segundos** para responder cada pergunta
4. Após responder, você verá se acertou ou errou
5. O jogo termina após 10 perguntas
6. No final, você verá sua pontuação e pode jogar novamente

## 🗃️ Banco de Dados

O aplicativo utiliza **SQLite** para armazenamento local. Na primeira execução, o banco de dados é criado automaticamente com a tabela `perguntas` contendo:

- `id` - Identificador único
- `pergunta` - Texto da pergunta
- `opcao1` - Primeira opção de resposta
- `opcao2` - Segunda opção de resposta
- `resposta_correta` - Índice da resposta correta (1 ou 2)

As perguntas são carregadas do arquivo `questions.json` na primeira execução.

## 📱 Telas do Aplicativo

### HomeScreen
Tela inicial com logo e botão para iniciar o jogo.

### GameScreen
Tela principal do jogo que alterna dinamicamente entre:
- **Pergunta**: Exibe a pergunta, opções e barra de tempo
- **Feedback**: Mostra se acertou ou errou
- **Fim de Jogo**: Exibe pontuação final e opções

## 👥 Autores

Desenvolvido como projeto de Engenharia de Software.

## 📄 Licença

Este projeto é privado e de uso acadêmico.
