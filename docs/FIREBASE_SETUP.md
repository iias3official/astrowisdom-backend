# Firebase Setup Guide

This guide explains how to set up Firebase for the AstroWisdom project.

## 🎯 What We Need Firebase For

1. **Authentication** - Phone & Email authentication
2. **Firestore** - Real-time database for prototyping
3. **Cloud Messaging (FCM)** - Push notifications
4. **Storage** - File uploads (profile photos, documents)

## 📝 Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `astrowisdom` or `astrowisdom-dev` for development
4. (Optional) Enable Google Analytics if needed
5. Click "Create project" and wait for setup to complete

## 🔐 Step 2: Enable Authentication

### Phone Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Click on "Phone" provider
3. Click "Enable"
4. Add authorized domains (for web):
   - `localhost`
   - Your production domain
5. Save changes

**For Testing:**
- Add test phone numbers in "Phone numbers for testing"
- Example: `+91 9999999999` with code `123456`

### Email/Password Authentication

1. In the same "Sign-in method" tab
2. Click on "Email/Password"
3. Enable both toggles:
   - Email/Password
   - Email link (passwordless sign-in) - optional
4. Save changes

## 📱 Step 3: Register Your App

### For React Native (Mobile App)

1. In Firebase Console, click the gear icon ⚙️ next to "Project Overview"
2. Select "Project settings"
3. Scroll to "Your apps" section
4. Click on the iOS/Android icon to add an app

#### Android Setup

1. Click Android icon
2. **Android package name**: `com.astrowisdom.app` (match app.json)
3. **App nickname**: AstroWisdom Android (optional)
4. **Debug signing certificate SHA-1**: Get from running:
   ```bash
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```
5. Click "Register app"
6. Download `google-services.json`
7. Place it in `android/app/` directory (for future use)

#### iOS Setup

1. Click iOS icon
2. **iOS bundle ID**: `com.astrowisdom.app` (match app.json)
3. **App nickname**: AstroWisdom iOS (optional)
4. Click "Register app"
5. Download `GoogleService-Info.plist`
6. Place it in `ios/` directory (for future use)

### For Web (Development/Testing)

1. Click the web icon `</>`
2. **App nickname**: AstroWisdom Web
3. Click "Register app"
4. Copy the Firebase configuration object

## 🔑 Step 4: Get Firebase Configuration

After registering your app, you'll see a configuration object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "astrowisdom-xxxxx.firebaseapp.com",
  projectId: "astrowisdom-xxxxx",
  storageBucket: "astrowisdom-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx",
  measurementId: "G-XXXXXXXXXX"
};
```

### Add to Frontend (.env)

Update `/astrowisdom/.env`:

```bash
FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
FIREBASE_AUTH_DOMAIN=astrowisdom-xxxxx.firebaseapp.com
FIREBASE_PROJECT_ID=astrowisdom-xxxxx
FIREBASE_STORAGE_BUCKET=astrowisdom-xxxxx.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:xxxxxxxxxxxxx
FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

## 🔧 Step 5: Set Up Firebase Admin SDK (Backend)

### Generate Service Account Key

1. In Firebase Console, go to **Project settings** > **Service accounts**
2. Click "Generate new private key"
3. Click "Generate key" in the confirmation dialog
4. Save the downloaded JSON file as `serviceAccountKey.json`
5. **⚠️ IMPORTANT**: Never commit this file to Git!

### Add to Backend

1. Place `serviceAccountKey.json` in `/astrowisdom-backend/` directory
2. Update `/astrowisdom-backend/.env`:

```bash
FIREBASE_PROJECT_ID=astrowisdom-xxxxx
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nXXXXX\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@astrowisdom-xxxxx.iam.gserviceaccount.com
```

Or simply reference the file path:
```bash
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
```

## 📲 Step 6: Enable Cloud Messaging (FCM)

### Backend Setup

1. In Firebase Console, go to **Project settings** > **Cloud Messaging**
2. Find **Server key** (under Cloud Messaging API - Legacy)
3. Copy the server key
4. Add to backend `.env`:
   ```bash
   FCM_SERVER_KEY=your_server_key_here
   ```

### Frontend Setup

1. FCM is automatically configured with Firebase SDK
2. Request notification permissions in app:
   ```javascript
   import messaging from '@react-native-firebase/messaging';

   const requestPermission = async () => {
     const authStatus = await messaging().requestPermission();
     const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
                     authStatus === messaging.AuthorizationStatus.PROVISIONAL;

     if (enabled) {
       const token = await messaging().getToken();
       console.log('FCM Token:', token);
       // Send token to backend
     }
   };
   ```

## 📦 Step 7: Set Up Firestore (Optional for Prototyping)

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Select **Start in test mode** for development
4. Choose database location (closest to your users)
5. Click "Enable"

### Set Up Security Rules

For development (not production!):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

For production, use stricter rules based on user roles.

## 🧪 Step 8: Test Firebase Authentication

### Test Phone Auth

```javascript
import auth from '@react-native-firebase/auth';

// Send OTP
const confirmation = await auth().signInWithPhoneNumber('+919876543210');

// Verify OTP
await confirmation.confirm('123456');

console.log('User signed in!');
```

### Test Email Auth

```javascript
import auth from '@react-native-firebase/auth';

// Create user
await auth().createUserWithEmailAndPassword(
  'user@example.com',
  'SecurePassword123'
);

// Sign in
await auth().signInWithEmailAndPassword(
  'user@example.com',
  'SecurePassword123'
);
```

## 📊 Step 9: Firebase Usage Limits

Free Spark Plan:
- Phone Auth: 10,000 verifications/month
- Email Auth: Unlimited
- Firestore: 1 GB storage, 50K reads/day, 20K writes/day
- FCM: Unlimited notifications

For production, upgrade to Blaze (pay-as-you-go) plan.

## 🔒 Security Best Practices

1. **Never commit** `serviceAccountKey.json` or service account keys
2. **Use environment variables** for all sensitive data
3. **Enable App Check** for production to prevent API abuse
4. **Set up proper Firestore security rules** before going live
5. **Rotate service account keys** periodically
6. **Restrict API keys** to specific domains/apps in Firebase Console

## 🐛 Troubleshooting

### Phone Auth Not Working

1. Check if phone number is in E.164 format: `+[country_code][number]`
2. Verify domain is authorized in Firebase Console
3. For testing, use test phone numbers configured in Firebase

### "Project not found" Error

1. Verify `FIREBASE_PROJECT_ID` matches your Firebase project
2. Check service account has correct permissions
3. Ensure service account key file is not corrupted

### FCM Token Not Generating

1. Check app is properly registered in Firebase Console
2. Verify Google Play Services is installed (Android)
3. Request notification permissions first
4. Check `google-services.json` / `GoogleService-Info.plist` is correctly placed

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Firebase](https://rnfirebase.io/)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Cloud Messaging Setup](https://firebase.google.com/docs/cloud-messaging)

## 🔄 Next Steps

1. Install Firebase packages in frontend:
   ```bash
   npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/messaging
   ```

2. Initialize Firebase in app
3. Implement authentication flow
4. Set up push notification handling
5. Test on real devices

---

**Last Updated:** October 28, 2025
**Tested With:** Firebase SDK v18.x, React Native Firebase v18.x
