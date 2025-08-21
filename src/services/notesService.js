import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://react-native-lessons-api-production.up.railway.app/api';

const getAuthToken = async () => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    return token;
  } catch (error) {
    console.error('Error getting auth token:', error);
    throw error;
  }
};

const fetchWithAuth = async (endpoint, options = {}) => {
  const token = await getAuthToken();
  console.log(`Making API request to ${endpoint}`, { 
    ...options,
    body: options.body ? JSON.parse(options.body) : undefined 
  });
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json();
  console.log(`API response from ${endpoint}:`, {
    status: response.status,
    ok: response.ok,
    data
  });

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }
  if (endpoint === '/notes' && options.method === 'POST' && data.data) {
    return data.data;
  }

  return data;
};


export const getAllNotes = async () => {
  return fetchWithAuth('/notes', { method: 'GET' });
};

export const createNote = async (noteData) => {
  console.log('Creating note with data:', noteData);
  
  const response = await fetchWithAuth('/notes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: noteData.title || '',
      content: noteData.content || '',
      category: noteData.category || ''
    }),
  });

  console.log('Raw API response:', response);


  const noteResponse = response.data || response;

  if (!noteResponse) {
    throw new Error('Invalid response format from server');
  }


  const formattedNote = {
    id: String(noteResponse.id || ''),
    title: String(noteResponse.title || noteData.title || ''),
    content: String(noteResponse.content || noteData.content || ''),
    category: String(noteResponse.category || noteData.category || ''),
    isFavorite: Boolean(noteResponse.isFavorite || false),
    createdAt: noteResponse.createdAt || new Date().toISOString(),
    updatedAt: noteResponse.updatedAt || new Date().toISOString()
  };

  console.log('Formatted note:', formattedNote);
  return formattedNote;
};

export const updateNote = async (id, noteData) => {
  console.log('Updating note:', { id, noteData });

  const updateData = {
    title: noteData.title?.trim(),
    content: noteData.content?.trim(),
    category: noteData.category?.trim()
  };


  Object.keys(updateData).forEach(key => 
    updateData[key] === undefined && delete updateData[key]
  );

  const response = await fetchWithAuth(`/notes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updateData),
  });

  console.log('Update response:', response);


  const noteResponse = response.data || response;

  if (!noteResponse) {
    throw new Error('Invalid response format from server');
  }

  const formattedNote = {
    id: String(noteResponse.id || id),
    title: String(noteResponse.title || updateData.title || ''),
    content: String(noteResponse.content || updateData.content || ''),
    category: String(noteResponse.category || updateData.category || ''),
    isFavorite: Boolean(noteResponse.isFavorite || false),
    createdAt: noteResponse.createdAt || new Date().toISOString(),
    updatedAt: noteResponse.updatedAt || new Date().toISOString()
  };

  console.log('Formatted updated note:', formattedNote);
  return formattedNote;
};

export const deleteNote = async (id) => {
  return fetchWithAuth(`/notes/${id}`, {
    method: 'DELETE',
  });
};



