import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, db, googleProvider, signInWithPopup, signOut, doc, setDoc, onSnapshot } from '../lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface User {
  uid: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Sync with Firestore
        const userRef = doc(db, 'users', firebaseUser.uid);
        
        // Listen to live user profile changes (for roles/verification)
        const unsubProfile = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setUser({
              uid: firebaseUser.uid,
              name: docSnap.data().name,
              email: docSnap.data().email,
              role: docSnap.data().role,
              verified: docSnap.data().verified
            });
          } else {
            // New user registration
            const newUser: User = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'Voter',
              email: firebaseUser.email || '',
              role: 'user', // Default role
              verified: firebaseUser.emailVerified
            };
            setDoc(userRef, {
              name: newUser.name,
              email: newUser.email,
              role: newUser.role,
              verified: newUser.verified,
              createdAt: new Date().toISOString()
            });
            setUser(newUser);
          }
          setLoading(false);
        });

        return () => unsubProfile();
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
