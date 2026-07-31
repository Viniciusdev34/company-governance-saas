import { LogOut, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'

export default function DashboardPage() {
  const { user, signOut } = useAuth()

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-6 text-violet-400" />
          <span className="font-semibold">Corporate Vault</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">{user?.email}</span>
          <Button variant="outline" size="sm" onClick={signOut}>
            <LogOut className="size-4" />
            Sair
          </Button>
        </div>
      </header>
      <main className="p-8">
        <h1 className="text-2xl font-semibold">Painel</h1>
        <p className="mt-2 text-muted-foreground">
          Bem-vindo(a), {user?.name}. Os próximos módulos serão adicionados nas
          próximas etapas.
        </p>
      </main>
    </div>
  )
}
