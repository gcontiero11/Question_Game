import React, { useState, useCallback, useEffect, useRef } from "react";
import { View, Text, Pressable, Animated, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "../styles/Styles";
import { gameStyles } from "../styles/GameStyles";
import { sortearPergunta, resetPerguntasRespondidas } from "../database";

const TOTAL_PERGUNTAS = 10;
const TEMPO_LIMITE = 8;

export default function GameScreen({ onEndGame }) {
  const [acertos, setAcertos] = useState(0);
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [pergunta, setPergunta] = useState(null);
  const [tempoRestante, setTempoRestante] = useState(TEMPO_LIMITE);

  // Estados da tela: 'question' | 'feedback' | 'endgame'
  const [gameState, setGameState] = useState("question");
  const [feedbackData, setFeedbackData] = useState({
    acertou: false,
    mensagem: "",
  });

  const progressAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef(null);

  // Limpa o timer
  const limparTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    progressAnim.stopAnimation();
  };

  // Inicia o timer
  const iniciarTimer = () => {
    limparTimer();
    progressAnim.setValue(0);
    setTempoRestante(TEMPO_LIMITE);

    Animated.timing(progressAnim, {
      toValue: 1,
      duration: TEMPO_LIMITE * 1000,
      useNativeDriver: false,
    }).start();

    timerRef.current = setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 1) {
          limparTimer();
          handleTempoEsgotado();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Carrega e mostra uma nova pergunta
  const carregarPergunta = useCallback(async () => {
    const novaPergunta = await sortearPergunta();

    if (!novaPergunta) {
      setGameState("endgame");
      return;
    }

    setPergunta(novaPergunta);
    setGameState("question");
    setTimeout(() => iniciarTimer(), 100);
  }, []);

  // Inicia o jogo
  useEffect(() => {
    resetPerguntasRespondidas();
    carregarPergunta();

    return () => limparTimer();
  }, []);

  // Quando o tempo esgota
  const handleTempoEsgotado = () => {
    limparTimer();

    const novaPerguntaNum = perguntaAtual + 1;
    setPerguntaAtual(novaPerguntaNum);

    if (novaPerguntaNum >= TOTAL_PERGUNTAS) {
      setGameState("endgame");
    } else {
      setFeedbackData({ acertou: false, mensagem: "Tempo esgotado!" });
      setGameState("feedback");
    }
  };

  // Verifica a resposta
  const verificarResposta = (respostaEscolhida) => {
    limparTimer();

    const acertou = respostaEscolhida === pergunta.resposta_correta;

    if (acertou) {
      setAcertos((prev) => prev + 1);
    }

    const novaPerguntaNum = perguntaAtual + 1;
    setPerguntaAtual(novaPerguntaNum);

    if (novaPerguntaNum >= TOTAL_PERGUNTAS) {
      // Atualiza acertos antes de mostrar endgame
      if (acertou) {
        setGameState("endgame");
      } else {
        setGameState("endgame");
      }
    } else {
      setFeedbackData({
        acertou,
        mensagem: acertou ? "Muito bem!" : "Tente novamente na próxima!",
      });
      setGameState("feedback");
    }
  };

  // Continua para próxima pergunta
  const handleContinuar = () => {
    carregarPergunta();
  };

  // Reinicia o jogo
  const reiniciarJogo = () => {
    limparTimer();
    setAcertos(0);
    setPerguntaAtual(0);
    resetPerguntasRespondidas();
    setTimeout(() => carregarPergunta(), 100);
  };

  // Volta ao início
  const voltarInicio = () => {
    limparTimer();
    resetPerguntasRespondidas();
    onEndGame();
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  // Renderiza a tela de pergunta
  const renderQuestion = () => (
    <View style={gameStyles.questionContainer}>
      {/* Barra de tempo */}
      <View style={gameStyles.timerBarContainer}>
        <Animated.View
          style={[gameStyles.timerBar, { width: progressWidth }]}
        />
      </View>

      {/* Timer */}
      <Text style={gameStyles.timerText}>{tempoRestante}s</Text>

      {/* Número da pergunta */}
      <Text style={gameStyles.questionNumber}>
        Pergunta {perguntaAtual + 1}/{TOTAL_PERGUNTAS}
      </Text>

      {/* Pergunta */}
      <Text style={gameStyles.questionText}>{pergunta?.pergunta}</Text>

      {/* Opções */}
      <Pressable
        style={gameStyles.optionButton}
        onPress={() => verificarResposta(1)}
      >
        <Text style={gameStyles.optionText}>{pergunta?.opcao1}</Text>
      </Pressable>

      <Pressable
        style={gameStyles.optionButton}
        onPress={() => verificarResposta(2)}
      >
        <Text style={gameStyles.optionText}>{pergunta?.opcao2}</Text>
      </Pressable>

      {/* Botão Sair */}
      <Pressable style={gameStyles.exitButton} onPress={voltarInicio}>
        <Text style={gameStyles.exitText}>✕ Sair do Jogo</Text>
      </Pressable>
    </View>
  );

  // Renderiza a tela de feedback
  const renderFeedback = () => (
    <View style={gameStyles.feedbackContainer}>
      {/* Barra colorida */}
      <View
        style={[
          gameStyles.feedbackBar,
          { backgroundColor: feedbackData.acertou ? "#27AE60" : "#E74C3C" },
        ]}
      />

      {/* Título */}
      <Text
        style={[
          gameStyles.feedbackTitle,
          { color: feedbackData.acertou ? "#27AE60" : "#E74C3C" },
        ]}
      >
        {feedbackData.acertou ? "Correto!" : "Errado!"}
      </Text>

      {/* Mensagem */}
      <Text style={gameStyles.feedbackMessage}>{feedbackData.mensagem}</Text>

      {/* Placar atual */}
      <Text style={gameStyles.currentScore}>
        Acertos: {acertos}/{perguntaAtual}
      </Text>

      {/* Botão Continuar */}
      <Pressable style={gameStyles.continueButton} onPress={handleContinuar}>
        <Text style={gameStyles.continueButtonText}>Próxima Pergunta</Text>
      </Pressable>

      {/* Botão Sair */}
      <Pressable style={gameStyles.exitButton} onPress={voltarInicio}>
        <Text style={gameStyles.exitText}>✕ Sair do Jogo</Text>
      </Pressable>
    </View>
  );

  // Renderiza a tela de fim de jogo
  const renderEndGame = () => {
    const porcentagem = Math.round((acertos / TOTAL_PERGUNTAS) * 100);
    let emoji, mensagem, cor;

    if (porcentagem >= 80) {
      emoji = "🏆";
      mensagem = "Excelente!";
      cor = "#F1C40F";
    } else if (porcentagem >= 50) {
      emoji = "";
      mensagem = "Bom trabalho!";
      cor = "#27AE60";
    } else {
      emoji = "";
      mensagem = "Continue praticando!";
      cor = "#E74C3C";
    }

    return (
      <View style={gameStyles.endGameContainer}>
        {/* Barra roxa */}
        <View style={gameStyles.endGameBar} />
        {/* Emoji */}
        {emoji && <Text style={gameStyles.endGameEmoji}>{emoji}</Text>}
        {/* Título */}
        <Text style={gameStyles.endGameTitle}>Fim do Jogo!</Text>
        {/* Resultado */}
        <Text style={gameStyles.endGameResult}>Você acertou</Text>
        <Text style={[gameStyles.endGameScore, { color: cor }]}>
          {acertos} de {TOTAL_PERGUNTAS}
        </Text>
        <Text style={gameStyles.endGameMessage}>{mensagem}</Text>F{/* Botões */}
        <Pressable style={gameStyles.primaryButton} onPress={reiniciarJogo}>
          <Text style={gameStyles.primaryButtonText}>Jogar Novamente</Text>
        </Pressable>
        <Pressable style={gameStyles.secondaryButton} onPress={voltarInicio}>
          <Text style={gameStyles.secondaryButtonText}>Voltar ao Início</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {gameState === "question" && pergunta && renderQuestion()}
      {gameState === "feedback" && renderFeedback()}
      {gameState === "endgame" && renderEndGame()}
    </View>
  );
}
