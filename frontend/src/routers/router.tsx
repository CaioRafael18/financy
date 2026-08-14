import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Categories } from '@/pages/categories'
import { Dashboard } from '@/pages/dashboard'
import { NotFound } from '@/pages/not-found'
import { Profile } from '@/pages/profile'
import { SignUp } from '@/pages/sign-up'
import { SignIn } from '@/pages/sing-in'
import { Transactions } from '@/pages/transactions'
import { useAuthStore } from '@/stores/auth'
import { MainLayout } from '../layouts/main-layout'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />
}

function RootRoute() {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <SignIn />
  }

  return <MainLayout />
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRoute />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
  {
    path: '/register',
    element: <SignUp />,
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'transactions',
        element: <Transactions />,
      },
      {
        path: 'categories',
        element: <Categories />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
])
