import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeClosed, Lock, LogIn, Mail, User } from 'lucide-react'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/stores/auth'
import Logo from '../../public/logo.svg'

const registerSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').min(3, 'Nome deve ter pelo menos 3 caracteres'),

  email: z.string().min(1, 'E-mail é obrigatório').email('Digite um e-mail válido'),

  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(8, 'A senha deve ter no mínimo 8 caracteres'),
})

type RegisterFormData = z.infer<typeof registerSchema>

export function SignUp() {
  const [isPending, startTransition] = useTransition()
  const [showPassword, setShowPassword] = useState(false)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  async function onSubmit(data: RegisterFormData) {
    startTransition(async () => {
      try {
        const signupMutate = await signUp({
          name: data.name,
          email: data.email,
          password: data.password,
        })
        if (signupMutate) {
          toast.success('Cadastro realizado com sucesso!')
          navigate('/')
        }
      } catch (_: any) {
        toast.error('Erro ao realizar o cadastro')
      }
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <img src={Logo} alt="Logo" className="mx-auto h-12 w-auto" />
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="flex-col items-center justify-center gap-2 text-center">
            <h1 className="font-sans text-2xl font-bold text-foreground">Criar conta</h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Comece a controlar suas finanças ainda hoje
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo</Label>

              <div className="relative">
                <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome completo"
                  autoComplete="name"
                  className="pl-10 py-5"
                  {...register('name')}
                />
              </div>

              {errors.name && <p className="text-sm text-primary">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  id="email"
                  type="email"
                  placeholder="mail@exemplo.com"
                  autoComplete="email"
                  className="pl-10 py-5"
                  {...register('email')}
                />
              </div>

              {errors.email && <p className="text-sm text-primary">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  className="pl-10 pr-10 py-5"
                  {...register('password')}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <Eye className="size-4" /> : <EyeClosed className="size-4" />}
                </button>
              </div>

              {errors.password && <p className="text-sm text-primary">{errors.password.message}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
            </Button>

            <div className="flex items-center gap-3">
              <hr className="flex-1 border-t border-border" />

              <span className="text-sm text-muted-foreground">ou</span>

              <hr className="flex-1 border-t border-border" />
            </div>

            <div className="mt-6 text-center text-sm text-primary">Já tem uma conta?</div>

            <Button asChild variant="outline" className="w-full py-5" disabled={isPending}>
              <Link to="/" className="flex items-center justify-center gap-2">
                <LogIn className="size-4" />
                Fazer login
              </Link>
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
