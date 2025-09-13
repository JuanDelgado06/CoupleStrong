
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { UserProfile } from '@/types';
import { users as initialUsers } from '@/lib/data';

type UserContextType = {
  currentUser: UserProfile | null;
  partnerUser: UserProfile | null;
  switchUser: (userId: string) => void;
  updateUser: (userId: string, data: Partial<UserProfile>) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const CURRENT_USER_ID_KEY = 'currentUserId';
const USERS_DATA_KEY = 'usersData';

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserProfile[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const savedUsers = localStorage.getItem(USERS_DATA_KEY);
        if (savedUsers) {
          return JSON.parse(savedUsers);
        }
      }
    } catch (error) {
      console.error("Failed to load users from localStorage:", error);
    }
    return initialUsers;
  });
  
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    try {
        if (typeof window !== 'undefined') {
            localStorage.setItem(USERS_DATA_KEY, JSON.stringify(users));
        }
    } catch (error) {
        console.error("Failed to save users to localStorage:", error);
    }
  }, [users]);


  useEffect(() => {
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
  }, [users]);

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

  const updateUser = useCallback((userId: string, data: Partial<UserProfile>) => {
    setUsers(currentUsers =>
      currentUsers.map(user =>
        user.id === userId ? { ...user, ...data } : user
      )
    );
  }, []);

  const currentUser = users.find(u => u.id === currentUserId) || null;
  const partnerUser = users.find(u => u.id !== currentUserId) || null;
  
  const value = { currentUser, partnerUser, switchUser, updateUser };

  if (!currentUser) {
    return <div className="flex h-screen w-full items-center justify-center"><p>Cargando perfiles...</p></div>;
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
