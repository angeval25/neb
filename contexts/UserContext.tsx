import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { MOCK_USER_PLAYER, MOCK_USER_COACH, MOCK_USER_ADMIN, MOCK_USER_MASTER } from '../constants';

interface UserContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const STORAGE_KEY = 'neb_user';

// Validación segura de datos de usuario
const validateUser = (data: unknown): User | null => {
  if (!data || typeof data !== 'object') return null;
  
  const user = data as Partial<User>;
  if (
    typeof user.id === 'string' &&
    typeof user.name === 'string' &&
    typeof user.email === 'string' &&
    typeof user.role === 'string' &&
    typeof user.joinDate === 'string' &&
    Object.values(UserRole).includes(user.role as UserRole)
  ) {
    return user as User;
  }
  
  return null;
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const validated = validateUser(parsed);
        if (validated) {
          setUser(validated);
        } else {
          // Datos inválidos, limpiar
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error('NEB UserContext: Error loading user from storage:', error);
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (role: UserRole) => {
    let mockUser: User | null = null;
    switch (role) {
      case UserRole.MASTER:
        mockUser = MOCK_USER_MASTER;
        break;
      case UserRole.ADMIN:
        mockUser = MOCK_USER_ADMIN;
        break;
      case UserRole.COACH:
        mockUser = MOCK_USER_COACH;
        break;
      case UserRole.PLAYER:
        mockUser = MOCK_USER_PLAYER;
        break;
      default:
        mockUser = null;
    }
    
    if (mockUser) {
      setUser(mockUser);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
      } catch (error) {
        console.error('NEB UserContext: Error saving user to storage:', error);
      }
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('NEB UserContext: Error removing user from storage:', error);
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

