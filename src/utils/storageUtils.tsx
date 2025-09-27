import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageUtils = {
    setItem: async (key: string, value: any) => {
        try {
            const jsonValue = JSON.stringify(value);
            await AsyncStorage.setItem(key, jsonValue);
            console.log("Added");

        } catch (error) {
            console.error('Error storing data:', error);
            throw error;
        }
    },
    getItem: async (key: string) => {
        try {
            const jsonValue = await AsyncStorage.getItem(key);
            return jsonValue != null ? JSON.parse(jsonValue) : null;
        } catch (error) {
            console.error('Error retrieving data:', error);
            return null;
        }
    },
    hasItem: async (key: string) => {
        try {
            const value = await AsyncStorage.getItem(key);
            return value !== null;
        } catch (error) {
            console.error('Error checking item existence:', error);
            return false;
        }
    }
}