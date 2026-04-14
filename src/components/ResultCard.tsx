import { SavedCourse } from '../types'

interface ResultCardProps {
  course: SavedCourse
  onClick: (course: SavedCourse) => void
}

function ResultCard({ course, onClick }: ResultCardProps) {
  return (
    <div
      onClick={() => onClick(course)}
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:border-primary transition-all cursor-pointer"
    >
      <h3 className="font-semibold text-gray-900 mb-2">{course.name}</h3>
      <p className="text-sm text-gray-600 mb-4">
        Série {course.series} • {new Date(course.date).toLocaleDateString('fr-FR')}
      </p>
      
      <div className="mt-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Progression</span>
          <span className="font-medium text-primary">{course.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${course.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default ResultCard
