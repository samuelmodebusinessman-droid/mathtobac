import { useNavigate } from 'react-router-dom'
import { LayoutDashboard } from 'lucide-react'

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="bg-primary text-white px-3 py-1 rounded-lg font-bold text-xl">
              MathToBac
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center text-gray-600 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              <LayoutDashboard className="w-5 h-5 mr-2" />
              <span className="font-medium">Tableau de bord</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
