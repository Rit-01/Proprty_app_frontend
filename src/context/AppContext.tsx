'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, Appointment, ChatMessage, UserProfile } from '../types';
import { MOCK_PROPERTIES, MOCK_APPOINTMENTS, MOCK_MESSAGES_MAPPING, MOCK_USER } from '../data/mockData';

export type UserRole = 'buyer' | 'agent' | 'admin';
export type AuthTab = 'login' | 'register' | 'forgot' | 'otp';

interface AppContextType {
  // Wishlist
  wishlist: string[];
  toggleWishlist: (propertyId: string) => void;
  isWishlisted: (propertyId: string) => boolean;
  
  // Comparison
  compareList: string[];
  addToCompare: (propertyId: string) => void;
  removeFromCompare: (propertyId: string) => void;
  clearCompare: () => void;
  isInCompare: (propertyId: string) => boolean;
  
  // User & Role State
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  user: UserProfile;
  updateUser: (updated: Partial<UserProfile>) => void;

  // Auth Modal State
  isAuthModalOpen: boolean;
  authModalTab: AuthTab;
  openAuthModal: (tab?: AuthTab) => void;
  closeAuthModal: () => void;

  // Toast Notifications
  toast: string | null;
  showToast: (msg: string) => void;

  // Properties State
  properties: Property[];
  addProperty: (property: Property) => void;
  updatePropertyStatus: (propertyId: string, status: Property['status'], isVerified?: boolean) => void;

  // Appointments / Site Visits State
  appointments: Appointment[];
  addAppointment: (appointment: Appointment) => void;

  // Chat Messages State
  chatMessages: Record<string, ChatMessage[]>;
  sendMessage: (threadId: string, message: ChatMessage) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  PROPERTIES: 'apex_properties_v2',
  WISHLIST: 'apex_wishlist_v2',
  COMPARE: 'apex_compare_v2',
  USER_ROLE: 'apex_user_role_v2',
  USER_PROFILE: 'apex_user_profile_v2',
  APPOINTMENTS: 'apex_appointments_v2',
  MESSAGES: 'apex_messages_v2',
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [userRole, setUserRoleState] = useState<UserRole>('buyer');
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>({});

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<AuthTab>('login');
  const [toast, setToast] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Initialize from LocalStorage on mount
  useEffect(() => {
    try {
      // 1. Properties
      const savedProps = localStorage.getItem(LOCAL_STORAGE_KEYS.PROPERTIES);
      if (savedProps) {
        setProperties(JSON.parse(savedProps));
      } else {
        setProperties(MOCK_PROPERTIES);
        localStorage.setItem(LOCAL_STORAGE_KEYS.PROPERTIES, JSON.stringify(MOCK_PROPERTIES));
      }

      // 2. Wishlist
      const savedWishlist = localStorage.getItem(LOCAL_STORAGE_KEYS.WISHLIST);
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      } else {
        const defaultWishlist = ['prop-1', 'prop-3'];
        setWishlist(defaultWishlist);
        localStorage.setItem(LOCAL_STORAGE_KEYS.WISHLIST, JSON.stringify(defaultWishlist));
      }

      // 3. Compare List
      const savedCompare = localStorage.getItem(LOCAL_STORAGE_KEYS.COMPARE);
      if (savedCompare) {
        setCompareList(JSON.parse(savedCompare));
      } else {
        const defaultCompare = ['prop-1', 'prop-2'];
        setCompareList(defaultCompare);
        localStorage.setItem(LOCAL_STORAGE_KEYS.COMPARE, JSON.stringify(defaultCompare));
      }

      // 4. User Role
      const savedRole = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_ROLE) as UserRole;
      if (savedRole) {
        setUserRoleState(savedRole);
      }

      // 5. User Profile
      const savedUserProfile = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_PROFILE);
      if (savedUserProfile) {
        setUser(JSON.parse(savedUserProfile));
      } else {
        localStorage.setItem(LOCAL_STORAGE_KEYS.USER_PROFILE, JSON.stringify(MOCK_USER));
      }

      // 6. Appointments
      const savedApts = localStorage.getItem(LOCAL_STORAGE_KEYS.APPOINTMENTS);
      if (savedApts) {
        setAppointments(JSON.parse(savedApts));
      } else {
        setAppointments(MOCK_APPOINTMENTS);
        localStorage.setItem(LOCAL_STORAGE_KEYS.APPOINTMENTS, JSON.stringify(MOCK_APPOINTMENTS));
      }

