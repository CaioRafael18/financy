import { LogOut, Mail, UserRound } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useAuth, useAuthStore } from '@/stores/auth'

export function Profile() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const [name, setName] = useState(user?.name ?? '')

  useEffect(() => {
    setName(user?.name ?? '')
  }, [user?.name])

  const initials = useMemo(() => {
    if (!user?.name?.trim()) return 'U'

    return user.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('')
  }, [user?.name])

  const hasNameChanged = name.trim() !== (user?.name?.trim() ?? '')

  function handleSaveProfile() {
    const nextName = name.trim()

    if (!nextName) {
      toast.error('Informe seu nome completo')
      return
    }

    useAuthStore.setState((state) => ({
      user: state.user
        ? {
            ...state.user,
            name: nextName,
            updatedAt: new Date().toISOString(),
          }
        : null,
    }))

    toast.success('Alterações salvas com sucesso')
  }

  function handleLogout() {
    signOut()
    navigate('/', { replace: true })
  }

  return (
    <section className="mx-auto w-full max-w-lg">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-muted text-3xl font-medium text-foreground">
            {initials}
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight">{user?.name ?? 'Usuário'}</h1>

          <p className="mt-1 text-sm text-muted-foreground">{user?.email ?? '-'}</p>
        </div>

        <Separator className="my-7" />
        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault()
            handleSaveProfile()
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="profile-name">Nome completo</Label>

            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="profile-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-11 rounded-xl pl-10"
                placeholder="Digite seu nome"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-email">E-mail</Label>

            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="profile-email"
                value={user?.email ?? ''}
                disabled
                className="h-11 rounded-xl pl-10 text-muted-foreground disabled:opacity-100"
              />
            </div>

            <p className="text-xs text-muted-foreground">O e-mail não pode ser alterado</p>
          </div>

          <div className="space-y-3 pt-2">
            <Button type="submit" disabled={!hasNameChanged} className="h-11 w-full rounded-xl">
              Salvar alterações
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleLogout}
              className="h-11 w-full rounded-xl"
            >
              <LogOut className="size-4 text-destructive" />
              Sair da conta
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
