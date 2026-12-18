
import { Text, View, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import useTheme from "../../../hook/useTheme";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import {LinearGradient } from 'expo-linear-gradient'
import Header from "../../../components/Header";
import TodoInput from "../../../components/TodoInput";

export default function Index() {
  const { toggleDarkMode,colors } = useTheme()
  const styles = createHomeStyles(colors)
  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <StatusBar barStyle={colors.statusBarStyle}/>
        <SafeAreaView style={styles.safeArea}>
          <Header/>
          <TodoInput/>
          <Text>Edit src/app/index.tsx to edit this screen.</Text>
          <TouchableOpacity onPress={toggleDarkMode}>
            <Text>Toggle dark</Text>
          </TouchableOpacity>
        </SafeAreaView>
    </LinearGradient>
  );
}

