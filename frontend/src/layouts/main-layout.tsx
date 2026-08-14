import { ArrowUpDown, LayoutDashboard, Tags, UserIcon } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import Logo from '../../public/logo.svg'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transações', icon: ArrowUpDown },
  { to: '/categories', label: 'Categorias', icon: Tags },
  { to: '/profile', label: 'Perfil', icon: UserIcon },
]

export function MainLayout() {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="grid h-16 mx-20 grid-cols-3 items-center px-4">
          <div className="flex items-center">
            <img src={Logo} alt="Logo" className="h-6 w-auto" />
          </div>

          <nav className="hidden items-center justify-center gap-6 md:flex">
            {nav.slice(0, 3).map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'text-sm font-medium transition-colors',
                  pathname === to ? 'text-[#0F6B3E]' : 'text-gray-600 hover:text-gray-600/80',
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end">
            <Link to="/profile">
              <Avatar>
                <AvatarFallback className="bg-gray-200 text-foreground">CN</AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto border-t border-border px-4 py-2 md:hidden">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground',
                pathname === to && 'bg-accent text-accent-foreground',
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-20 px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
