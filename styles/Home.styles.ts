import colors from "@/constants/colors";
import { Dimensions, StyleSheet } from "react-native";
const CARD_HEIGHT = Dimensions.get("window").height * 0.17;
export const styles = StyleSheet.create({
  topContainer: {
    width: "92%", // 85% of screen width
    alignSelf: "center",
    marginBottom: 8,
  },
   loadingText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    marginTop: 20,
  },
  
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 12,
  },
  title: {
    fontSize: 40,
    fontFamily: "Inter_700Bold",
    color: colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 20,
    fontFamily: "Inter_600SemiBold",
    color: colors.textSecondary,
  },
  expenseCard: {
    width: "92%",
    // aspectRatio: 1.5,
    height: CARD_HEIGHT,
    backgroundColor: colors.primary,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    borderRadius: 12,
    alignSelf: "center",
    elevation: 8,
  },
  expenseCardText: {
    textAlign: "center",
    fontSize: 40,
    fontFamily: "Inter_700Bold",
    color: colors.surface,
  },
  btn: {
    padding: 8,
    backgroundColor: colors.secondary,
    elevation: 4,
    marginTop: 8,

    borderRadius: 8,
  },
  btnContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  btnText: {
    fontSize: 14,
    color: colors.surface,
    fontFamily: "Inter_600SemiBold",
  },
  midContainer: {
    marginTop: 10,
    width: "92%",
    height: CARD_HEIGHT-CARD_HEIGHT/4,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 8,
    alignSelf: "center",
    flexWrap: "wrap",
  },
  smallExpenseCard: {
    display: "flex",
    width: "47%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    backgroundColor: colors.secondBlue,
    // borderColor: colors.border,
    // borderWidth: 4,
    borderRadius: 8,
    elevation: 4,
  },
  smallCardTitle: {
    color: colors.background,
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    marginBottom: 6,
  },
  smallCardContent: {
    color: colors.surface,
    fontFamily: "Inter_700Bold",
    fontSize: 30,
    marginTop: 4,
    elevation: 8,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.secondary, // change to your secondary color
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 50, // pill shape
    elevation: 6, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
  },
  fabText: {
    color: "white",
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    marginLeft: 6,
  },
  recentExpensesContainer:{
width: "92%", 
    alignSelf: "center",
    marginBottom: 8,
  },
  recentExpensesContainerTitle:{
    fontSize:18,
    fontFamily:"Inter_600SemiBold",
    color:colors.textSecondary,
    marginBottom:8,

  },
});
