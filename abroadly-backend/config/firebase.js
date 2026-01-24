const admin = require('firebase-admin');

/**
 * Firebase Admin SDK Configuration
 * Used for user authentication and verification
 */

// Service account credentials from environment variables
const serviceAccount = {
  type: "service_account",
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
};

// Debug: Check if credentials are loaded (ONLY FOR DEVELOPMENT)
if (process.env.NODE_ENV === 'development') {
  console.log('🔍 Firebase Config Check:');
  console.log('Project ID:', process.env.FIREBASE_PROJECT_ID ? '✅ Loaded' : '❌ Missing');
  console.log('Private Key:', process.env.FIREBASE_PRIVATE_KEY ? '✅ Loaded' : '❌ Missing');
  console.log('Client Email:', process.env.FIREBASE_CLIENT_EMAIL ? '✅ Loaded' : '❌ Missing');
}

// Initialize Firebase Admin
try {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  console.log('🔥 Firebase Admin initialized successfully');
} catch (error) {
  console.error('❌ Firebase initialization error:', error.message);
}

module.exports = admin;