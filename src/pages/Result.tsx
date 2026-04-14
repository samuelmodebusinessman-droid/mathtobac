import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { ArrowLeft, Save, CheckCircle, XCircle } from 'lucide-react'
import { SerieBac, SavedCourse } from '../types'

/**
 * Page de résultats d'analyse IA
 * Affiche le résumé, exercices, pièges et quiz pour un cours analysé
 */
function Result() {
  const navigate = useNavigate()
  const location = useLocation()
  
  // État de chargement pour la simulation d'analyse IA
  const [isLoading, setIsLoading] = useState(true)
  // Nom du cours analysé
  const [courseName, setCourseName] = useState('')
  // Série du Bac malien
  const [series, setSeries] = useState<SerieBac>('TSE')
  // Réponses au quiz
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  // Affichage des résultats du quiz
  const [showResults, setShowResults] = useState(false)

  /**
   * Initialise les données du cours depuis la navigation
   * Simule un chargement de 1.5s
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      setCourseName(location.state?.courseName || 'Nombres Complexes - Bac malien')
      setSeries(location.state?.series || 'TSE')
    }, 1500)

    return () => clearTimeout(timer)
  }, [location.state])

  // Quiz type Bac malien
  const quizQuestions = [
    {
      id: '1',
      question: 'Soit z = 1 + i√3. Quel est le module de z ?',
      options: ['1', '2', '√3', '4'],
      correctAnswer: 1,
      explanation: 'Le module |z| = √(1² + (√3)²) = √(1 + 3) = √4 = 2',
      series: ['TSE', 'TSExp'] as SerieBac[]
    },
    {
      id: '2',
      question: 'La forme trigonométrique de z = 2(cos π/3 + i sin π/3) est égale à :',
      options: ['1 + i√3', '1 + i', '√3 + i', '2 + 2i'],
      correctAnswer: 0,
      explanation: '2(cos π/3 + i sin π/3) = 2(1/2 + i√3/2) = 1 + i√3',
      series: ['TSE', 'TSEco'] as SerieBac[]
    },
    {
      id: '3',
      question: 'Pour que z soit réel, son argument doit être :',
      options: ['π/2', 'π', '0 ou π', 'π/4'],
      correctAnswer: 2,
      explanation: 'Un nombre complexe est réel si son argument est 0 (nombre positif) ou π (nombre négatif)',
      series: ['TSE', 'TSExp', 'TSS'] as SerieBac[]
    }
  ]

  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...quizAnswers]
    newAnswers[questionIndex] = answerIndex
    setQuizAnswers(newAnswers)
  }

  const handleSubmitQuiz = () => {
    setShowResults(true)
  }

  /**
   * Sauvegarde le cours analysé dans localStorage
   */
  const handleSaveCourse = () => {
    const savedCourses: SavedCourse[] = JSON.parse(localStorage.getItem('mathtobac_courses') || '[]')
    
    // Vérifier si le cours existe déjà
    const exists = savedCourses.some(c => c.name === courseName)
    if (exists) {
      alert('Ce cours est déjà sauvegardé !')
      return
    }
    
    const newCourse: SavedCourse = {
      id: Date.now().toString(),
      name: courseName,
      series,
      date: new Date().toISOString(),
      progress: 75,
      topic: 'Analyse IA'
    }
    
    savedCourses.push(newCourse)
    localStorage.setItem('mathtobac_courses', JSON.stringify(savedCourses))
    alert('Cours sauvegardé avec succès !')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Extraction du texte du PDF en cours...</p>
          <p className="text-sm text-gray-500 mt-2">Analyse adaptée au Bac malien</p>
        </div>
      </div>
    )
  }

  const correctCount = quizAnswers.filter((answer, index) => answer === quizQuestions[index].correctAnswer).length

  return (
    <div className="min-h-screen bg-bg-cream">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-primary mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{courseName}</h1>
              <p className="text-lg text-primary font-semibold">Bac malien - Série {series}</p>
            </div>
            <button
              onClick={handleSaveCourse}
              className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              <Save className="w-5 h-5 mr-2" />
              Sauvegarder
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">📝 Résumé simplifié</h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              Les nombres complexes sont essentiels pour le Bac malien. Un nombre complexe s'écrit sous la forme <strong>z = a + ib</strong> où a est la partie réelle et b la partie imaginaire.
            </p>
            <p className="mb-4">
              Le module |z| = √(a² + b²) et l'argument θ tel que cos θ = a/|z| et sin θ = b/|z|.
            </p>
            <p>
              La forme trigonométrique est z = |z|(cos θ + i sin θ) et la forme exponentielle z = |z|e^(iθ).
            </p>
          </div>
        </div>

        {/* Important Concepts */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">🎯 Notions importantes pour le Bac malien</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span><strong>Module et argument :</strong> Savoir calculer et interpréter ces valeurs</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span><strong>Forme trigonométrique :</strong> Conversion entre formes algébrique et trigonométrique</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span><strong>Opérations :</strong> Addition, multiplication, division et conjugaison</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span><strong>Équations complexes :</strong> Résolution d'équations du second degré</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span><strong>Interprétation géométrique :</strong> Affixe d'un point, vecteur, distance</span>
            </li>
          </ul>
        </div>

        {/* Exercises */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">✏️ 3 Exercices type Bac malien</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">Exercice 1 : Module et argument</h3>
              <p className="text-gray-700">
                Soit z₁ = 2 + 2i et z₂ = 1 - i√3. Calculer le module et l'argument de z₁ × z₂.
                <br /><em className="text-sm text-gray-500">Type Bac malien - Fréquent dans les sujets TSE/TSExp</em>
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">Exercice 2 : Forme trigonométrique</h3>
              <p className="text-gray-700">
                Écrire sous forme trigonométrique le nombre complexe z = √6 - i√2.
                <br /><em className="text-sm text-gray-500">Type Bac malien - Sujet probable 2025</em>
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">Exercice 3 : Équation complexe</h3>
              <p className="text-gray-700">
                Résoudre dans ℂ l'équation z² - 2z + 5 = 0. Donner les solutions sous forme trigonométrique.
                <br /><em className="text-sm text-gray-500">Type Bac malien - Classique série TSEco</em>
              </p>
            </div>
          </div>
        </div>

        {/* Common Traps */}
        <div className="bg-white rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">⚠️ Pièges fréquents au Bac malien</h2>
          <div className="space-y-4">
            <div className="flex items-start bg-red-50 p-4 rounded-lg">
              <span className="text-red-500 mr-3 text-xl">⚠️</span>
              <div>
                <p className="font-semibold text-gray-900">Erreur de signe dans le module</p>
                <p className="text-gray-600 text-sm">Oublier que le module est toujours positif : |z| = √(a² + b²) et non √(a² - b²)</p>
              </div>
            </div>
            <div className="flex items-start bg-red-50 p-4 rounded-lg">
              <span className="text-red-500 mr-3 text-xl">⚠️</span>
              <div>
                <p className="font-semibold text-gray-900">Oubli du domaine de définition</p>
                <p className="text-gray-600 text-sm">L'argument est défini modulo 2π, toujours préciser l'intervalle choisi</p>
              </div>
            </div>
            <div className="flex items-start bg-red-50 p-4 rounded-lg">
              <span className="text-red-500 mr-3 text-xl">⚠️</span>
              <div>
                <p className="font-semibold text-gray-900">Confusion entre forme algébrique et trigonométrique</p>
                <p className="text-gray-600 text-sm">Ne pas mélanger les notations : z = a + ib vs z = r(cos θ + i sin θ)</p>
              </div>
            </div>
            <div className="flex items-start bg-red-50 p-4 rounded-lg">
              <span className="text-red-500 mr-3 text-xl">⚠️</span>
              <div>
                <p className="font-semibold text-gray-900">Erreur dans les calculs de conjugué</p>
                <p className="text-gray-600 text-sm">Le conjugué de a + ib est a - ib, pas -a + ib ou -a - ib</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quiz */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">🎯 Quiz rapide - Style Bac malien</h2>
          
          {!showResults ? (
            <div className="space-y-6">
              {quizQuestions.map((q, index) => (
                <div key={index} className="border-b pb-4">
                  <p className="font-medium text-gray-900 mb-3">{index + 1}. {q.question}</p>
                  <div className="space-y-2">
                    {q.options.map((option, optIndex) => (
                      <button
                        key={optIndex}
                        onClick={() => handleQuizAnswer(index, optIndex)}
                        className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                          quizAnswers[index] === optIndex
                            ? 'border-primary bg-primary bg-opacity-10'
                            : 'border-gray-200 hover:border-primary'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              
              <button
                onClick={handleSubmitQuiz}
                disabled={quizAnswers.length !== quizQuestions.length}
                className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Voir les résultats
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-primary bg-opacity-10 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-primary mb-2">
                  Score : {correctCount}/{quizQuestions.length}
                </p>
                <p className="text-gray-600">
                  {correctCount === quizQuestions.length
                    ? 'Excellent ! Tu es prêt pour le Bac malien !'
                    : correctCount >= quizQuestions.length / 2
                    ? 'Bien ! Continue à t\'entraîner.'
                    : 'Revois le cours, tu peux faire mieux !'}
                </p>
              </div>
              
              {quizQuestions.map((q, index) => (
                <div
                  key={q.id}
                  className={`p-4 rounded-lg border-2 ${
                    quizAnswers[index] === q.correctAnswer
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                  }`}
                >
                  <div className="flex items-start">
                    {quizAnswers[index] === q.correctAnswer ? (
                      <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-medium text-gray-900 mb-2">{index + 1}. {q.question}</p>
                      <p className="text-sm text-gray-600">
                        Ta réponse : {q.options[quizAnswers[index]]}
                      </p>
                      {quizAnswers[index] !== q.correctAnswer && (
                        <p className="text-sm text-green-600 font-medium">
                          Bonne réponse : {q.options[q.correctAnswer]}
                        </p>
                      )}
                      <p className="text-sm text-gray-500 mt-2 italic">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              <button
                onClick={() => {
                  setQuizAnswers([])
                  setShowResults(false)
                }}
                className="w-full bg-accent text-gray-900 py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
              >
                Recommencer le quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Result
