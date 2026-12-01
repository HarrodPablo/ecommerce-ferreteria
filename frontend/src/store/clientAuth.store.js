import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import SITE_CONFIG from '../config/siteConfig';

const useClientAuthStore = create(
  persist(
    (set) => ({
      client: null,
      isAuthenticated: false,
      isLoginModalOpen: false,

      openLoginModal: () => set({ isLoginModalOpen: true }),
      closeLoginModal: () => set({ isLoginModalOpen: false }),

      loginDemo: () =>
        set({
          client: SITE_CONFIG.demoClient,
          isAuthenticated: true,
          isLoginModalOpen: false,
        }),

      loginWithIdentifier: (identifier) =>
        set({
          client: {
            ...SITE_CONFIG.demoClient,
            name: identifier.includes('@')
              ? identifier.split('@')[0].toUpperCase()
              : SITE_CONFIG.demoClient.name,
            cuit: /^\d{2}-?\d{8}-?\d$/.test(identifier.trim())
              ? identifier.trim()
              : SITE_CONFIG.demoClient.cuit,
          },
          isAuthenticated: true,
          isLoginModalOpen: false,
        }),

      logout: () =>
        set({
          client: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'ferreteria-demo-client-auth',
      partialize: (state) => ({
        client: state.client,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useClientAuthStore;
