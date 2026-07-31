import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/contexts/AuthContext'

type Mode = 'signin' | 'signup'

export default function LoginPage() {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('signup')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignup = mode === 'signup'

  function switchMode(next: Mode) {
    setMode(next)
    setError(null)
    setInfo(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    if (isSignup && (!firstName.trim() || !lastName.trim())) {
      setError('Informe seu nome e sobrenome.')
      return
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    setLoading(true)
    try {
      if (isSignup) {
        await signUp(`${firstName.trim()} ${lastName.trim()}`, email, password)
      } else {
        await signIn(email, password)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-2xl border border-border shadow-2xl">
        {/* Painel visual */}
        <div className="relative hidden md:flex flex-col justify-between p-8 bg-gradient-to-br from-violet-950 via-slate-950 to-black">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(ellipse 80% 60% at 30% 80%, rgba(139,92,246,0.35), transparent), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(99,102,241,0.25), transparent)',
            }}
          />
          <div className="relative flex items-center gap-2">
            <ShieldCheck className="size-7 text-violet-400" />
            <span className="text-lg font-semibold tracking-wide">
              Corporate Vault
            </span>
          </div>
          <div className="relative">
            <h2 className="text-3xl font-semibold leading-tight">
              Governança corporativa,
              <br />
              decisões com evidência.
            </h2>
            <p className="mt-3 text-sm text-slate-400 max-w-sm">
              Documentos, assinaturas, decisões e auditoria da sua empresa em
              um só lugar, com segurança e histórico.
            </p>
          </div>
        </div>

        {/* Formulário */}
        <div className="bg-card p-8 md:p-10">
          <h1 className="text-2xl font-semibold">
            {isSignup ? 'Criar uma conta' : 'Entrar na sua conta'}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isSignup ? 'Já tem uma conta? ' : 'Ainda não tem uma conta? '}
            <button
              type="button"
              className="text-violet-400 underline underline-offset-4 hover:text-violet-300"
              onClick={() => switchMode(isSignup ? 'signin' : 'signup')}
            >
              {isSignup ? 'Entrar' : 'Criar conta'}
            </button>
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="firstName">Nome</Label>
                  <Input
                    id="firstName"
                    placeholder="Nome"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    autoComplete="given-name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="lastName">Sobrenome</Label>
                  <Input
                    id="lastName"
                    placeholder="Sobrenome"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    autoComplete="family-name"
                  />
                </div>
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="voce@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  className="pr-10"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-400">
                {error}
              </p>
            )}
            {info && <p className="text-sm text-muted-foreground">{info}</p>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-500 text-white"
            >
              {loading && <Loader2 className="size-4 animate-spin" />}
              {isSignup ? 'Criar conta' : 'Entrar'}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">
              ou continue com
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setInfo('Login com Google disponível em breve.')}
            >
              <GoogleIcon />
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setInfo('Login com Apple disponível em breve.')}
            >
              <AppleIcon />
              Apple
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.87c2.27-2.09 3.58-5.17 3.58-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28a7.21 7.21 0 0 1 0-4.56v-3.1H1.29a12 12 0 0 0 0 10.76l3.98-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.6 4.59 1.8l3.44-3.44A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.29 6.62l3.98 3.1C6.22 6.88 8.87 4.77 12 4.77Z"
      />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg
      className="size-4 fill-current"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M16.36 12.79c.03 3.24 2.84 4.32 2.87 4.33-.02.08-.45 1.53-1.48 3.04-.89 1.3-1.81 2.6-3.27 2.62-1.43.03-1.89-.85-3.53-.85-1.63 0-2.14.83-3.5.88-1.4.05-2.47-1.4-3.37-2.7C2.25 17.46.85 12.6 2.74 9.4a5.25 5.25 0 0 1 4.44-2.7c1.38-.02 2.68.93 3.53.93.84 0 2.43-1.15 4.1-.98.7.03 2.65.28 3.91 2.12-.1.07-2.34 1.37-2.36 4.02ZM13.66 3.9c.74-.9 1.24-2.16 1.1-3.4-1.07.04-2.36.71-3.13 1.6-.69.8-1.29 2.08-1.13 3.3 1.19.1 2.41-.6 3.16-1.5Z" />
    </svg>
  )
}
