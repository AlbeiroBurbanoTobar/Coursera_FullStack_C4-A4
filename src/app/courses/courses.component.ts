import { Component, OnInit } from '@angular/core'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { LearningCourse } from '~/app/models/course.model'
import { CourseCatalogService } from '~/app/services/course-catalog.service'

@Component({
  selector: 'Courses',
  templateUrl: './courses.component.html',
})
export class CoursesComponent implements OnInit {
  courses: LearningCourse[] = []
  summary = { total: 0, enrolled: 0 }
  platformMessage = 'Ruta disponible para iOS y Android.'
  androidMessage = ''
  androidResourceIcon = ''

  constructor(private courseCatalogService: CourseCatalogService) {}

  ngOnInit(): void {
    this.courses = this.courseCatalogService.getCourses()
    this.summary = this.courseCatalogService.getEnrollmentSummary()

    if (isAndroid) {
      this.platformMessage = 'Android detectado: contenido optimizado para este dispositivo.'
      this.androidMessage = 'Consejo Android: descarga materiales para estudiar sin conexion.'
      this.androidResourceIcon = 'res://ic_course_plan'
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
