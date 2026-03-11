import React from "react";
import { View, Text, Modal, Pressable, StyleSheet } from "react-native";
import { feedBackModalStyle } from "../styles/FeedbackModalStyles";

export default function FeedbackModal({
  visible,
  acertou,
  mensagem,
  onContinuar,
  onSair,
  textoBotao = "Próxima Pergunta",
}) {
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View style={feedBackModalStyle.overlay}>
        <View style={feedBackModalStyle.container}>
          {/* Barra colorida no topo */}
          <View
            style={[
              feedBackModalStyle.topBar,
              { backgroundColor: acertou ? "#27AE60" : "#E74C3C" },
            ]}
          />

          {/* Ícone e título */}
          <Text
            style={[
              feedBackModalStyle.title,
              { color: acertou ? "#27AE60" : "#E74C3C" },
            ]}
          >
            {acertou ? "Correto!" : "Errado!"}
          </Text>

          {/* Mensagem */}
          <Text style={feedBackModalStyle.message}>{mensagem}</Text>

          {/* Botão */}
          <Pressable style={feedBackModalStyle.button} onPress={onContinuar}>
            <Text style={feedBackModalStyle.buttonText}>{textoBotao}</Text>
          </Pressable>

          {/* Botão Sair */}
          <Pressable style={feedBackModalStyle.exitButton} onPress={onSair}>
            <Text style={feedBackModalStyle.exitText}>✕ Sair do Jogo</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
