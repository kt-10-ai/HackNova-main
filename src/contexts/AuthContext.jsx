
import React, { createContext, useContext, useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    console.log("AuthProvider: Initializing...", { loading, currentUser });

    async function signup(email, password, role, name, disability) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Store user data in Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            email: user.email,
            role: role,
            name: name,
            disability: disability || "None", // Store disability
            createdAt: new Date().toISOString()
        });

        // Update local state immediately with role (optional, as onAuthStateChanged handles it, but this is faster for redirect)
        setCurrentUser({ ...user, role, name, disability: disability || "None" });
    }

    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    function logout() {
        return signOut(auth);
    }

    function resetPassword(email) {
        return sendPasswordResetEmail(auth, email);
    }

    async function signInWithGoogle() {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        // Check if user exists in Firestore
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            // New Google user, create Firestore document
            const defaultRole = "STUDENT";
            const defaultDisability = "None";

            await setDoc(docRef, {
                uid: user.uid,
                email: user.email,
                role: defaultRole,
                name: user.displayName || "Google User",
                disability: defaultDisability,
                createdAt: new Date().toISOString()
            });
            setCurrentUser({ ...user, role: defaultRole, name: user.displayName || "Google User", disability: defaultDisability });
        } else {
            // Existing Google user, we update state in the onAuthStateChanged anyway, but we can do it here too for instant UI response
            setCurrentUser({ ...user, ...docSnap.data() });
        }
        return result;
    }

    useEffect(() => {
        console.log("AuthProvider: Effect running, setting up listener");
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            console.log("AuthProvider: Auth state changed", { user: user ? user.uid : 'null' });
            try {
                if (user) {
                    // Fetch user role from Firestore
                    const docRef = doc(db, "users", user.uid);
                    let docSnap;
                    try {
                        docSnap = await getDoc(docRef);
                    } catch (err) {
                        console.error("Error fetching user doc:", err);
                        // If fetching doc fails, we still want to log them in, maybe with limited access or just the basic user object
                        docSnap = { exists: () => false };
                    }

                    if (docSnap.exists()) {
                        const userData = { ...user, ...docSnap.data() };
                        setCurrentUser(userData);

                        // Activate any pending invites for this user (async, don't block UI)
                        if (userData.role === 'STUDENT') {
                            import("../services/enrollmentService").then(({ EnrollmentService }) => {
                                EnrollmentService.activatePendingInvites(userData);
                            }).catch(console.error);
                        }
                    } else {
                        // Fallback
                        setCurrentUser(user);
                    }
                } else {
                    setCurrentUser(null);
                }
            } catch (error) {
                console.error("Auth state change error:", error);
                setCurrentUser(null); // Fallback to logged out if something critical fails
            } finally {
                console.log("AuthProvider: Setting loading to FALSE");
                setLoading(false);
            }
        });

        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        signup,
        login,
        logout,
        resetPassword,
        signInWithGoogle
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
