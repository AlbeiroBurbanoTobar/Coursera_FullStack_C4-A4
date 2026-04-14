import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { catchError, map, Observable, of, tap } from 'rxjs'

import { LearningCourse, SearchCourseFilters } from '~/app/models/course.model'
import { CourseApiService } from '~/app/services/course-api.service'

const FAVORITE_COURSES_KEY = 'catalog.favoriteCourses'

@Injectable({
  providedIn: 'root',
})
export class CourseCatalogService {
  private readonly coursesById = new Map<number, LearningCourse>()
  private readonly favoriteCoursesById = new Map<number, LearningCourse>()

  private readonly searchResults: LearningCourse[] = []

  constructor(private courseApiService: CourseApiService) {
    this.restoreFavoriteCourses()
  }

  searchCourses(filters: SearchCourseFilters): Observable<LearningCourse[]> {
    return this.courseApiService.searchCourses(filters).pipe(
      map((courses) => courses.map((course) => this.attachFavoriteFlag(course))),
      tap((courses) => {
        this.searchResults.splice(0, this.searchResults.length, ...courses)
        this.cacheCourses(courses)
      })
    )
  }

  loadCourseById(id: number): Observable<LearningCourse | undefined> {
    const existingCourse = this.coursesById.get(id)
    if (existingCourse) {
      return of(existingCourse)
    }

    return this.courseApiService.getCourseById(id).pipe(
      map((course) => this.attachFavoriteFlag(course)),
      tap((course) => this.cacheCourses([course])),
      catchError(() => of(undefined))
    )
  }

  getCourses(): LearningCourse[] {
    return [...this.searchResults]
  }

  getFavorites(): LearningCourse[] {
    return [...this.favoriteCoursesById.values()].sort((left, right) => left.title.localeCompare(right.title))
  }

  getCourseById(id: number): LearningCourse | undefined {
    return this.coursesById.get(id)
  }

  toggleFavorite(id: number): boolean {
    const selectedCourse = this.coursesById.get(id)
    if (!selectedCourse) {
      return false
    }

    const nextFavoriteValue = !selectedCourse.favorite
    const updatedCourse: LearningCourse = {
      ...selectedCourse,
      favorite: nextFavoriteValue,
    }

    this.coursesById.set(updatedCourse.id, updatedCourse)
    this.updateSearchResults(updatedCourse)

    if (nextFavoriteValue) {
      this.favoriteCoursesById.set(updatedCourse.id, updatedCourse)
    } else {
      this.favoriteCoursesById.delete(updatedCourse.id)
    }

    this.persistFavoriteCourses()
    return nextFavoriteValue
  }

  getEnrollmentSummary(): { total: number; enrolled: number } {
    const total = this.searchResults.length
    const enrolled = this.searchResults.filter((course) => course.enrolled).length
    return { total, enrolled }
  }

  private cacheCourses(courses: LearningCourse[]): void {
    for (const course of courses) {
      this.coursesById.set(course.id, course)
      if (course.favorite) {
        this.favoriteCoursesById.set(course.id, course)
      }
    }

    this.persistFavoriteCourses()
  }

  private attachFavoriteFlag(course: LearningCourse): LearningCourse {
    const isFavorite = this.favoriteCoursesById.has(course.id)
    return {
      ...course,
      favorite: isFavorite,
    }
  }

  private updateSearchResults(updatedCourse: LearningCourse): void {
    const targetCourseIndex = this.searchResults.findIndex((course) => course.id === updatedCourse.id)
    if (targetCourseIndex >= 0) {
      this.searchResults[targetCourseIndex] = updatedCourse
    }
  }

  private restoreFavoriteCourses(): void {
    const serializedFavorites = ApplicationSettings.getString(FAVORITE_COURSES_KEY, '[]')

    try {
      const favoriteCourses = JSON.parse(serializedFavorites) as LearningCourse[]
      for (const favoriteCourse of favoriteCourses) {
        const normalizedCourse: LearningCourse = {
          ...favoriteCourse,
          favorite: true,
          enrolled: true,
        }

        this.favoriteCoursesById.set(normalizedCourse.id, normalizedCourse)
        this.coursesById.set(normalizedCourse.id, normalizedCourse)
      }
    } catch {
      ApplicationSettings.setString(FAVORITE_COURSES_KEY, '[]')
    }
  }

  private persistFavoriteCourses(): void {
    const favoriteCourses = [...this.favoriteCoursesById.values()]
    ApplicationSettings.setString(FAVORITE_COURSES_KEY, JSON.stringify(favoriteCourses))
  }
}
