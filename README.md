# Multi-Screen Notes App

A React Native notes application demonstrating advanced navigation patterns and authentication flow using Expo Router.

## Features

- Authentication Flow (Login/Signup)
- Note Management (Create, Read, Update, Delete)
- Favorite Notes
- Note Categories
- Dark/Light Theme Support
- Custom UI Components


## Tech Stack

- [Expo](https://expo.dev/) - React Native development platform
- [Expo Router](https://docs.expo.dev/routing/introduction/) - File-based routing
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) - Local data persistence
- [React Native Paper](https://callstack.github.io/react-native-paper/) - Material Design components

## Project Structure

```
src/
 components/         # Reusable UI components
    ui/            # Basic UI elements
    contexts/          # React Context providers
    hooks/            # Custom React hooks
    navigation/       # Navigation configuration
    screens/          # Screen components
     auth/        # Authentication screens
    notes/       # Note management screens
   settings/    # Settings & profile screens
  constants/        # App constants and theme
   utils/           # Utility functions
```

## Navigation Flow

### Authentication Flow
```
(auth)/
  _layout.tsx      # Auth layout configuration
  login.tsx       # Login screen
   signup.tsx      # Signup screen
```

### Main App Flow
```
(app)/
  _layout.tsx      # Main app layout with drawer
  (tabs)/         # Bottom tab navigation
    index.tsx   # All notes screen
    favorites.tsx
    categories.tsx
    settings.tsx
    note/           # Note management
    [id].tsx    # Note detail/edit screen
   profile.tsx     # User profile
   statistics.tsx  # App statistics
   about.tsx       # About screen
```

## Setup Instructions

1. Prerequisites
   ```bash
   # Install Node.js (v16 or later)
   # Install Expo CLI
   npm install -g expo-cli
   ```

2. Installation
   ```bash
   # Clone the repository
   git clone https://github.com/yourusername/MultiScreenNoteApp.git
   cd MultiScreenNoteApp

   # Install dependencies
   npm install
   ```

3. Running the App
   ```bash
   # Start the development server
   npm start

   # Run on iOS
   npm run ios

   # Run on Android
   npm run android
   ```

## Navigation Patterns

### Stack Navigation
- Used for screen-to-screen navigation
- Handles back navigation
- Manages screen transitions

### Bottom Tab Navigation
- All Notes (Home)
- Favorites
- Categories
- Settings

### Drawer Navigation
- User Profile
- App Statistics
- Theme Toggle
- About/Help

## Authentication Flow

1. Initial Load
   - App checks for existing auth token
   - Redirects to appropriate screen based on auth status

2. Login/Signup
   - User enters credentials
   - Token stored in AsyncStorage
   - Redirected to main app

## State Management

1. Authentication State
   - Managed by AuthContext
   - Handles login, signup, logout
   - Persists auth token

2. Notes State
   - Managed by NotesContext
   - CRUD operations for notes
   - Favorites and categories management

3. Theme State
   - System theme detection
   - Custom theme components
   - Persistent theme preference

## Custom Components

1. ThemedComponents
   - ThemedText
   - ThemedView
   - Support for light/dark modes

2. UI Components
   - LoadingOverlay
   - ErrorBoundary
   - Custom navigation components

