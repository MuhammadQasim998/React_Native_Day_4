const API_BASE_URL = 'https://react-native-lessons-api-production.up.railway.app/api/auth';

export const login = async (email, password) => {
  try {
    console.log('Attempting login with:', { email });
          const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);

      const response = await fetch('https://react-native-lessons-api-production.up.railway.app/api/auth/login', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

    const data = await response.json();
    console.log('Login response:', data);

    if (!response.ok) {
      throw new Error(data.message || 'Failed to login');
    }

    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const register = async (name, email, password) => {
    try {
      // Input validation
      if (!name || name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters long');
      }

      if (!email || !email.includes('@') || !email.includes('.')) {
        throw new Error('Please enter a valid email address');
      }

      if (!password || password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      console.log('Attempting registration with:', { name, email });
      const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);
      formData.append('name', name);

      const response = await fetch('https://react-native-lessons-api-production.up.railway.app/api/auth/register', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

      const data = await response.json();
      console.log('Registration response:', data);

      if (!response.ok) {
        // Handle specific API error messages
        if (data.message?.toLowerCase().includes('email')) {
          throw new Error('This email is already registered. Please use a different email or login.');
        }
        if (data.message?.toLowerCase().includes('password')) {
          throw new Error('Invalid password format. Password must be at least 6 characters long.');
        }
        if (data.message?.toLowerCase().includes('name')) {
          throw new Error('Invalid name format. Please enter your full name.');
        }
        throw new Error(data.message || 'Failed to register. Please try again.');
      }

      return data;
    } catch (error) {
      console.error('Registration error:', error);
      // If it's our custom error, throw it as is
      if (error.message.includes('must be') || 
          error.message.includes('Please enter') ||
          error.message.includes('already registered') ||
          error.message.includes('Invalid')) {
        throw error;
      }
      // For network or unexpected errors
      throw new Error('Network error. Please check your internet connection and try again.');
    }
};
