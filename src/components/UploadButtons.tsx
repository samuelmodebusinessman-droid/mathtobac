import { Mic, Camera, FileText, BookOpen } from 'lucide-react'
import { UploadType } from '../types'

interface UploadButtonsProps {
  onBkalanClick: () => void
  onUploadAnalyze: (type: UploadType) => void
}

function UploadButtons({ onBkalanClick, onUploadAnalyze }: UploadButtonsProps) {
  const buttons = [
    {
      icon: Mic,
      label: 'Audio',
      description: 'Enregistre ton cours',
      onClick: () => onUploadAnalyze('audio')
    },
    {
      icon: Camera,
      label: 'Photo',
      description: 'Prends une photo',
      onClick: () => onUploadAnalyze('photo')
    },
    {
      icon: FileText,
      label: 'Texte',
      description: 'Colle ton texte',
      onClick: () => onUploadAnalyze('texte')
    },
    {
      icon: BookOpen,
      label: 'Catalogue BKalan',
      description: 'Maths malien',
      onClick: onBkalanClick,
      isPrimary: true
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
      {buttons.map((button, index) => {
        const Icon = button.icon
        return (
          <button
            key={index}
            onClick={button.onClick}
            className={`
              flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all duration-200 hover:scale-105
              ${button.isPrimary
                ? 'border-accent bg-accent bg-opacity-10 hover:bg-opacity-20'
                : 'border-gray-200 bg-white hover:border-primary hover:bg-primary hover:bg-opacity-5'
              }
            `}
          >
            <div className={`
              p-4 rounded-full mb-3
              ${button.isPrimary ? 'bg-accent text-gray-900' : 'bg-primary text-white'}
            `}>
              <Icon className="w-6 h-6" />
            </div>
            <span className="font-semibold text-gray-900 mb-1">{button.label}</span>
            <span className="text-sm text-gray-600">{button.description}</span>
          </button>
        )
      })}
    </div>
  )
}

export default UploadButtons
