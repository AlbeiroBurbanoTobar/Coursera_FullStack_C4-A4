import { Component, Input } from '@angular/core'

import { LearningCourse } from '~/app/models/course.model'

@Component({
  selector: 'app-course-item',
  templateUrl: './course-item.component.html',
})
export class CourseItemComponent {
  @Input() course!: LearningCourse
}
