import { StyleSheet } from "react-native";

export const gameStyles = StyleSheet.create({
  // Estilos da pergunta
  questionContainer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#393E46",
    borderRadius: 20,
    overflow: "hidden",
    paddingBottom: 20,
  },
  timerBarContainer: {
    height: 8,
    backgroundColor: "#222831",
    width: "100%",
  },
  timerBar: {
    height: "100%",
    backgroundColor: "#9B59B6",
  },
  timerText: {
    color: "#948979",
    fontSize: 16,
    marginTop: 15,
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#948979",
    marginTop: 10,
  },
  questionText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#DFD0B8",
    textAlign: "center",
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  optionButton: {
    backgroundColor: "#222831",
    width: "90%",
    paddingVertical: 18,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#9B59B6",
    marginBottom: 12,
  },
  optionText: {
    color: "#DFD0B8",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  exitButton: {
    paddingVertical: 15,
    marginTop: 10,
  },
  exitText: {
    color: "#948979",
    fontSize: 14,
  },

  // Estilos do feedback
  feedbackContainer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#393E46",
    borderRadius: 20,
    overflow: "hidden",
    paddingBottom: 20,
  },
  feedbackBar: {
    height: 8,
    width: "100%",
  },
  feedbackIcon: {
    fontSize: 80,
    marginTop: 30,
  },
  feedbackTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 15,
  },
  feedbackMessage: {
    fontSize: 18,
    color: "#948979",
    marginTop: 10,
  },
  currentScore: {
    fontSize: 16,
    color: "#DFD0B8",
    marginTop: 20,
    marginBottom: 25,
  },
  continueButton: {
    backgroundColor: "#9B59B6",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 25,
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  // Estilos do fim de jogo
  endGameContainer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#393E46",
    borderRadius: 20,
    overflow: "hidden",
    paddingBottom: 25,
  },
  endGameBar: {
    height: 8,
    width: "100%",
    backgroundColor: "#9B59B6",
  },
  endGameEmoji: {
    fontSize: 80,
    marginTop: 30,
  },
  endGameTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#DFD0B8",
    marginTop: 15,
  },
  endGameResult: {
    fontSize: 18,
    color: "#948979",
    marginTop: 25,
  },
  endGameScore: {
    fontSize: 42,
    fontWeight: "bold",
    marginVertical: 10,
  },
  endGameMessage: {
    fontSize: 20,
    color: "#DFD0B8",
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: "#9B59B6",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    width: "80%",
    marginBottom: 12,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#948979",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    width: "80%",
  },
  secondaryButtonText: {
    color: "#DFD0B8",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
