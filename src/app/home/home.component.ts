import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { Observable } from 'rxjs'

import { LearningCourse } from '~/app/models/course.model'
import { selectReadNowCourses } from '~/app/store/read-now.selectors'

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  readNowCourses$!: Observable<LearningCourse[]>

  constructor(private routerExtensions: RouterExtensions, private store: Store) {}

  ngOnInit(): void {
    this.readNowCourses$ = this.store.select(selectReadNowCourses)
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onStartTap(): void {
    this.routerExtensions.navigate(['/search'], {
      transition: {
        name: 'slideLeft',
      },
    })
  }
}
