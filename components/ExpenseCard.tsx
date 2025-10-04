import { styles } from "@/styles/Home.styles";
import { formatNumber } from "@/utils/formatNumbers";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function ExpenseCard({ amount }: { amount: number }) {
  return (
    <View style={styles.expenseCard}>
      <Text style={styles.expenseCardText}>₹ {formatNumber(amount)}</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          router.push("/(tabs)/history");
        }}
      >
        <View style={styles.btnContent}>
          <MaterialIcons name="info-outline" size={20} color="white" />
          <Text style={styles.btnText}>See Details</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
