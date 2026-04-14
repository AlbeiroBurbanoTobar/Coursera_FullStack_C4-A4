import { createFeatureSelector, createSelector } from '@ngrx/store'

import { ReadNowState } from '~/app/store/read-now.reducer'

export const READ_NOW_FEATURE_KEY = 'readNow'

export const selectReadNowState = createFeatureSelector<ReadNowState>(READ_NOW_FEATURE_KEY)

export const selectReadNowCourses = createSelector(selectReadNowState, (state) => state.courses)
