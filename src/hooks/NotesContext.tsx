import NetInfo from '@react-native-community/netinfo';
import { createContext, useContext, useEffect, useState } from 'react';
import * as notesService from '../services/notesService';
import * as storageService from '../services/storageService';

interface Note {
  id: string;
  title: string;
  content: string;
  category?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NotesContextType {
  notes: Note[];
  isLoading: boolean;
  isOnline: boolean;
  refreshNotes: () => Promise<void>;
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateNote: (id: string, note: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  getFavorites: () => Note[];
}

const NotesContext = createContext<NotesContextType | null>(null);

type NotesProviderProps = {
  children: React.ReactNode;
};

export function NotesProvider({ children }: NotesProviderProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  // Monitor network connectivity
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected ?? true);
    });

    return () => unsubscribe();
  }, []);

  // Initial load of notes
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    setIsLoading(true);
    try {
      let loadedNotes: Note[] = [];
      if (isOnline) {
        const response = await notesService.getAllNotes();
        console.log('API Response in loadNotes:', response);
        
        // Check if response is an object with a data property
        if (response && typeof response === 'object') {
          if (Array.isArray(response.data)) {
            loadedNotes = response.data;
          } else if (Array.isArray(response)) {
            loadedNotes = response;
          }
        }
        
        // Ensure all required fields are present
        loadedNotes = loadedNotes.map(note => ({
          id: String(note.id || ''),
          title: String(note.title || ''),
          content: String(note.content || ''),
          category: String(note.category || ''),
          isFavorite: Boolean(note.isFavorite),
          createdAt: note.createdAt || new Date().toISOString(),
          updatedAt: note.updatedAt || new Date().toISOString()
        }));
        
        await storageService.storeNotes(loadedNotes);
      } else {
        const storedNotes = await storageService.getStoredNotes();
        loadedNotes = Array.isArray(storedNotes) ? storedNotes : [];
      }
      console.log('Final notes to be set:', loadedNotes);
      setNotes(loadedNotes);
    } catch (error) {
      console.error('Error loading notes:', error);
      // Fallback to stored notes if online load fails
      try {
        const storedNotes = await storageService.getStoredNotes();
        setNotes(Array.isArray(storedNotes) ? storedNotes : []);
      } catch (storageError) {
        console.error('Error loading stored notes:', storageError);
        setNotes([]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const refreshNotes = async () => {
    if (!isOnline) {
      return;
    }
    await loadNotes();
  };

  const addNote = async (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      // Validate input data
      if (!noteData.title?.trim() || !noteData.content?.trim()) {
        throw new Error('Title and content are required');
      }

      console.log('Creating note with data:', noteData);
      const newNote = await notesService.createNote({
        title: noteData.title.trim(),
        content: noteData.content.trim(),
        category: noteData.category?.trim() || ''
      });

      console.log('Received new note from API:', newNote);

      // Validate the response
      if (!newNote || typeof newNote !== 'object') {
        throw new Error('Invalid response from server: No note data received');
      }

      if (!newNote.id) {
        throw new Error('Invalid response from server: Note ID is missing');
      }

      // Update the notes list
      setNotes(prevNotes => {
        const updatedNotes = Array.isArray(prevNotes) 
          ? [newNote, ...prevNotes]  // Add to beginning of the list
          : [newNote];
        console.log('Updated notes list:', updatedNotes);
        storageService.storeNotes(updatedNotes).catch(console.error);
        return updatedNotes;
      });
      
      return newNote;
    } catch (error) {
      console.error('Error adding note:', error);
      throw error;
    }
  };

  const updateNote = async (id: string, noteData: Partial<Note>) => {
    try {
      const updatedNote = await notesService.updateNote(id, noteData);
      if (updatedNote) {
        setNotes(prevNotes => {
          if (!Array.isArray(prevNotes)) return [updatedNote];
          const updatedNotes = prevNotes.map(note => note.id === id ? updatedNote : note);
          storageService.storeNotes(updatedNotes).catch(console.error);
          return updatedNotes;
        });
        return updatedNote;
      }
      return null;
    } catch (error) {
      console.error('Error updating note:', error);
      throw error;
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await notesService.deleteNote(id);
      setNotes(prevNotes => {
        if (!Array.isArray(prevNotes)) return [];
        const updatedNotes = prevNotes.filter(note => note.id !== id);
        storageService.storeNotes(updatedNotes).catch(console.error);
        return updatedNotes;
      });
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  };

  const toggleFavorite = async (id: string) => {
    try {
      if (!Array.isArray(notes)) return null;
      const note = notes.find(n => n.id === id);
      if (!note) return null;

      // Toggle favorite using storageService
      const updatedNote = await storageService.toggleNoteFavorite(note);
      
      // Update local state
      setNotes(prevNotes => {
        if (!Array.isArray(prevNotes)) return [updatedNote];
        return prevNotes.map(n => n.id === id ? updatedNote : n);
      });

      return updatedNote;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  };

  const getFavorites = () => {
    if (!Array.isArray(notes)) return [];
    return notes.filter(note => note.isFavorite);
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        isLoading,
        isOnline,
        refreshNotes,
        addNote,
        updateNote,
        deleteNote,
        toggleFavorite,
        getFavorites,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}