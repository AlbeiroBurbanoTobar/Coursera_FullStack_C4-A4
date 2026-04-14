import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { CoursesRoutingModule } from './courses-routing.module'
import { CoursesComponent } from './courses.component'
import { CourseItemComponent } from './components/course-item/course-item.component'
import { CourseStatsComponent } from './components/course-stats/course-stats.component'

@NgModule({
  imports: [NativeScriptCommonModule, CoursesRoutingModule],
  declarations: [CoursesComponent, CourseItemComponent, CourseStatsComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class CoursesModule {}
