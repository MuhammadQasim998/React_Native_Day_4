import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_STORAGE_KEY = '@notes';
const LAST_SYNC_KEY = '@lastSync';

export const storeNotes = async (notes) => {
  try {
    await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    await AsyncStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
  } catch (error) {
    console.error('Error storing notes:', error);
    throw error;
  }
};

export const getStoredNotes = async () => {
  try {
    const notesString = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
    return notesString ? JSON.parse(notesString) : [];
  } catch (error) {
    console.error('Error getting stored notes:', error);
    throw error;
  }
};

export const getLastSyncTime = async () => {
  try {
    return await AsyncStorage.getItem(LAST_SYNC_KEY);
  } catch (error) {
    console.error('Error getting last sync time:', error);
    throw error;
  }
};

export const clearStoredNotes = async () => {
  try {
    await AsyncStorage.removeItem(NOTES_STORAGE_KEY);
    await AsyncStorage.removeItem(LAST_SYNC_KEY);
  } catch (error) {
    console.error('Error clearing stored notes:', error);
    throw error;
  }
};

export const toggleNoteFavorite = async (note) => {
  try {
    const storedNotes = await getStoredNotes();
    
    const updatedNotes = storedNotes.map(n => 
      n.id === note.id ? { ...n, isFavorite: !n.isFavorite } : n
    );
    
    await storeNotes(updatedNotes);
    
    return updatedNotes.find(n => n.id === note.id);
  } catch (error) {
    console.error('Error toggling favorite in storage:', error);
    throw error;
  }
};
