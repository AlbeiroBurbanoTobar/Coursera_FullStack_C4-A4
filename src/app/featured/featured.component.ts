import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { Application } from '@nativescript/core'
import * as Toast from 'nativescript-toast'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { LearningCourse } from '~/app/models/course.model'
import { CourseCatalogService } from '~/app/services/course-catalog.service'
import { addReadNowCourse } from '~/app/store/read-now.actions'

@Component({
  selector: 'Featured',
  templateUrl: './featured.component.html',
})
export class FeaturedComponent implements OnInit {
  favorites: LearningCourse[] = []

  constructor(private courseCatalogService: CourseCatalogService, private store: Store) {}

  ngOnInit(): void {
    this.refreshFavorites()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onReadNowTap(course: LearningCourse): void {
    this.store.dispatch(addReadNowCourse({ course }))
    Toast.makeText(`"${course.title}" agregado a Leer ahora`, 'short').show()
  }

  onRemoveFavoriteTap(course: LearningCourse): void {
    this.courseCatalogService.toggleFavorite(course.id)
    this.refreshFavorites()
    Toast.makeText('Curso removido de favoritos', 'short').show()
  }

  onPageLoaded(): void {
    this.refreshFavorites()
  }

  private refreshFavorites(): void {
    this.favorites = this.courseCatalogService.getFavorites()
  }
}
