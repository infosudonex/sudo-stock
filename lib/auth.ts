'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAuthenticated: boolean;
  user: {
    phone: string;
    name: string;
  } | null;
  otp: string | null;
  setOtp: (otp: string) => void;
  login: (phone: string, name: string) => void;
  logout: () => void;
  generateOtp: () => string;
}

// Generate a random 6-digit OTP
const generateRandomOtp = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      otp: null,
      setOtp: (otp) => set({ otp }),
      generateOtp: () => {
        const otp = generateRandomOtp();
        set({ otp });
        return otp;
      },
      login: (phone: string, name: string) => {
        set({
          isAuthenticated: true,
          user: { phone, name },
          otp: null,
        });
      },
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          otp: null,
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);


