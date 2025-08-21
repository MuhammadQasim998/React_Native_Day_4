import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { ThemedText } from '../../../src/components/ThemedText';
import { ThemedView } from '../../../src/components/ThemedView';
import { useNotes } from '../../../src/hooks/NotesContext';

const CATEGORIES = [
  'Personal',
  'Work',
  'Shopping',
  'Ideas',
  'Tasks',
  'Other'
];


export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  
  // Initialize with empty values
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(false);
  const isNewNote = id === 'new';

  // Hide the default header
  React.useEffect(() => {
    router.setParams({
      headerShown: false
    });
  }, []);

  useEffect(() => {
    // Reset all fields when opening the screen
    setTitle('');
    setContent('');
    setCategory('');
    setIsFavorite(false);

    // Only populate fields if editing an existing note
    if (!isNewNote) {
      const note = notes.find((n) => n.id === id);
      if (note) {
        setTitle(note.title || '');
        setContent(note.content || '');
        setCategory(note.category || '');
        setIsFavorite(note.isFavorite || false);
      }
    }
  }, [id, notes, isNewNote]);

  const validateNote = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return false;
    }
    if (!content.trim()) {
      Alert.alert('Error', 'Please enter some content');
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateNote()) return;

    try {
      setIsLoading(true);
      const noteData = {
        title: title.trim(),
        content: content.trim(),
        category: category.trim(),
        isFavorite,
      };

      if (isNewNote) {
        await addNote(noteData);
      } else {
        await updateNote(id as string, noteData);
      }
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save note');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (isNewNote) {
      router.back();
      return;
    }

    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteNote(id as string);
              router.back();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete note');
            }
          },
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <Ionicons name="arrow-back" size={24} color="#007AFF" />
            </TouchableOpacity>
            <ThemedText style={styles.headerTitle}>
              {isNewNote ? 'Create Note' : 'Edit Note'}
            </ThemedText>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => setIsFavorite(!isFavorite)}
              style={styles.headerButton}
            >
              <Ionicons
                name={isFavorite ? 'star' : 'star-outline'}
                size={24}
                color={isFavorite ? '#FFD700' : '#999'}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDelete} style={styles.headerButton}>
              <Ionicons
                name="trash-outline"
                size={24}
                color={isNewNote ? '#999' : '#FF3B30'}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              style={styles.headerButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#007AFF" />
              ) : (
                <ThemedText style={styles.saveButton}>Save</ThemedText>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.titleInput}
            placeholder="Note Title"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />
          <TextInput
            style={styles.contentInput}
            placeholder="Start writing..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
          <View style={styles.categoryPicker}>
            <Picker
              selectedValue={category}
              onValueChange={(itemValue) => setCategory(itemValue)}
              style={styles.picker}
              itemStyle={styles.pickerItem}
              dropdownIconColor="#999"
              mode="dropdown"
            >
              <Picker.Item label="Select Category" value="" color="#999" />
              {CATEGORIES.map((cat) => (
                <Picker.Item 
                  key={cat} 
                  label={cat} 
                  value={cat}
                  color="#000"
                />
              ))}
            </Picker>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 8,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: 8,
  },
  saveButton: {
    color: '#007AFF',
    fontSize: 17,
    fontWeight: '600',
  },
  form: {
    flex: 1,
    padding: 16,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
  },
  categoryPicker: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  picker: {
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        height: 150,
      },
      android: {
        height: 50,
      },
    }),
  },
  pickerItem: {
    fontSize: 16,
    ...Platform.select({
      ios: {
        padding: 12,
      },
    }),
  },
  contentInput: {
    height: 200,
    fontSize: 16,
    lineHeight: 24,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
    textAlignVertical: 'top',
  },
});