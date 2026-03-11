import React from "react";
import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "../styles/Styles";

export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.loadingText}>Carregando...</Text>
      <StatusBar style="auto" />
    </View>
  );
}
