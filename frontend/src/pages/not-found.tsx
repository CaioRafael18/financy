import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="text-8xl font-bold text-primary">404</span>

      <h1 className="mt-4 text-2xl font-semibold text-foreground">Página não encontrada</h1>

      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        A página que você está procurando não existe ou foi movida.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Voltar para o início
      </Link>
    </div>
  )
}
