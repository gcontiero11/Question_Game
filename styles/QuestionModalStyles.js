import { StyleSheet } from "react-native";

export const questionModalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "#222831",
    borderRadius: 20,
    width: "100%",
    maxWidth: 400,
    overflow: "hidden",
  },
  timerBarContainer: {
    height: 8,
    backgroundColor: "#393E46",
    width: "100%",
  },
  timerBar: {
    height: "100%",
    backgroundColor: "#9B59B6", // Roxo/Rosa
  },
  timerText: {
    color: "#948979",
    fontSize: 14,
    textAlign: "right",
    paddingRight: 15,
    paddingTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#948979",
    textAlign: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  question: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#DFD0B8",
    textAlign: "center",
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  optionButton: {
    backgroundColor: "#393E46",
    marginHorizontal: 20,
    marginBottom: 15,
    paddingVertical: 15,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#9B59B6",
  },
  optionText: {
    color: "#DFD0B8",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  exitButton: {
    paddingVertical: 12,
    marginBottom: 15,
  },
  exitText: {
    color: "#948979",
    fontSize: 14,
    textAlign: "center",
  },
});
