import { createReducer, on } from '@ngrx/store';
import { Comment } from '../models/comment.model';
import * as CommentsActions from './comment.actions';

export interface CommentsState {
  entities: { [postId: string]: Comment[] };
  loading: boolean;
  error: any | null;
}

export const initialState: CommentsState = {
  entities: {},
  loading: false,
  error: null
};

export const commentsReducer = createReducer(
  initialState,
  on(CommentsActions.loadComments, (s) => ({ ...s, loading: true, error: null })),
  on(CommentsActions.loadCommentsSuccess, (s, { postId, comments }) => ({
    ...s,
    loading: false,
    entities: { ...s.entities, [postId]: comments }
  })),
  on(CommentsActions.loadCommentsFailure, (s, { error }) => ({ ...s, loading: false, error })),
  on(CommentsActions.addCommentSuccess, (s, { comment }) => {
    const list = s.entities[comment.postId] || [];
    return {
      ...s,
      entities: { ...s.entities, [comment.postId]: [comment, ...list] }
    };
  })
);
