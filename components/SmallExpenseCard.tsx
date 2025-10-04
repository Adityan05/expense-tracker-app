import { styles } from "@/styles/Home.styles";
import { formatNumber } from "@/utils/formatNumbers";
import { Text, View } from "react-native";

interface Props {
  label: string;
  amount: number;
}

export default function SmallExpenseCard({ label, amount }: Props) {
  return (
    <View style={styles.smallExpenseCard}>
      <Text style={styles.smallCardTitle}>{label}</Text>
      <Text style={styles.smallCardContent}>₹ {formatNumber(amount)}</Text>
    </View>
  );
}
