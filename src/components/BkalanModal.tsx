import { useState } from 'react'
import { X, Search, ExternalLink, Sparkles } from 'lucide-react'
import { BkalanCourse, SerieBac } from '../types'

interface BkalanModalProps {
  isOpen: boolean
  onClose: () => void
  onAnalyze: (courseName: string, series: SerieBac) => void
}

function BkalanModal({ isOpen, onClose, onAnalyze }: BkalanModalProps) {
  // État pour la recherche
  const [searchTerm, setSearchTerm] = useState('')
  // État pour le filtre de série
  const [selectedSeries, setSelectedSeries] = useState<SerieBac | 'all'>('all')

  const series: (SerieBac | 'all')[] = ['all', 'TSE', 'TSExp', 'TSEco', 'TSS', 'TLL', 'TAL', 'STI']

  // Données des cours BKalan (type Bac malien)
  const courses: BkalanCourse[] = [
    {
      id: '1',
      name: 'Annales Mathématiques TSE-STI 2000-2025',
      series: 'TSE',
      description: 'Recueil complet des sujets et corrigés du Bac malien',
      link: 'https://bkalan.com/annales-maths-tse'
    },
    {
      id: '2',
      name: 'Sujets & Corrigés TSExp 2014-2025',
      series: 'TSExp',
      description: 'Exercices typiques du Bac malien série Sciences Expérimentales',
      link: 'https://bkalan.com/sujets-tsexp'
    },
    {
      id: '3',
      name: 'Recueil exercices Fonctions & Suites (Bac malien)',
      series: 'TSEco',
      description: 'Exercices corrigés adaptés au programme officiel malien',
      link: 'https://bkalan.com/fonctions-suites'
    },
    {
      id: '4',
      name: 'Probabilités & Statistiques BAC malien',
      series: 'TSE',
      description: 'Approfondissement des probabilités selon le programme malien',
      link: 'https://bkalan.com/probabilites'
    },
    {
      id: '5',
      name: 'Nombres Complexes & Géométrie BAC malien',
      series: 'TSExp',
      description: 'Cours complet avec exercices type Bac malien',
      link: 'https://bkalan.com/complexes'
    },
    {
      id: '6',
      name: 'Arithmétique - Série TSS Bac malien',
      series: 'TSS',
      description: 'Nombres premiers, PGCD, PPCM - Sujets probables 2025',
      link: 'https://bkalan.com/arithmetique'
    }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeries = selectedSeries === 'all' || course.series === selectedSeries
    return matchesSearch && matchesSeries
  })

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-primary text-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">📚 Catalogue BKalan Maths malien</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-white text-opacity-90">
            Sélectionne un cours du catalogue BKalan pour l'analyser avec l'IA
          </p>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un cours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          
          {/* Series Filters */}
          <div className="flex flex-wrap gap-2">
            {series.map(s => (
              <button
                key={s}
                onClick={() => setSelectedSeries(s)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedSeries === s
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {s === 'all' ? 'Toutes les séries' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Course List */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          {filteredCourses.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Aucun cours trouvé pour cette recherche
            </p>
          ) : (
            <div className="grid gap-4">
              {filteredCourses.map(course => (
                <div
                  key={course.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <span className="inline-block bg-accent text-gray-900 text-xs font-semibold px-2 py-1 rounded mb-2">
                        {course.series}
                      </span>
                      <h3 className="font-semibold text-gray-900 mb-1">{course.name}</h3>
                      <p className="text-sm text-gray-600">{course.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 mt-4">
                    <a
                      href={course.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-sm text-gray-600 hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Voir sur BKalan
                    </a>
                    <button
                      onClick={() => onAnalyze(course.name, course.series)}
                      className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors text-sm font-medium ml-auto"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Analyser avec l'IA
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <p className="text-sm text-gray-500 text-center">
            Contenu 100% adapté au programme officiel du Bac malien
          </p>
        </div>
      </div>
    </div>
  )
}

export default BkalanModal