      // 7. Messages
      const savedMsgs = localStorage.getItem(LOCAL_STORAGE_KEYS.MESSAGES);
      if (savedMsgs) {
        setChatMessages(JSON.parse(savedMsgs));
      } else {
        setChatMessages(MOCK_MESSAGES_MAPPING);
        localStorage.setItem(LOCAL_STORAGE_KEYS.MESSAGES, JSON.stringify(MOCK_MESSAGES_MAPPING));
      }

      setIsInitialized(true);
    } catch (err) {
      console.error('Failed to load state from localStorage:', err);
      setProperties(MOCK_PROPERTIES);
      setWishlist(['prop-1', 'prop-3']);
      setCompareList(['prop-1', 'prop-2']);
      setAppointments(MOCK_APPOINTMENTS);
      setChatMessages(MOCK_MESSAGES_MAPPING);
      setIsInitialized(true);
    }
  }, []);

  // Save updates to LocalStorage helper
  const saveToStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error(`Error saving ${key} to localStorage:`, e);
    }
  };

  const toggleWishlist = (propertyId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(propertyId);
      const next = exists ? prev.filter(id => id !== propertyId) : [...prev, propertyId];
      saveToStorage(LOCAL_STORAGE_KEYS.WISHLIST, next);
      showToast(exists ? 'Removed from your Wishlist' : 'Saved to your Wishlist ❤️');
      return next;
    });
  };

  const isWishlisted = (propertyId: string) => wishlist.includes(propertyId);

  const addToCompare = (propertyId: string) => {
    if (compareList.length >= 4) {
      showToast('Maximum 4 properties can be compared at once.');
      return;
    }
    if (!compareList.includes(propertyId)) {
      setCompareList((prev) => {
        const next = [...prev, propertyId];
        saveToStorage(LOCAL_STORAGE_KEYS.COMPARE, next);
        showToast('Added property to Comparison bar 📊');
        return next;
      });
    }
  };

  const removeFromCompare = (propertyId: string) => {
    setCompareList((prev) => {
      const next = prev.filter(id => id !== propertyId);
      saveToStorage(LOCAL_STORAGE_KEYS.COMPARE, next);
      showToast('Removed property from comparison');
      return next;
    });
  };

  const clearCompare = () => {
    setCompareList([]);
    saveToStorage(LOCAL_STORAGE_KEYS.COMPARE, []);
  };

  const isInCompare = (propertyId: string) => compareList.includes(propertyId);

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    localStorage.setItem(LOCAL_STORAGE_KEYS.USER_ROLE, role);
    showToast(`Switched workspace to ${role.toUpperCase()} mode ✨`);
  };

  const updateUser = (updated: Partial<UserProfile>) => {
    setUser((prev) => {
      const next = { ...prev, ...updated };
      saveToStorage(LOCAL_STORAGE_KEYS.USER_PROFILE, next);
      return next;
    });
  };

  const openAuthModal = (tab: AuthTab = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const addProperty = (newProp: Property) => {
    setProperties((prev) => {
      const next = [newProp, ...prev];
      saveToStorage(LOCAL_STORAGE_KEYS.PROPERTIES, next);
      return next;
    });
    showToast('Property published successfully! Saved to database 🎉');
  };

  const updatePropertyStatus = (propertyId: string, status: Property['status'], isVerified?: boolean) => {
    setProperties((prev) => {
      const next = prev.map(p => {
        if (p.id === propertyId) {
          return {
            ...p,
            status,
            isVerified: isVerified !== undefined ? isVerified : p.isVerified
          };
        }
        return p;
      });
      saveToStorage(LOCAL_STORAGE_KEYS.PROPERTIES, next);
      return next;
    });
  };

  const addAppointment = (newApt: Appointment) => {
    setAppointments((prev) => {
      const next = [newApt, ...prev];
      saveToStorage(LOCAL_STORAGE_KEYS.APPOINTMENTS, next);
      return next;
    });
  };

  const sendMessage = (threadId: string, message: ChatMessage) => {
    setChatMessages((prev) => {
      const threadMsgs = prev[threadId] || [];
      const next = {
        ...prev,
        [threadId]: [...threadMsgs, message]
      };
      saveToStorage(LOCAL_STORAGE_KEYS.MESSAGES, next);
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        userRole,
        setUserRole,
        user,
        updateUser,
        isAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        toast,
        showToast,
        properties: properties.length > 0 ? properties : MOCK_PROPERTIES,
        addProperty,
        updatePropertyStatus,
        appointments: appointments.length > 0 ? appointments : MOCK_APPOINTMENTS,
        addAppointment,
        chatMessages,
        sendMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
