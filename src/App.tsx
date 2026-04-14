import { RouterProvider } from 'react-router-dom'
import { router } from './router'

/**
 * Composant racine de l'application MathToBac
 * Utilise RouterProvider pour gérer la navigation SPA
 */
function App() {
  return <RouterProvider router={router} />
}

export default App
