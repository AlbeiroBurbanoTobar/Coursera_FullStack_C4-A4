export type CourseLevel = 'Inicial' | 'Intermedio' | 'Avanzado'
export type CourseCategory = 'Mobile' | 'Frontend' | 'Backend' | 'DevOps'

export interface LearningCourse {
  id: number
  title: string
  duration: string
  level: CourseLevel
  category: CourseCategory
  topics: string[]
  description: string
  enrolled: boolean
  favorite: boolean
}

export interface SearchCourseFilters {
  searchQuery: string
  level: 'Todos' | CourseLevel
}
