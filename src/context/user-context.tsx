
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { users } from '@/lib/data';
import type { UserProfile } from '@/types';

type UserContextType = {
  currentUser: UserProfile | null;
  partnerUser: UserProfile | null;
  switchUser: (userId: string) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'currentUserId';

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    const savedUserId = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedUserId) {
      setCurrentUserId(savedUserId);
    } else {
      setCurrentUserId(users[0].id);
    }
  }, []);

  const switchUser = (userId: string) => {
    setCurrentUserId(userId);
    localStorage.setItem(LOCAL_STORAGE_KEY, userId);
  };

  const currentUser = users.find(u => u.id === currentUserId) || null;
  const partnerUser = users.find(u => u.id !== currentUserId) || null;
  
  const value = { currentUser, partnerUser, switchUser };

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
