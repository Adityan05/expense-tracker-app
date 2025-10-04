import RecentExpenseItem from "@/components/RecentExpenseItem";
import colors from "@/constants/colors";
// import type { Expense } from "@/db/database";
import { useSectionedExpenses } from "@/db/hooks";
import useFontsLoaded from "@/utils/useFontsLoaded";
import { useFocusEffect } from "expo-router";
import React, { useCallback } from "react";

import { SectionList, StyleSheet, Text, View } from "react-native";

type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Health"
  | "Other";

type Expense = {
  id: string;
  name: string;
  category: Category;
  amount: number;
  date: string;
};

// Category colors (same as in add.tsx)
const categoryColors: Record<Category, string> = {
  Food: "#FF9800",
  Transport: "#2196F3",
  Shopping: "#9C27B0",
  Entertainment: "#E91E63",
  Bills: "#F44336",
  Health: "#4CAF50",
  Other: "#607D8B",
};

export default function History() {
  const fontsLoaded = useFontsLoaded();
  const { sections, loading, refresh } = useSectionedExpenses();
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );
  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.topTitleContainer}>
        <Text style={styles.topTitleText}>History</Text>
      </View>

      <SectionList
        sections={sections as any}
        keyExtractor={(item: Expense) => item.id}
        renderItem={({ item }) => (
          <RecentExpenseItem
            category={item.category as any}
            name={item.name}
            amount={item.amount}
            date={new Date(item.date).toLocaleString()}
          />
        )}
        renderSectionHeader={({ section: { title } }) => (
          <>
            {title === "Past" && (
              <Text style={styles.noteText}>
                Only last 30 days' data is saved
              </Text>
            )}
            <Text style={styles.sectionTitle}>{title}</Text>
          </>
        )}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 12,
  },
  topTitleContainer: {
    width: "92%",
    alignSelf: "center",
    marginBottom: 24,
    marginTop: 12,
  },
  topTitleText: {
    fontSize: 40,
    fontFamily: "Inter_700Bold",
    color: colors.text,
  },
  contentContainer: {
    width: "92%",
    alignSelf: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    color: colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  expenseItemContainer: {
    marginBottom: 8,
  },
  sectionSeparator: {
    marginVertical: 8,
  },
  noteText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular", // or whatever regular font you're using
    color: colors.textSecondary, // or a muted color like '#666' or colors.text with opacity
    textAlign: "center",
    marginBottom: 8,
    marginTop: 8,
  },
});
