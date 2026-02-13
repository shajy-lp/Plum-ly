import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CommentsState } from './comment.reducer';

export const selectCommentsState = createFeatureSelector<CommentsState>('comments');
export const selectCommentsByPost = (postId: string) =>
  createSelector(selectCommentsState, s => s.entities[postId] || []);
export const selectCommentsLoading = createSelector(selectCommentsState, s => s.loading);
