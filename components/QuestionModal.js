import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  Animated,
  StyleSheet,
} from "react-native";

const TEMPO_LIMITE = 30; // 30 segundos

export default function QuestionModal({
  visible,
  perguntaNumero,
  totalPerguntas,
  pergunta,
  opcao1,
  opcao2,
  onResposta,
  onTempoEsgotado,
  onSair,
}) {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const [tempoRestante, setTempoRestante] = useState(TEMPO_LIMITE);

  useEffect(() => {
    if (visible && pergunta) {
      // Reset da animação
      progressAnim.setValue(0);
      setTempoRestante(TEMPO_LIMITE);

      // Animação da barra de progresso
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: TEMPO_LIMITE * 1000,
        useNativeDriver: false,
      }).start();

      // Timer para contagem regressiva
      const interval = setInterval(() => {
        setTempoRestante((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            onTempoEsgotado();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        clearInterval(interval);
        progressAnim.stopAnimation();
      };
    }
  }, [visible, pergunta]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  if (!pergunta) return null;

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View style={modalStyles.overlay}>
        <View style={modalStyles.container}>
          {/* Barra de tempo no topo */}
          <View style={modalStyles.timerBarContainer}>
            <Animated.View
              style={[modalStyles.timerBar, { width: progressWidth }]}
            />
          </View>

          {/* Tempo restante */}
          <Text style={modalStyles.timerText}>⏱️ {tempoRestante}s</Text>

          {/* Título */}
          <Text style={modalStyles.title}>
            Pergunta {perguntaNumero}/{totalPerguntas}
          </Text>

          {/* Pergunta */}
          <Text style={modalStyles.question}>{pergunta}</Text>

          {/* Opções */}
          <Pressable
            style={modalStyles.optionButton}
            onPress={() => onResposta(1)}
          >
            <Text style={modalStyles.optionText}>{opcao1}</Text>
          </Pressable>

          <Pressable
            style={modalStyles.optionButton}
            onPress={() => onResposta(2)}
          >
            <Text style={modalStyles.optionText}>{opcao2}</Text>
          </Pressable>

          {/* Botão Sair */}
          <Pressable style={modalStyles.exitButton} onPress={onSair}>
            <Text style={modalStyles.exitText}>✕ Sair do Jogo</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
