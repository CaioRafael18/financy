import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeClosed, Lock, Mail, User } from 'lucide-react'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/stores/auth'
import Logo from '../../public/logo.svg'

const loginSchema = z.object({
  email: z.string().min(1, 'E-mail é obrigatório').email('Digite um e-mail válido'),

  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(6, 'A senha deve ter pelo menos 6 caracteres'),

  rememberMe: z.boolean(),
})

type LoginFormData = z.infer<typeof loginSchema>

export function SignIn() {
  const [isPending, startTransition] = useTransition()
  const [showPassword, setShowPassword] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  async function onSubmit(data: LoginFormData) {
    startTransition(async () => {
      try {
        const signInMutate = await signIn({
          email: data.email,
          password: data.password,
        })
        if (signInMutate) {
          toast.success('Login realizado com sucesso!')
          navigate('/')
        }
      } catch (_: any) {
        toast.error('Erro ao realizar o login')
      }
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <img src={Logo} alt="Logo" className="mx-auto h-12 w-auto" />
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 ">
          <div className="flex-col items-center justify-center gap-2 text-center">
            <h1 className="font-sans text-2xl font-bold text-foreground">Fazer login</h1>

            <p className="mt-1 text-sm text-muted-foreground">Entre na sua conta para continuar</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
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

            <div className="flex items-center justify-between">
              <Label className="inline-flex cursor-pointer items-center gap-2 text-sm text-primary">
                <Checkbox className="h-4 w-4 rounded border-input" {...register('rememberMe')} />
                Lembrar-me
              </Label>

              <button
                type="button"
                onClick={() => toast.info('Ainda em desenvolvimento!')}
                className="text-sm font-semibold text-primary hover:underline hover:cursor-pointer"
              >
                Recuperar senha
              </button>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Button>

            <div className="flex items-center gap-3">
              <hr className="flex-1 border-t border-border" />

              <span className="text-sm text-muted-foreground">ou</span>

              <hr className="flex-1 border-t border-border" />
            </div>

            <div className="mt-6 text-center text-sm text-primary">Ainda não tem uma conta?</div>

            <Button asChild variant="outline" className="w-full py-5" disabled={isPending}>
              <Link to="/register" className="flex items-center justify-center gap-2">
                <User className="size-4" />
                Criar conta
              </Link>
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
