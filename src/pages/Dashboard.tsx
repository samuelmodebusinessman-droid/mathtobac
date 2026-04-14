import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ProgressCircle from '../components/ProgressCircle'
import ResultCard from '../components/ResultCard'
import { SavedCourse } from '../types'

/**
 * Page Tableau de bord
 * Affiche la progression de l'étudiant et ses cours sauvegardés
 */
function Dashboard() {
  const navigate = useNavigate()
  // État pour les cours sauvegardés (chargé depuis localStorage)
  const [savedCourses, setSavedCourses] = useState<SavedCourse[]>([])
  // État pour le pourcentage de préparation au Bac malien
  const [readiness] = useState(65)

  /**
   * Charge les cours sauvegardés depuis localStorage au montage
   */
  useEffect(() => {
    const saved = localStorage.getItem('mathtobac_courses')
    if (saved) {
      setSavedCourses(JSON.parse(saved))
    } else {
      // Données de démonstration (type Bac malien)
      const demoCourses: SavedCourse[] = [
        {
          id: '1',
          name: 'Nombres Complexes - Bac malien',
          series: 'TSE',
          date: '2024-03-15',
          progress: 80,
          topic: 'Nombres complexes'
        },
        {
          id: '2',
          name: 'Probabilités & Statistiques',
          series: 'TSExp',
          date: '2024-03-10',
          progress: 45,
          topic: 'Probabilités'
        },
        {
          id: '3',
          name: 'Fonctions & Suites',
          series: 'TSEco',
          date: '2024-03-05',
          progress: 60,
          topic: 'Fonctions numériques'
        }
      ]
      setSavedCourses(demoCourses)
      // Sauvegarder les données de démo dans localStorage
      localStorage.setItem('mathtobac_courses', JSON.stringify(demoCourses))
    }
  }, [])

  /**
   * Gère le clic sur un cours sauvegardé
   * @param course - Le cours sélectionné
   */
  const handleCourseClick = (course: SavedCourse) => {
    navigate('/result', { state: { courseName: course.name, series: course.series } })
  }

  return (
    <div className="min-h-screen bg-bg-cream">
      <Navbar />
      <div className="flex">
        <Sidebar />
        
        <div className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Tableau de bord</h1>
          
          {/* Readiness Section */}
          <div className="bg-white rounded-lg p-6 shadow-md mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Tu es prêt à <span className="text-primary">{readiness}%</span> pour le Bac malien en Mathématiques
                </h2>
                <p className="text-gray-600">
                  Continue à travailler sur tes cours pour améliorer ta préparation
                </p>
              </div>
              <ProgressCircle progress={readiness} size={120} />
            </div>
          </div>

          {/* Saved Courses Section */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Mes cours sauvegardés</h2>
            
            {savedCourses.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                Aucun cours sauvegardé. Commence par analyser un cours de maths !
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedCourses.map((course) => (
                  <ResultCard
                    key={course.id}
                    course={course}
                    onClick={handleCourseClick}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => navigate('/')}
              className="bg-primary text-white px-6 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
            >
              Analyser un nouveau cours
            </button>
            <button
              onClick={() => alert('Fonctionnalité Quiz rapide - Démo')}
              className="bg-accent text-gray-900 px-6 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
            >
              Quiz rapide Bac malien
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
