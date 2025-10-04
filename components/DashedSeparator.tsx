import { View } from "react-native";

export default function DashedSeparator() {
  return (
    <View
      style={{
        borderBottomColor: "#bababaff",
        borderBottomWidth: 2,
        borderStyle: "dashed",
        marginVertical: 16,
      }}
    />
  );
}
