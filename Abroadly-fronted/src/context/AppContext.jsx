import { createContext, useState, useEffect } from "react";
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { getUserProfile } from '../services/userService';
import { university } from "../assets/assets_frontend/assets";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    // Existing state
    const currencySymbol = '$';
    
    // New authentication state
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // Listen for Firebase authentication changes
   useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {

        if (firebaseUser) {

            try {

                const idToken = await firebaseUser.getIdToken();
                console.log("FIREBASE TOKEN:", idToken);
                setToken(idToken);

                const profileData = await getUserProfile();

                if (profileData && profileData.user) {
                    setUser(profileData.user);
                } else {
                    setUser(null);
                }

                console.log("✅ User logged in:", profileData?.user?.name);

            } catch (error) {

                console.error("❌ Error fetching user profile:", error);

                // Important fix
                setUser(null);
                setToken(null);

            }

        } else {

            setUser(null);
            setToken(null);
            console.log("👋 User logged out");

        }

        setLoading(false);

    });

    return () => unsubscribe();

}, []);

    // Context value with all data
    const value = {
        // Existing data
        university,
        currencySymbol,
        
        // New authentication data
        user,
        setUser,
        token,
        loading,
        
        // Helper functions
        isAuthenticated: !!user,
        isStudent: user?.role === 'student',
        isAdmin: user?.role === 'admin',
        isUniversity: user?.role === 'university'
    };

    // Show loading screen while checking auth status
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default AppContextProvider;