
import { Text, View, StyleSheet, TouchableOpacity, StatusBar } from "react-native";
import useTheme from "../../../hook/useTheme";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import {LinearGradient } from 'expo-linear-gradient'
import Header from "../../../components/Header";
import TodoInput from "../../../components/TodoInput";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { Doc } from "../../../convex/_generated/dataModel";

type Todo = Doc<"todos">

export default function Index() {
  const { toggleDarkMode,colors } = useTheme()
  const styles = createHomeStyles(colors)
  const todos = useQuery(api.todos.getTodos)
  const isLoading = todos === undefined
  if (isLoading) return <LoadingSpinner/>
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

