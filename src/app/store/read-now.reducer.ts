import { createReducer, on } from '@ngrx/store'

import { LearningCourse } from '~/app/models/course.model'
import { addReadNowCourse } from '~/app/store/read-now.actions'

export interface ReadNowState {
  courses: LearningCourse[]
}

export const initialReadNowState: ReadNowState = {
  courses: [],
}

export const readNowReducer = createReducer(
  initialReadNowState,
  on(addReadNowCourse, (state, { course }) => {
    const alreadyAdded = state.courses.some((savedCourse) => savedCourse.id === course.id)
    if (alreadyAdded) {
      return state
    }

    return {
      ...state,
      courses: [...state.courses, course],
    }
  })
)
