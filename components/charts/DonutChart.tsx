import colors from "@/constants/colors";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";

function DonutChart({
  title,
  data,
}: {
  title: string;
  data: Array<{ x: string; y: number; color: string }>;
}) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // Calculate total for percentages
  const total = data.reduce((sum, item) => sum + item.y, 0);

  // Transform data to gifted-charts format WITHOUT text on slices
  const chartData = data.map((item, index) => {
    return {
      value: item.y,
      color: item.color,
      label: item.x,
      focused: selectedIndex === index,
      onPress: () => {
        setSelectedIndex(selectedIndex === index ? -1 : index);
      },
      // Add stroke to create spacing between slices
      strokeWidth: 3,
      strokeColor: colors.background,
    };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.chartContainer}>
        <PieChart
          data={chartData}
          donut
          innerRadius={60}
          radius={110}
          // Interactive features
          focusOnPress={true}
          toggleFocusOnPress={true}
          extraRadius={8}
          // Slice spacing effect
          strokeWidth={3}
          strokeColor={colors.background}
          // REMOVE TEXT FROM PIE SLICES
          showText={false}
          // Enhanced center label
          centerLabelComponent={() => (
            <View style={styles.centerLabel}>
              <Text style={styles.centerText}>Total</Text>
              <Text style={styles.centerAmount}>₹{total.toLocaleString()}</Text>
              {selectedIndex >= 0 && (
                <View style={styles.selectedInfo}>
                  <Text style={styles.selectedCategory}>
                    {data[selectedIndex].x}
                  </Text>
                  <Text style={styles.selectedValue}>
                    ₹{data[selectedIndex].y.toLocaleString()}
                  </Text>
                </View>
              )}
            </View>
          )}
          // 3D effect for modern look
          shadow={true}
          shadowColor="#000"
          shadowWidth={4}
        />
      </View>

      {/* Legend showing category names AND values */}
      <View style={styles.compactLegendContainer}>
        {chartData.map((item, index) => {
          const isSelected = selectedIndex === index;

          return (
            <View
              key={index}
              style={[
                styles.compactLegendItem,
                isSelected && styles.compactLegendItemSelected,
              ]}
            >
              <View
                style={[
                  styles.compactLegendColor,
                  { backgroundColor: item.color },
                ]}
              />
              <Text style={styles.compactLegendText}>
                {item.label}: ₹{item.value.toLocaleString()}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    elevation: 3,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 16,
    color: colors.text,
    textAlign: "center",
  },
  chartContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  centerLabel: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: colors.text,
    opacity: 0.7,
  },
  centerAmount: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: colors.text,
    marginTop: 2,
  },
  selectedInfo: {
    alignItems: "center",
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.text + "20",
  },
  selectedCategory: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    color: colors.text,
    opacity: 0.8,
  },
  selectedValue: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.text,
    marginTop: 1,
  },
  // Legend styles
  compactLegendContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  compactLegendItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.text + "05",
  },
  compactLegendItemSelected: {
    backgroundColor: colors.text + "10",
  },
  compactLegendColor: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  compactLegendText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.text,
  },
});

export default React.memo(DonutChart);
