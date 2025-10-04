import DonutChart from "@/components/charts/DonutChart";
import colors from "@/constants/colors";
import { useCharts } from "@/db/hooks";
import useFontsLoaded from "@/utils/useFontsLoaded";
import { useFocusEffect } from "expo-router";
import LottieView from "lottie-react-native";
import React, { useCallback, useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// Category colors
const categoryColors = {
  Food: "#FF9800",
  Transport: "#2196F3",
  Shopping: "#9C27B0",
  Entertainment: "#E91E63",
  Bills: "#F44336",
  Health: "#4CAF50",
  Other: "#607D8B",
};

export default function Stats() {
  const {
    loading: chartsLoading,
    weekly,
    monthly,
    byCategory,
    byCategoryWeekly,
    byCategoryToday,
    refresh,
  } = useCharts();
  // const { loading: chartsLoading, weekly, monthly, byCategory } = useCharts();
  const fontsLoaded = useFontsLoaded();
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("today");

  const getSelectedCategoryData = () => {
    switch (selectedPeriod) {
      case "today":
        return byCategoryToday;
      case "week":
        return byCategoryWeekly;
      case "month":
        return byCategory;
      default:
        return byCategoryToday;
    }
  };

  // const weeklyData = {
  //   labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  //   datasets: [{ data: weekly }],
  // };

  // const monthlyData = {
  //   labels: monthly.map((m) => m.ym.slice(5)), // MM
  //   datasets: [{ data: monthly.map((m) => m.total) }],
  // };

  const categoryData = getSelectedCategoryData().map((c) => ({
    name: c.category,
    amount: c.total,
    color: categoryColors[c.category as keyof typeof categoryColors] ?? "#888",
  }));

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500); // little longer for animation
    return () => clearTimeout(timer);
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.topTitleContainer}>
        <Text style={styles.topTitleText}>Statistics</Text>
      </View>

      <View style={styles.selectorContainer}>
        <TouchableOpacity
          style={[
            styles.selectorButton,
            selectedPeriod === "today" && styles.selectedButton,
          ]}
          onPress={() => setSelectedPeriod("today")}
        >
          <Text
            style={[
              styles.selectorText,
              selectedPeriod === "today" && styles.selectedText,
            ]}
          >
            Today
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.selectorButton,
            selectedPeriod === "week" && styles.selectedButton,
          ]}
          onPress={() => setSelectedPeriod("week")}
        >
          <Text
            style={[
              styles.selectorText,
              selectedPeriod === "week" && styles.selectedText,
            ]}
          >
            Week
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.selectorButton,
            selectedPeriod === "month" && styles.selectedButton,
          ]}
          onPress={() => setSelectedPeriod("month")}
        >
          <Text
            style={[
              styles.selectorText,
              selectedPeriod === "month" && styles.selectedText,
            ]}
          >
            Month
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <LottieView
            source={require("@/assets/animations/loading.json")}
            autoPlay
            loop
            style={{ width: 150, height: 150 }}
          />
        </View>
      ) : (
        // In your Stats.tsx, replace the chart section with:
        <ScrollView showsVerticalScrollIndicator={false}>
          <DonutChart
            title={`Expenses - ${
              selectedPeriod === "today"
                ? "Today"
                : selectedPeriod === "week"
                ? "This Week"
                : "This Month"
            }`}
            data={categoryData.map((item) => ({
              x: item.name,
              y: item.amount,
              color: item.color,
            }))}
          />

          {/* Full width area charts */}
          {/* <AreaChartCard
            title="Weekly Trend"
            data={weeklyData}
            lineColor="#2196F3"
          />
          <AreaChartCard
            title="Monthly Trend"
            data={monthlyData}
            lineColor="#4CAF50"
          /> */}
        </ScrollView>
      )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  chartsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  selectorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 16,
    width: "92%",
    alignSelf: "center",
  },
  selectorButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.textSecondary,
    marginHorizontal: 8,
    backgroundColor: colors.background,
  },
  selectedButton: {
    backgroundColor: colors.primary || "#2196F3",
    borderColor: colors.primary || "#2196F3",
  },
  selectorText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.textSecondary,
  },
  selectedText: {
    color: "white",
  },
});
