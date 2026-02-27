import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, FacebookAuthProvider } from "firebase/auth";

// your firebase app config
const firebaseConfig = {
    apiKey: "AIzaSyAO1yf1y_MpEppsBmI7JSB58osLYCbqa_k",
    authDomain: "dkraj-b51e5.firebaseapp.com",
    projectId: "dkraj-b51e5",
    storageBucket: "dkraj-b51e5.firebasestorage.app",
    messagingSenderId: "47100267194",
    appId: "1:47100267194:web:f93b443ce9f2b19822d083",
    measurementId: "G-X2NENW0YV6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Set up Google and Facebook providers
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: "select_account", // Always prompt account selection
});

const facebookProvider = new FacebookAuthProvider();

// Function to handle Google Sign-In
export const signInSignUpWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);

        const token = await result.user.getIdToken();
        return token;
    } catch (error) {
        console.error("Google Sign-In Error:", error.message);
        return null;
    }
};


export const signInSignUpWithFacebook = async () => {
    try {

        const result = await signInWithPopup(auth, facebookProvider);

        const token = await result.user.getIdToken();

        return token;


    } catch (error) {
        // Handle errors, such as user cancellation or authentication failure
        console.error("Facebok Sign In Error:", error.message);
        return null;
    }
}


