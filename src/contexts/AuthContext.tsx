import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'
import * as auth from '@/lib/auth'
import type { User } from '@/lib/auth'

interface AuthContextValue {
  user: User | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (name: string, email: string, password: string) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => auth.getCurrentUser())

  const signIn = useCallback(async (email: string, password: string) => {
    setUser(await auth.signIn(email, password))
  }, [])

  const signUp = useCallback(
    async (name: string, email: string, password: string) => {
      setUser(await auth.signUp(name, email, password))
    },
    [],
  )

  const signOut = useCallback(() => {
    auth.signOut()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
