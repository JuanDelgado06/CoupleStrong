
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { users as initialUsers } from '@/lib/data';
import type { UserProfile } from '@/types';

type UserContextType = {
  currentUser: UserProfile | null;
  partnerUser: UserProfile | null;
  switchUser: (userId: string) => void;
  updateUser: (userId: string, data: Partial<Pick<UserProfile, 'name'>> & { avatarUrl: string | null }) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const CURRENT_USER_ID_KEY = 'currentUserId';
const USERS_DATA_KEY = 'usersData';

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserProfile[]>(initialUsers);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedUsersData = localStorage.getItem(USERS_DATA_KEY);
      if (savedUsersData) {
        setUsers(JSON.parse(savedUsersData));
      }

      const savedUserId = localStorage.getItem(CURRENT_USER_ID_KEY);
      if (savedUserId && users.some(u => u.id === savedUserId)) {
        setCurrentUserId(savedUserId);
      } else {
        setCurrentUserId(initialUsers[0].id);
      }
    } catch (error) {
      console.error("Failed to access localStorage or parse data:", error);
      setCurrentUserId(initialUsers[0].id);
      setUsers(initialUsers);
    }
  }, []);

  const switchUser = (userId: string) => {
    setCurrentUserId(userId);
    localStorage.setItem(CURRENT_USER_ID_KEY, userId);
  };

  const updateUser = useCallback((userId: string, data: Partial<Pick<UserProfile, 'name'>> & { avatarUrl: string | null }) => {
    setUsers(prevUsers => {
      const newUsers = prevUsers.map(u => 
        u.id === userId ? { ...u, ...data, avatarUrl: data.avatarUrl || null } : u
      );
      try {
        localStorage.setItem(USERS_DATA_KEY, JSON.stringify(newUsers));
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
