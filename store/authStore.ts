import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  loginWithGoogle: () => Promise<boolean>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        try {
          // Simulamos una llamada a API
          await new Promise(resolve => setTimeout(resolve, 1000))

          // Por ahora, cualquier email/password funciona (para demo)
          if (email && password.length >= 6) {
            const user: User = {
              id: '1',
              email,
              name: email.split('@')[0],
              avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
            }

            set({ user, isAuthenticated: true })
            return true
          }

          return false
        } catch (error) {
          console.error('Login error:', error)
          return false
        }
      },

      register: async (name: string, email: string, password: string) => {
        try {
          // Simulamos una llamada a API
          await new Promise(resolve => setTimeout(resolve, 1000))

          // Por ahora, cualquier dato válido funciona (para demo)
          if (name && email && password.length >= 6) {
            const user: User = {
              id: '1',
              email,
              name,
              avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
            }

            set({ user, isAuthenticated: true })
            return true
          }

          return false
        } catch (error) {
          console.error('Register error:', error)
          return false
        }
      },

      loginWithGoogle: async () => {
        try {
          // Simulamos login con Google
          await new Promise(resolve => setTimeout(resolve, 1000))

          const user: User = {
            id: '1',
            email: 'usuario@gmail.com',
            name: 'Usuario Demo',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo'
          }

          set({ user, isAuthenticated: true })
          return true
        } catch (error) {
          console.error('Google login error:', error)
          return false
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      }),
    }
  )
)