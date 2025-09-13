
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { users as initialUsers } from '@/lib/data';
import type { UserProfile } from '@/types';

type UserContextType = {
  currentUser: UserProfile | null;
  partnerUser: UserProfile | null;
  switchUser: (userId: string) => void;
  updateUser: (userId: string, data: Partial<Pick<UserProfile, 'name' | 'avatarUrl'>>) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const CURRENT_USER_ID_KEY = 'currentUserId';
const USERS_DATA_KEY = 'usersData';

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserProfile[]>(() => {
     try {
      if (typeof window !== 'undefined') {
        const savedUsersData = localStorage.getItem(USERS_DATA_KEY);
        if (savedUsersData) {
          const savedUsers = JSON.parse(savedUsersData);
          // Merge saved data with initial data to ensure all fields are present
          return initialUsers.map(initialUser => {
            const savedUser = savedUsers.find((u: UserProfile) => u.id === initialUser.id);
            return { ...initialUser, ...savedUser };
          });
        }
      }
    } catch (error) {
      console.error("Failed to load user data from localStorage:", error);
    }
    return initialUsers;
  });

  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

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

  const updateUser = useCallback((userId: string, data: Partial<Pick<UserProfile, 'name' | 'avatarUrl'>>) => {
    setUsers(prevUsers => {
      const newUsers = prevUsers.map(u => 
        u.id === userId ? { ...u, ...data } : u
      );
      try {
        if (typeof window !== 'undefined') {
          // Create a version of users data for storing in local storage that excludes large data URLs
          const usersForStorage = newUsers.map(u => {
            if (u.avatarUrl && u.avatarUrl.startsWith('data:image')) {
              // We're not storing the large data URL to avoid performance issues
              // but we keep the rest of the updated data.
              const { avatarUrl, ...userToStore } = u;
              return { ...userToStore, avatarUrl: null }; // or some placeholder/flag
            }
            return u;
          });
          localStorage.setItem(USERS_DATA_KEY, JSON.stringify(usersForStorage));
        }
      } catch (error) {
         console.error("Failed to save user data to localStorage:", error);
      }
      return newUsers;
    });
  }, []);

  const currentUser = users.find(u => u.id === currentUserId) || null;
  const partnerUser = users.find(u => u.id !== currentUserId) || null;
  
  const value = { currentUser, partnerUser, switchUser, updateUser };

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
