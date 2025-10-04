import colors from "@/constants/colors";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";

const screenWidth = Dimensions.get("window").width;

function AreaChartCard({
  title,
  data,
  lineColor,
  isHalfWidth = false, // New prop for side-by-side layout
}: {
  title: string;
  data: {
    labels: string[];
    datasets: {
      data: number[];
    }[];
  };
  lineColor: string;
  isHalfWidth?: boolean;
}) {
  // Transform data to gifted-charts format
  const chartData = data.datasets[0].data.map((value, index) => ({
    value: value,
    label: data.labels[index],
  }));

  // Calculate chart width based on layout
  const chartWidth = isHalfWidth
    ? screenWidth / 2 - 40 // Side by side with padding
    : screenWidth - 64; // Full width with padding

  return (
    <View style={[styles.container, isHalfWidth && styles.halfWidthContainer]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.chartContainer}>
        <LineChart
          data={chartData}
          areaChart
          width={chartWidth}
          height={180}
          curved
          color={lineColor}
          startFillColor={lineColor}
          endFillColor={lineColor}
          startOpacity={0.8}
          endOpacity={0.1}
          spacing={chartWidth / (chartData.length + 1)}
          thickness={3}
          // Data points
          hideDataPoints={false}
          dataPointsColor={lineColor}
          dataPointsRadius={4}
          // Grid lines (light background)
          hideRules={true}
          rulesType="solid"
          rulesColor="rgba(128, 128, 128, 0.15)" // Very light grid lines
          rulesThickness={1}
          // Axis styling
          hideYAxisText={true}
          xAxisColor="rgba(128, 128, 128, 0.2)"
          yAxisColor="rgba(128, 128, 128, 0.2)"
          xAxisThickness={1}
          yAxisThickness={1}
          // Interactive features
          showVerticalLines
          verticalLinesColor="rgba(128, 128, 128, 0.3)"
          showValuesAsDataPointsText
          dataPointsHeight={6}
          dataPointsWidth={6}
          // Font styling

          xAxisLabelTextStyle={{
            color: colors.text,
            fontSize: 11,
            fontFamily: "Inter_400Regular",
          }}
          yAxisTextStyle={{
            color: colors.text,
            fontSize: 11,
            fontFamily: "Inter_400Regular",
          }}
          // Touch interaction
          stripColor={lineColor}
          stripHeight={180}
          stripOpacity={0.8}
          // Value display on touch
          textShiftY={-8}
          textShiftX={-10}
          textFontSize={12}
          textColor={colors.text}
          // Background
          backgroundColor={colors.surface}
          // Styling
          initialSpacing={20}
          endSpacing={10}
        />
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  halfWidthContainer: {
    width: "48%", // Side by side layout
    marginRight: "2%",
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold", // Inter font
    color: colors.text,
    marginBottom: 12,
    textAlign: "center",
  },
  chartContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default React.memo(AreaChartCard);
