
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import useTheme from "../../../hook/useTheme";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

export default function Index() {
  const { toggleDarkMode } = useTheme()
  const todos = useQuery(api.todos.getTodos)
  const addTodos = useMutation(api.todos.addTodo)
  const clearTodos = useMutation(api.todos.clearAllTodos)
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle darkMode</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
