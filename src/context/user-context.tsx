
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { UserProfile } from '@/types';
import { db } from '@/lib/firebase';
import { collection, doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { users as initialUsers } from '@/lib/data';

type UserContextType = {
  currentUser: UserProfile | null;
  partnerUser: UserProfile | null;
  switchUser: (userId: string) => void;
  updateUser: (userId: string, data: Partial<UserProfile>) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const CURRENT_USER_ID_KEY = 'currentUserId';

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  
  useEffect(() => {
    const usersCollectionRef = collection(db, 'users');
    const unsubscribe = onSnapshot(usersCollectionRef, (snapshot) => {
      if (snapshot.empty) {
        // Si no hay usuarios en Firestore, usamos los datos iniciales como fallback
        // Esto es útil para el primer arranque antes de que el "seeding" ocurra.
        console.log("Firestore 'users' collection is empty. Using initial data.");
        setUsers(initialUsers);
      } else {
        const usersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserProfile));
        setUsers(usersData);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching users from Firestore:", error);
      // En caso de error, también usamos los datos iniciales para que la app no se rompa
      setUsers(initialUsers);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);


  useEffect(() => {
    if (!loading) {
        try {
            if (typeof window !== 'undefined') {
                const savedUserId = localStorage.getItem(CURRENT_USER_ID_KEY);
                if (savedUserId && users.some(u => u.id === savedUserId)) {
                    setCurrentUserId(savedUserId);
                } else {
                    const firstUserId = users[0]?.id;
                    if (firstUserId) {
                        setCurrentUserId(firstUserId);
                        localStorage.setItem(CURRENT_USER_ID_KEY, firstUserId);
                    }
                }
            }
        } catch (error) {
            console.error("Failed to access localStorage for user ID:", error);
            if (users.length > 0) {
                setCurrentUserId(users[0]?.id);
            }
        }
    }
  }, [users, loading]);

  const switchUser = (userId: string) => {
    setCurrentUserId(userId);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(CURRENT_USER_ID_KEY, userId);
      }
    } catch (error) {
        console.error("Failed to save current user ID to localStorage:", error);
    }
  };

  const updateUser = useCallback(async (userId: string, data: Partial<UserProfile>) => {
    if (!userId) return;
    const userDocRef = doc(db, 'users', userId);
    try {
      await updateDoc(userDocRef, data);
    } catch (error) {
      console.error("Error updating user in Firestore:", error);
    }
  }, []);

  const currentUser = users.find(u => u.id === currentUserId) || null;
  const partnerUser = users.find(u => u.id !== currentUserId) || null;
  
  const value = { currentUser, partnerUser, switchUser, updateUser };

  if (loading) {
    return <div className="flex h-screen w-full items-center justify-center"><p>Cargando perfiles desde Firestore...</p></div>;
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
