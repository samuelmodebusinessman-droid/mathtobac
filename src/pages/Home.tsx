import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import UploadButtons from '../components/UploadButtons'
import BkalanModal from '../components/BkalanModal'
import { UploadType, SerieBac } from '../types'

function Home() {
  const navigate = useNavigate()
  // État pour gérer l'affichage du modal BKalan
  const [showBkalanModal, setShowBkalanModal] = useState(false)
  // État pour gérer le chargement lors de l'analyse
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  /**
   * Gère l'analyse d'un cours avec simulation de chargement réaliste
   * @param courseName - Nom du cours à analyser
   * @param series - Série du Bac malien
   * @param uploadType - Type d'upload (audio, photo, texte, bkalan)
   */
  const handleAnalyze = (courseName: string, series: SerieBac = 'TSE', uploadType: UploadType = 'bkalan') => {
    setIsAnalyzing(true)
    
    // Simulation réaliste d'analyse IA (1.5 secondes)
    setTimeout(() => {
      setIsAnalyzing(false)
      // Navigation vers la page Result avec les données du cours
      navigate('/result', { 
        state: { 
          courseName, 
          series,
          uploadType
        } 
      })
    }, 1500)
  }

  /**
   * Gère l'analyse via les boutons d'upload (Audio, Photo, Texte)
   * @param type - Type d'upload
   */
  const handleUploadAnalyze = (type: UploadType) => {
    const courseNames: Record<UploadType, string> = {
      audio: 'Cours audio - Fonctions numériques (Bac malien)',
      photo: 'Photo de cours - Probabilités (Bac malien)',
      texte: 'Texte - Nombres complexes (Bac malien)',
      bkalan: ''
    }
    
    if (type !== 'bkalan') {
      handleAnalyze(courseNames[type], 'TSE', type)
    }
  }

  return (
    <div className="min-h-screen bg-bg-cream">
      <Navbar />
      
      {/* Loading Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-lg font-medium text-gray-900">Analyse en cours...</p>
            <p className="text-sm text-gray-600 mt-2">Extraction du texte + analyse pour le Bac malien</p>
          </div>
        </div>
      )}
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Réussis tes Maths au <span className="text-primary">Bac malien</span> avec l'IA
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Envoie ton cours de maths malien (texte, photo, audio ou catalogue BKalan) → résumé simplifié + exercices type Bac malien + pièges fréquents + sujets probables
          </p>
          
          {/* Upload Buttons */}
          <div className="flex justify-center">
            <UploadButtons 
              onBkalanClick={() => setShowBkalanModal(true)}
              onUploadAnalyze={handleUploadAnalyze}
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-primary text-3xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">100% Bac malien</h3>
            <p className="text-gray-600">
              Contenu adapté au programme officiel malien et au style des épreuves (séries TSE, TSExp, TSEco, TSS, TLL, TAL, STI)
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-primary text-3xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Pièges typiques</h3>
            <p className="text-gray-600">
              Identification des erreurs fréquentes dans les sujets malien : erreurs de signe, oubli de domaine, calculs complexes
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-primary text-3xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Catalogue BKalan</h3>
            <p className="text-gray-600">
              Accès aux annales et sujets probables du Bac malien directement depuis la plateforme BKalan Maths
            </p>
          </div>
        </div>
      </div>

      {/* BKalan Modal */}
      <BkalanModal 
        isOpen={showBkalanModal}
        onClose={() => setShowBkalanModal(false)}
        onAnalyze={handleAnalyze}
      />
    </div>
  )
}

export default Home
