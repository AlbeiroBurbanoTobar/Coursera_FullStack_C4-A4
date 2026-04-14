import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, EventData, ItemEventData, View, action } from '@nativescript/core'
import { finalize } from 'rxjs'
import * as Toast from 'nativescript-toast'

import { CourseLevel, LearningCourse } from '~/app/models/course.model'
import { CourseCatalogService } from '~/app/services/course-catalog.service'

@Component({
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  searchQuery = ''
  selectedLevel: 'Todos' | CourseLevel = 'Todos'
  levels: Array<'Todos' | CourseLevel> = ['Todos', 'Inicial', 'Intermedio', 'Avanzado']

  courses: LearningCourse[] = []
  loading = false
  errorMessage = ''

  constructor(
    private routerExtensions: RouterExtensions,
    private courseCatalogService: CourseCatalogService
  ) {}

  ngOnInit(): void {
    this.onSearchTap()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onSearchTap(): void {
    const normalizedQuery = this.searchQuery.trim()
    const hasEnoughCharacters = normalizedQuery.length >= 3 || normalizedQuery.length === 0
    const hasAllowedCharacters = normalizedQuery.length === 0 || /^[a-zA-Z0-9\s]+$/.test(normalizedQuery)

    if (!hasEnoughCharacters || !hasAllowedCharacters) {
      this.errorMessage = 'La busqueda debe tener minimo 3 caracteres y sin simbolos especiales.'
      this.courses = []
      return
    }

    this.loading = true
    this.errorMessage = ''

    this.courseCatalogService
      .searchCourses({
        searchQuery: this.searchQuery,
        level: this.selectedLevel,
      })
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (courses) => {
          this.courses = courses
        },
        error: () => {
          this.courses = []
          this.errorMessage =
            'No fue posible conectar con la API. Revisa la URL en Settings y que el backend este encendido.'
        },
      })
  }

  clearSearch(): void {
    this.searchQuery = ''
    this.selectedLevel = 'Todos'
    this.onSearchTap()
  }

  async onSelectLevel(): Promise<void> {
    const result = await action({
      title: 'Filtrar por nivel',
      cancelButtonText: 'Cancelar',
      actions: this.levels,
    })

    if (!result || result === 'Cancelar') {
      return
    }

    this.selectedLevel = result as 'Todos' | CourseLevel
    this.onSearchTap()
  }

  onCourseTap(args: ItemEventData): void {
    const tappedCourse = this.courses[args.index]
    if (!tappedCourse) {
      return
    }

    this.routerExtensions.navigate(['/search/detail', tappedCourse.id], {
      transition: {
        name: 'slideLeft',
        duration: 250,
      },
    })
  }

  async onFavoriteTap(course: LearningCourse, args: EventData): Promise<void> {
    const favorite = this.courseCatalogService.toggleFavorite(course.id)
    await this.animateButton(args.object as View)

    course.favorite = favorite
    this.showToast(favorite ? 'Curso agregado a favoritos' : 'Curso removido de favoritos')
  }

  private showToast(message: string): void {
    Toast.makeText(message, 'short').show()
  }

  private async animateButton(target: View): Promise<void> {
    await target.animate({
      scale: { x: 1.15, y: 1.15 },
      duration: 160,
    })

    await target.animate({
      scale: { x: 1, y: 1 },
      duration: 140,
    })
  }
}
