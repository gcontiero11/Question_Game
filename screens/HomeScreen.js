import { View, Text, Pressable, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "../styles/Styles";
import dados from "../questions.json";

const TOTAL_PERGUNTAS = 10;

export default function HomeScreen({ onStartGame }) {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Logo/Imagem do Quiz */}
      <Image source={require("../assets/botao-play.png")} style={styles.logo} />

      <Text style={styles.title}>Fast Quiz</Text>
      <Text style={styles.subtitle}>Seja rápido!</Text>

      {/* Botão Iniciar */}
      <Pressable style={styles.button} onPress={onStartGame}>
        <Text style={styles.buttonText}>Iniciar Jogo</Text>
      </Pressable>

      {/* Informações do jogo */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {dados.length} perguntas disponíveis
        </Text>
        <Text style={styles.infoText}>
          {TOTAL_PERGUNTAS} perguntas por jogo
        </Text>
      </View>
    </View>
  );
}
