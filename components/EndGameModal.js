import React from "react";
import { View, Text, Modal, Pressable, StyleSheet } from "react-native";
import { EndGameModalStyles } from "../styles/EndGameModalStyles";

export default function EndGameModal({
  visible,
  acertos,
  totalPerguntas,
  onJogarNovamente,
  onVoltar,
}) {
  const porcentagem = Math.round((acertos / totalPerguntas) * 100);

  let emoji, mensagem, cor;
  if (porcentagem >= 80) {
    emoji = "🏆";
    mensagem = "Excelente!";
    cor = "#F1C40F";
  } else if (porcentagem >= 50) {
    mensagem = "Bom trabalho!";
    cor = "#27AE60";
  } else {
    mensagem = "Continue praticando!";
    cor = "#E74C3C";
  }

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View style={EndGameModalStyles.overlay}>
        <View style={EndGameModalStyles.container}>
          {/* Barra roxa no topo */}
          <View style={EndGameModalStyles.topBar} />

          {/* Emoji e título */}
          {emoji ? <Text style={EndGameModalStyles.emoji}>{emoji}</Text> : null}
          <Text style={EndGameModalStyles.title}>Fim do Jogo!</Text>

          {/* Resultado */}
          <Text style={EndGameModalStyles.result}>Você acertou</Text>
          <Text style={[EndGameModalStyles.score, { color: cor }]}>
            {acertos} de {totalPerguntas}
          </Text>
          <Text style={EndGameModalStyles.message}>{mensagem}</Text>

          {/* Botões */}
          <Pressable
            style={EndGameModalStyles.primaryButton}
            onPress={onJogarNovamente}
          >
            <Text style={EndGameModalStyles.primaryButtonText}>
              Jogar Novamente
            </Text>
          </Pressable>

          <Pressable
            style={EndGameModalStyles.secondaryButton}
            onPress={onVoltar}
          >
            <Text style={EndGameModalStyles.secondaryButtonText}>
              Voltar ao Início
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
