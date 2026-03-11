import { StyleSheet } from "react-native";

export const EndGameModalStyles = StyleSheet.create({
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
    maxWidth: 350,
    overflow: "hidden",
    alignItems: "center",
  },
  topBar: {
    height: 8,
    width: "100%",
    backgroundColor: "#9B59B6",
  },
  emoji: {
    fontSize: 70,
    marginTop: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#DFD0B8",
    marginTop: 10,
  },
  result: {
    fontSize: 16,
    color: "#948979",
    marginTop: 20,
  },
  score: {
    fontSize: 36,
    fontWeight: "bold",
    marginVertical: 5,
  },
  message: {
    fontSize: 18,
    color: "#DFD0B8",
    marginBottom: 25,
  },
  primaryButton: {
    backgroundColor: "#9B59B6",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 10,
    width: "80%",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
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
    marginBottom: 25,
    width: "80%",
  },
  secondaryButtonText: {
    color: "#DFD0B8",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
