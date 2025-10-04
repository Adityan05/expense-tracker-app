import colors from "@/constants/colors";
import useFontsLoaded from "@/utils/useFontsLoaded";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import type { ComponentProps } from "react";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
// Type for all categories your app supports
type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Health"
  | "Other";

// Extracts correct type for MaterialIcons `name` prop
type MaterialIconName = ComponentProps<typeof MaterialIcons>["name"];

type RecentExpenseItemProps = {
  category: Category;
  name: string;
  amount: number;
  date: string;
};

// Mapping is now fully type-checked
const categoryIcons: Record<Category, MaterialIconName> = {
  Food: "fastfood",
  Transport: "directions-bus",
  Shopping: "shopping-bag",
  Entertainment: "movie",
  Bills: "receipt",
  Health: "healing",
  Other: "more-horiz",
};

// Category colors
const categoryColors: Record<Category, string> = {
  Food: "#FF9800",
  Transport: "#2196F3",
  Shopping: "#9C27B0",
  Entertainment: "#E91E63",
  Bills: "#F44336",
  Health: "#4CAF50",
  Other: "#607D8B",
};

export default function RecentExpenseItem({
  category,
  name,
  amount,
  date,
}: RecentExpenseItemProps) {
  const fontsLoaded = useFontsLoaded();
  if (!fontsLoaded) return null;
  return (
    <View style={styles.container}>
      {/* Category Icon */}
      <View style={[styles.iconContainer, { backgroundColor: categoryColors[category] }]}>
        <MaterialIcons
          name={categoryIcons[category]} // always valid now
          size={24}
          color="#fff"
        />
      </View>

      {/* Name & Date */}
      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      {/* Amount */}
      <Text style={styles.amount}>₹ {amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconContainer: {
    borderRadius: 30,
    padding: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "Inter_600SemiBold",
  },
  date: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
  amount: {
    fontSize: 16,
    color: "#E53935",
    fontFamily: "Inter_700Bold",
  },
});
