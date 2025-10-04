import AsyncStorage from '@react-native-async-storage/async-storage';

const LAST_OPENED_KEY = 'lastOpenedTime';

export const getGreeting = async (): Promise<string> => {
  try {
    const now = new Date();
    const currentTime = now.getTime();
    
    // Get last opened time from storage
    const lastOpenedStr = await AsyncStorage.getItem(LAST_OPENED_KEY);
    const lastOpened = lastOpenedStr ? parseInt(lastOpenedStr) : 0;
    
    // Check if opened within last 2 hours (2 * 60 * 60 * 1000 ms)
    const twoHoursAgo = currentTime - (2 * 60 * 60 * 1000);
    
    // Store current time for next check
    await AsyncStorage.setItem(LAST_OPENED_KEY, currentTime.toString());
    
    // If last opened was WITHIN 2 hours, show "Welcome back"
    if (lastOpened > twoHoursAgo && lastOpened > 0) {
      return "Welcome back";
    }
    
    // Otherwise, show time-based greeting
    const hour = now.getHours();
    
    if (hour >= 5 && hour < 12) {
      return "Good morning";
    } else if (hour >= 12 && hour < 17) {
      return "Good afternoon";
    } else if (hour >= 17 && hour < 22) {
      return "Good evening";
    } else {
      return "Good evening"; // Late night/early morning
    }
    
  } catch (error) {
    console.error('Error getting greeting:', error);
    // Fallback based on time
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 17) return "Good afternoon";
    return "Good evening!";
  }
};
