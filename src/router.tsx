import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Result from './pages/Result'

/**
 * Configuration du routing pour MathToBac
 * Utilise createBrowserRouter pour une navigation SPA fluide sans rechargement
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/result',
    element: <Result />,
  },
])
