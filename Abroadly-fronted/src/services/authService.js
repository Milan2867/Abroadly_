import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth } from '../config/firebase';
import api from './api';

// Register User
export const registerUser = async (email, password, name, role = 'student') => {
  try {
    // 1. Create user in Firebase
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2. Get Firebase token
    const token = await user.getIdToken();

    // 3. Register in MongoDB via backend
    const response = await api.post('/auth/register', {
       firebaseUid: user.uid,
      email,
     password,
      name,
      role
    });

    return {
      success: true,
      user: response.data.user,
      firebaseUser: user
    };
  } catch (error) {
    throw error;
  }
};

// Login User
export const loginUser = async (email, password) => {
  try {
    // Sign in with Firebase
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Get token
    const token = await user.getIdToken();

    // Get user data from backend
    const response = await api.get('/auth/me');

    return {
      success: true,
      user: response.data.user,
      firebaseUser: user,
      token
    };
  } catch (error) {
    throw error;
  }
};

// Google Sign-In
export const signInWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Sync with backend
    await api.post('/auth/sync', {
      firebaseUid: user.uid,
      email: user.email,
      name: user.displayName
    });

    const response = await api.get('/auth/me');

    return {
      success: true,
      user: response.data.user,
      firebaseUser: user
    };
  } catch (error) {
    throw error;
  }
};

// Logout
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    throw error;
  }
};