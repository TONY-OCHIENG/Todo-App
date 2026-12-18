
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import useTheme, { ColorScheme } from "../../../hook/useTheme";

export default function Index() {
  const { toggleDarkMode,colors } = useTheme()
  const styles = createStyles(colors)
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toggle dark</Text>
      </TouchableOpacity>
    </View>
  );
}
const createStyles = (colors: ColorScheme) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.bg
    },
  })

  return styles
}

;
