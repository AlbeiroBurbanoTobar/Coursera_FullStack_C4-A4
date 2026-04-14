import { createAction, props } from '@ngrx/store'

import { LearningCourse } from '~/app/models/course.model'

export const addReadNowCourse = createAction(
  '[Favorites] Add Read Now Course',
  props<{ course: LearningCourse }>()
)
