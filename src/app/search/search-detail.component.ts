import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { LearningCourse } from '~/app/models/course.model'
import { CourseCatalogService } from '~/app/services/course-catalog.service'

@Component({
  selector: 'SearchDetail',
  templateUrl: './search-detail.component.html',
})
export class SearchDetailComponent implements OnInit {
  course?: LearningCourse

  constructor(
    private activatedRoute: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private courseCatalogService: CourseCatalogService
  ) {}

  ngOnInit(): void {
    const idParam = this.activatedRoute.snapshot.params['id']
    const courseId = Number(idParam)

    if (Number.isNaN(courseId)) {
      this.course = undefined
      return
    }

    this.course = this.courseCatalogService.getCourseById(courseId)
    if (this.course) {
      return
    }

    this.courseCatalogService.loadCourseById(courseId).subscribe((course) => {
      this.course = course
    })
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
