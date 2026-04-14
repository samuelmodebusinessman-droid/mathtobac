// Types pour le projet MathToBac - Spécialisé Bac malien

/**
 * Séries du Bac malien
 */
export type SerieBac = 'TSE' | 'TSExp' | 'TSEco' | 'TSS' | 'TLL' | 'TAL' | 'STI';

/**
 * Type d'upload de cours
 */
export type UploadType = 'audio' | 'photo' | 'texte' | 'bkalan';

/**
 * Cours sauvegardé dans localStorage
 */
export interface SavedCourse {
  id: string;
  name: string;
  series: SerieBac;
  date: string;
  progress: number;
  topic: string;
}

/**
 * Cours du catalogue BKalan
 */
export interface BkalanCourse {
  id: string;
  name: string;
  series: SerieBac;
  description: string;
  link: string;
}

/**
 * Données d'exercice type Bac malien
 */
export interface Exercise {
  id: string;
  title: string;
  statement: string;
  hint?: string;
  series: SerieBac[];
  difficulty: 'facile' | 'moyen' | 'difficile';
  year?: number;
}

/**
 * Piège fréquent au Bac malien
 */
export interface Trap {
  id: string;
  title: string;
  description: string;
  example: string;
  solution: string;
  series: SerieBac[];
}

/**
 * Question de quiz style Bac malien
 */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  series: SerieBac[];
}

/**
 * Résultat d'analyse IA
 */
export interface AnalysisResult {
  courseName: string;
  series: SerieBac;
  summary: string;
  keyConcepts: string[];
  exercises: Exercise[];
  traps: Trap[];
  quiz: QuizQuestion[];
  topicsCovered: string[];
}

/**
 * État du modal BKalan
 */
export interface BkalanModalState {
  isOpen: boolean;
  searchTerm: string;
  selectedSeries: SerieBac | 'all';
}

/**
 * État du dashboard
 */
export interface DashboardState {
  readiness: number;
  savedCourses: SavedCourse[];
  totalCoursesAnalyzed: number;
}
