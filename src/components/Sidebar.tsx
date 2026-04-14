import { useNavigate } from 'react-router-dom'
import { Home, BookOpen, TrendingUp, Settings } from 'lucide-react'

function Sidebar() {
  const navigate = useNavigate()

  const menuItems = [
    { icon: Home, label: 'Accueil', path: '/' },
    { icon: BookOpen, label: 'Mes cours', path: '/dashboard' },
    { icon: TrendingUp, label: 'Progression', path: '/dashboard' },
    { icon: Settings, label: 'Paramètres', path: '/dashboard' },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 hidden md:block">
      <div className="mb-8">
        <div className="bg-primary text-white px-3 py-1 rounded-lg font-bold text-xl inline-block">
          MathToBac
        </div>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="flex items-center w-full px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 hover:text-primary transition-colors"
            >
              <Icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-8 p-4 bg-bg-cream rounded-lg">
        <p className="text-sm text-gray-600 font-medium mb-2">Séries disponibles</p>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">TSE</span>
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">TSExp</span>
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">TSEco</span>
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">TSS</span>
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">TLL</span>
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">TAL</span>
          <span className="text-xs bg-white px-2 py-1 rounded text-gray-700">STI</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
