import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PostsState, selectAll } from './post.reducer';

export const selectPostsState = createFeatureSelector<PostsState>('posts');
export const selectAllPosts = createSelector(selectPostsState, selectAll);
export const selectPostsLoading = createSelector(selectPostsState, s => s.loading);
export const selectPostsPage = createSelector(selectPostsState, s => s.page);
export const selectPostsTotal = createSelector(selectPostsState, s => s.total);
