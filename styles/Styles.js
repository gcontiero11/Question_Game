import { StyleSheet } from "react-native";

// Paleta de cores
// Primária: #393E46
// Primária escura: #222831
// Secundária: #DFD0B8
// Secundária escura: #948979

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222831",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  loadingText: {
    fontSize: 18,
    color: "#DFD0B8",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#DFD0B8",
    marginBottom: 10,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 18,
    color: "#948979",
    marginBottom: 30,
  },
  scoreContainer: {
    backgroundColor: "#393E46",
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  scoreText: {
    fontSize: 18,
    color: "#DFD0B8",
    fontWeight: "600",
    marginVertical: 2,
  },
  button: {
    backgroundColor: "#DFD0B8",
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginVertical: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: "#222831",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#948979",
    elevation: 0,
    shadowOpacity: 0,
  },
  secondaryButtonText: {
    color: "#DFD0B8",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  infoContainer: {
    position: "absolute",
    bottom: 40,
    alignItems: "center",
  },
  infoText: {
    color: "#948979",
    fontSize: 14,
    marginVertical: 2,
  },
});
