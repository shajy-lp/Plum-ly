import { createAction, props } from '@ngrx/store';
import { Comment } from '../models/comment.model';

export const loadComments = createAction('[Comments] Load Comments', props<{ postId: string }>());
export const loadCommentsSuccess = createAction('[Comments] Load Comments Success', props<{ postId: string; comments: Comment[] }>());
export const loadCommentsFailure = createAction('[Comments] Load Comments Failure', props<{ postId: string; error: any }>());

export const addComment = createAction('[Comments] Add Comment', props<{ postId: string; text: string }>());
export const addCommentSuccess = createAction('[Comments] Add Comment Success', props<{ comment: Comment }>());
export const addCommentFailure = createAction('[Comments] Add Comment Failure', props<{ error: any }>());
