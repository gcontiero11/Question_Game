import { StyleSheet } from "react-native";

export const feedBackModalStyle = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: '#222831',
    borderRadius: 20,
    width: '100%',
    maxWidth: 350,
    overflow: 'hidden',
    alignItems: 'center',
  },
  topBar: {
    height: 8,
    width: '100%',
  },
  icon: {
    fontSize: 60,
    marginTop: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },
  message: {
    fontSize: 16,
    color: '#948979',
    textAlign: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  button: {
    backgroundColor: '#9B59B6',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  exitButton: {
    paddingVertical: 12,
    marginBottom: 20,
  },
  exitText: {
    color: '#948979',
    fontSize: 14,
    textAlign: 'center',
  },
});