import '@angular/compiler'

import { LearningCourse } from '~/app/models/course.model'
import { addReadNowCourse } from '~/app/store/read-now.actions'
import { initialReadNowState, readNowReducer } from '~/app/store/read-now.reducer'

describe('readNowReducer', () => {
  const sampleCourse: LearningCourse = {
    id: 101,
    title: 'NativeScript Avanzado',
    duration: '8 horas',
    level: 'Intermedio',
    category: 'Mobile',
    topics: ['NativeScript', 'Angular', 'Redux'],
    description: 'Curso para pruebas unitarias del reducer',
    enrolled: true,
    favorite: true,
  }

  it('should return the initial state when the action is unknown', () => {
    const state = readNowReducer(undefined, { type: '[Unknown] noop' })

    expect(state).toEqual(initialReadNowState)
  })

  it('should add a course to the read now list', () => {
    const state = readNowReducer(initialReadNowState, addReadNowCourse({ course: sampleCourse }))

    expect(state.courses).toEqual([sampleCourse])
  })

  it('should ignore duplicate courses by id', () => {
    const stateWithCourse = readNowReducer(initialReadNowState, addReadNowCourse({ course: sampleCourse }))
    const duplicateState = readNowReducer(stateWithCourse, addReadNowCourse({ course: sampleCourse }))

    expect(duplicateState).toBe(stateWithCourse)
    expect(duplicateState.courses.length).toBe(1)
  })
})
