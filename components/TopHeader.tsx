import { styles } from "@/styles/Home.styles";
import { Text, View } from "react-native";
interface TopHeaderProps {
  greeting?: string;
}
export default function TopHeader({
  greeting = "Welcome back",
}: TopHeaderProps) {
  return (
    <View style={styles.topContainer}>
      <Text style={styles.title}>{greeting}</Text>
      <Text style={styles.subtitle}>Your today's expenses</Text>
    </View>
  );
}
