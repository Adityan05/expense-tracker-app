import {
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    useFonts
} from "@expo-google-fonts/inter";

export default function useFontsLoaded() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  
  return fontsLoaded;
}