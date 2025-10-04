import DashedSeparator from "@/components/DashedSeparator";
import ExpenseCard from "@/components/ExpenseCard";
import RecentExpenseItem from "@/components/RecentExpenseItem";
import SmallExpenseCard from "@/components/SmallExpenseCard";
import TopHeader from "@/components/TopHeader";
import type { Expense } from "@/db/database";
import { listExpenses } from "@/db/database";
import { useCharts } from "@/db/hooks";
import { styles } from "@/styles/Home.styles";
import { getGreeting } from "@/utils/greeting";
import useFontsLoaded from "@/utils/useFontsLoaded";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Health"
  | "Other";

export default function Home() {
  const [recent, setRecent] = useState<Expense[]>([]);
  const [greeting, setGreeting] = useState<string>("");
  const {
    byCategoryToday,
    byCategoryWeekly,
    byCategory,
    loading: chartsLoading,
    refresh: refreshCharts,
  } = useCharts();
  const todayTotal = byCategoryToday.reduce((sum, item) => sum + item.total, 0);
  const weekTotal = byCategoryWeekly.reduce((sum, item) => sum + item.total, 0);
  const monthTotal = byCategory.reduce((sum, item) => sum + item.total, 0);
  const refreshData = useCallback(async () => {
    try {
      const expenses = await listExpenses(5, 0);
      setRecent(expenses);
      await refreshCharts();
      const currentGreeting = await getGreeting();
      setGreeting(currentGreeting);
    } catch (error) {
      console.error("Error refreshing home data:", error);
    }
  }, [refreshCharts]);

  // Initial load
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Refresh when tab comes into focus
  useFocusEffect(
    useCallback(() => {
      refreshData();
    }, [refreshData])
  );

  // useEffect(() => {
  //   listExpenses(5, 0).then(setRecent).catch(console.error);
  // }, []);
  const fontsLoaded = useFontsLoaded();
  if (!fontsLoaded) return null;
  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <TopHeader greeting={greeting} />
        <ExpenseCard amount={chartsLoading ? 0 : todayTotal} />
        <View style={styles.midContainer}>
          <SmallExpenseCard
            label="This Week"
            amount={chartsLoading ? 0 : weekTotal}
          />
          <SmallExpenseCard
            label="This Month"
            amount={chartsLoading ? 0 : monthTotal}
          />
        </View>
        <DashedSeparator />
        <View style={styles.recentExpensesContainer}>
          <Text style={styles.recentExpensesContainerTitle}>
            Recent Expenses
          </Text>

          {recent.map((item) => (
            <RecentExpenseItem
              key={item.id}
              category={item.category as any}
              name={item.name}
              amount={item.amount}
              date={new Date(item.date).toLocaleDateString()}
            />
          ))}
        </View>
      </ScrollView>
      <TouchableOpacity style={styles.fab} onPress={() => router.push("/add")}>
        <MaterialIcons name="add" size={24} color="white" />
        <Text style={styles.fabText}>Add Expense</Text>
      </TouchableOpacity>
    </>
  );
}
