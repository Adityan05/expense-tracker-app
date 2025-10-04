import colors from "@/constants/colors";
import { useAddExpense } from "@/db/hooks";
import { styles } from "@/styles/AddExpense.styles";
import useFontsLoaded from "@/utils/useFontsLoaded";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";

// Type for all categories your app supports
type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Health"
  | "Other";

// Mapping for category icons
const categoryIcons: Record<Category, string> = {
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

// Array of all categories for dropdown
const categories: Category[] = [
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Bills",
  "Health",
  "Other",
];

export default function AddExpense() {
  const { save } = useAddExpense();
  const fontsLoaded = useFontsLoaded();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [modalVisible, setModalVisible] = useState(false);
  const showToast = (message: string): void => {
    if (Platform.OS === "android") {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      alert(message);
    }
  };
  const handleSave = async () => {
    if (!name.trim()) {
      showToast("Please enter expense name");
      return;
    }
    if (!amount.trim() || isNaN(Number(amount))) {
      showToast("Please enter a valid amount");
      return;
    }
    if (!selectedCategory) {
      showToast("Please select a category");
      return;
    }

    try {
      await save(name, Number(amount), selectedCategory);
      showToast("Expense saved successfully!");
      setName("");
      setAmount("");
      setSelectedCategory(null);
    } catch (e) {
      console.error(e);
      showToast("Failed to save expense");
    }
  };

  if (!fontsLoaded) return null;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container}>
        <View style={styles.topTitleContainer}>
          <Text style={styles.topTitleText}>Add Expense</Text>
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            minHeight: 400,
          }}
        >
          <View style={styles.formContainer}>
            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Expense Name</Text>
              <View style={styles.textInputWrapper}>
                <MaterialIcons
                  name="question-mark"
                  size={20}
                  color={colors.textSecondary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="What did you spend on?"
                  value={name}
                  onChangeText={setName}
                  placeholderTextColor={colors.textSecondary}
                />
              </View>
            </View>

            {/* Amount Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Amount</Text>
              <View style={styles.textInputWrapper}>
                <Text style={styles.currencySymbol}>₹</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="0"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>
            </View>

            {/* Category Selector */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Category</Text>
              <TouchableOpacity
                style={styles.categorySelector}
                onPress={() => setModalVisible(true)}
              >
                {selectedCategory ? (
                  <View style={styles.selectedCategory}>
                    <View
                      style={[
                        styles.categoryIcon,
                        { backgroundColor: categoryColors[selectedCategory] },
                      ]}
                    >
                      <MaterialIcons
                        name={
                          categoryIcons[
                            selectedCategory
                          ] as keyof typeof MaterialIcons.glyphMap
                        }
                        size={20}
                        color="white"
                      />
                    </View>
                    <Text style={styles.categoryText}>{selectedCategory}</Text>
                  </View>
                ) : (
                  <Text style={styles.placeholderText}>Select a category</Text>
                )}
                <MaterialIcons
                  name="arrow-drop-down"
                  size={24}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            {/* Save Button */}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Expense</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Category Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Category</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialIcons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={categories}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.categoryItem}
                  onPress={() => {
                    setSelectedCategory(item);
                    setModalVisible(false);
                  }}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: categoryColors[item] },
                    ]}
                  >
                    <MaterialIcons
                      name={
                        categoryIcons[
                          item
                        ] as keyof typeof MaterialIcons.glyphMap
                      }
                      size={20}
                      color="white"
                    />
                  </View>
                  <Text style={styles.categoryItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
