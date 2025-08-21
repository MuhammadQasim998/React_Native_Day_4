import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Checkbox } from 'react-native-paper';
import { register } from '../../services/authentication';

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return {
    isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
    errors: {
      length: password.length < minLength,
      upperCase: !hasUpperCase,
      lowerCase: !hasLowerCase,
      number: !hasNumber,
      specialChar: !hasSpecialChar,
    },
  };
};

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [nameError, setNameError] = useState('');
  
  const emailRef = React.useRef(null);
  const passwordRef = React.useRef(null);
  const confirmPasswordRef = React.useRef(null);
  
  const [validationErrors, setValidationErrors] = useState({
    name: false,
    email: false,
    password: {
      length: false,
      upperCase: false,
      lowerCase: false,
      number: false,
      specialChar: false,
    },
    confirmPassword: false,
  });
  const navigation = useNavigation();

  const handleNameChange = (text) => {
    setName(text);
    if (text.length === 0) {
      setNameError('Name is required');
    } else if (text.length < 2) {
      setNameError('Name must be at least 2 characters');
    } else {
      setNameError('');
    }
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    setValidationErrors(prev => ({
      ...prev,
      email: text.length > 0 && !validateEmail(text),
    }));
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    const validation = validatePassword(text);
    setValidationErrors(prev => ({
      ...prev,
      password: validation.errors,
    }));
  };

  const handleConfirmPasswordChange = (text) => {
    setConfirmPassword(text);
    setValidationErrors(prev => ({
      ...prev,
      confirmPassword: text.length > 0 && text !== password,
    }));
  };

  const isFormValid = () => {
    return (
      name.length > 0 &&
      validateEmail(email) &&
      validatePassword(password).isValid &&
      password === confirmPassword &&
      acceptedTerms
    );
  };

  const validateForm = () => {
    let isValid = true;

    // Name validation
    if (!name) {
      setValidationErrors(prev => ({
        ...prev,
        name: true,
      }));
      isValid = false;
    }

    // Email validation
    if (!email) {
      setValidationErrors(prev => ({
        ...prev,
        email: true,
      }));
      isValid = false;
    } else if (!validateEmail(email)) {
      setValidationErrors(prev => ({
        ...prev,
        email: true,
      }));
      isValid = false;
    }

    // Password validation
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      setValidationErrors(prev => ({
        ...prev,
        password: passwordValidation.errors,
      }));
      isValid = false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      setValidationErrors(prev => ({
        ...prev,
        confirmPassword: true,
      }));
      isValid = false;
    }

    // Terms validation
    if (!acceptedTerms) {
      Alert.alert('Error', 'Please accept the terms of service to continue');
      isValid = false;
    }

    return isValid;
  };

  const handleSignup = async () => {
    try {
      if (!validateForm()) {
        return;
      }

      setIsLoading(true);
      const response = await register(name, email, password);
      await AsyncStorage.setItem('authToken', response.token);
      await AsyncStorage.setItem('userEmail', email);
    } catch (error) {
      if (error.message.includes('email')) {
        Alert.alert('Error', 'This email is already registered. Please use a different email or try logging in.');
      } else if (error.message.includes('password')) {
        Alert.alert('Error', 'Invalid password format. Please check the password requirements.');
      } else {
        Alert.alert('Error', 'An error occurred. Please check your internet connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.form}>
            <Text style={styles.title}>Create Account</Text>
            <TextInput
              style={[styles.input, name.length === 0 && styles.inputError]}
              placeholder="Full Name"
              value={name}
              onChangeText={handleNameChange}
              autoCapitalize="words"
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              blurOnSubmit={false}
              textContentType="name"
              autoComplete="name"
            />
            {nameError ? (
              <Text style={styles.errorText}>{nameError}</Text>
            ) : null}
            <TextInput
              ref={emailRef}
              style={[styles.input, validationErrors.email && styles.inputError]}
              placeholder="Email"
              value={email}
              onChangeText={handleEmailChange}
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              blurOnSubmit={false}
              textContentType="emailAddress"
              autoComplete="email"
            />
            {validationErrors.email && (
              <Text style={styles.errorText}>Please enter a valid email address</Text>
            )}
            <TextInput
              ref={passwordRef}
              style={[styles.input, Object.values(validationErrors.password).some(Boolean) && styles.inputError]}
              placeholder="Password"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry
              returnKeyType="next"
              onSubmitEditing={() => confirmPasswordRef.current?.focus()}
              blurOnSubmit={false}
              textContentType="newPassword"
              autoComplete="password-new"
            />
            {password.length > 0 && (
              <View style={styles.passwordRequirements}>
                <Text style={styles.requirementTitle}>Password must contain:</Text>
                <Text style={[styles.requirement, !validationErrors.password.length && styles.requirementMet]}>
                  • At least 8 characters
                </Text>
                <Text style={[styles.requirement, !validationErrors.password.upperCase && styles.requirementMet]}>
                  • At least one uppercase letter
                </Text>
                <Text style={[styles.requirement, !validationErrors.password.lowerCase && styles.requirementMet]}>
                  • At least one lowercase letter
                </Text>
                <Text style={[styles.requirement, !validationErrors.password.number && styles.requirementMet]}>
                  • At least one number
                </Text>
                <Text style={[styles.requirement, !validationErrors.password.specialChar && styles.requirementMet]}>
                  • At least one special character
                </Text>
              </View>
            )}
            <TextInput
              ref={confirmPasswordRef}
              style={[styles.input, validationErrors.confirmPassword && styles.inputError]}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={handleConfirmPasswordChange}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleSignup}
              textContentType="newPassword"
              autoComplete="password-new"
            />
            {validationErrors.confirmPassword && (
              <Text style={styles.errorText}>Passwords do not match</Text>
            )}
            <View style={styles.termsContainer}>
              <Checkbox
                status={acceptedTerms ? 'checked' : 'unchecked'}
                onPress={() => setAcceptedTerms(!acceptedTerms)}
              />
              <Text style={styles.termsText}>
                I accept the Terms of Service and Privacy Policy
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.button, isLoading && styles.buttonDisabled]} 
              onPress={handleSignup}
              disabled={isLoading || !isFormValid()}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>
            <View style={styles.linkContainer}>
              <Text>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.link}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonDisabled: {
    opacity: 0.7,
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: -10,
    marginBottom: 10,
    marginLeft: 5,
  },
  passwordRequirements: {
    marginTop: -10,
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  requirementTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  requirement: {
    fontSize: 12,
    color: '#FF3B30',
    marginBottom: 2,
  },
  requirementMet: {
    color: '#34C759',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  form: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  termsText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  button: {
    backgroundColor: '#007AFF',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  link: {
    color: '#007AFF',
  },
});
