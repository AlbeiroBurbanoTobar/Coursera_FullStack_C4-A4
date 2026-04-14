import { HttpClient, HttpParams } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { map, Observable } from 'rxjs'

import { LearningCourse, SearchCourseFilters } from '~/app/models/course.model'
import { AppPreferencesService } from '~/app/services/app-preferences.service'

interface CoursesResponse {
  total: number
  data: ApiCourse[]
}

interface ApiCourse {
  id: number
  title: string
  duration: string
  level: LearningCourse['level']
  category: LearningCourse['category']
  topics: string[]
  description: string
}

@Injectable({
  providedIn: 'root',
})
export class CourseApiService {
  constructor(
    private httpClient: HttpClient,
    private appPreferencesService: AppPreferencesService
  ) {}

  searchCourses(filters: SearchCourseFilters): Observable<LearningCourse[]> {
    let params = new HttpParams()

    const normalizedSearchQuery = filters.searchQuery.trim()
    if (normalizedSearchQuery) {
      params = params.set('search', normalizedSearchQuery)
    }

    if (filters.level !== 'Todos') {
      params = params.set('level', filters.level)
    }

    return this.httpClient
      .get<CoursesResponse>(`${this.appPreferencesService.apiBaseUrl}/api/courses`, { params })
      .pipe(
        map((response) =>
          response.data.map((course) => ({
            ...course,
            enrolled: true,
            favorite: false,
          }))
        )
      )
  }

  getCourseById(id: number): Observable<LearningCourse> {
    return this.httpClient
      .get<ApiCourse>(`${this.appPreferencesService.apiBaseUrl}/api/courses/${id}`)
      .pipe(
        map((course) => ({
          ...course,
          enrolled: true,
          favorite: false,
        }))
      )
  }
}
