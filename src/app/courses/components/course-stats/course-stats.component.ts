import { Component, Input } from '@angular/core'

@Component({
  selector: 'app-course-stats',
  templateUrl: './course-stats.component.html',
})
export class CourseStatsComponent {
  @Input() total = 0
  @Input() enrolled = 0
}
