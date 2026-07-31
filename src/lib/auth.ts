export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface StoredUser extends User {
  passwordHash: string
}

const USERS_KEY = 'cv_users'
const SESSION_KEY = 'cv_session'

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function getUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]') as StoredUser[]
  } catch {
    return []
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function toUser({ id, name, email, createdAt }: StoredUser): User {
  return { id, name, email, createdAt }
}

export async function signUp(
  name: string,
  email: string,
  password: string,
): Promise<User> {
  const users = getUsers()
  const normalized = email.trim().toLowerCase()
  if (users.some((u) => u.email === normalized)) {
    throw new Error('Já existe uma conta com este e-mail.')
  }
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalized,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  }
  saveUsers([...users, user])
  localStorage.setItem(SESSION_KEY, user.id)
  return toUser(user)
}

export async function signIn(email: string, password: string): Promise<User> {
  const normalized = email.trim().toLowerCase()
  const user = getUsers().find((u) => u.email === normalized)
  if (!user || user.passwordHash !== (await hashPassword(password))) {
    throw new Error('E-mail ou senha inválidos.')
  }
  localStorage.setItem(SESSION_KEY, user.id)
  return toUser(user)
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY)
}

export function getCurrentUser(): User | null {
  const id = localStorage.getItem(SESSION_KEY)
  if (!id) return null
  const user = getUsers().find((u) => u.id === id)
  return user ? toUser(user) : null
}
