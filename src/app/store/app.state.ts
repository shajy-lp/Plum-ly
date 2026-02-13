import { signal } from '@angular/core';
import { User } from '../core/models/user.model';
import { Post } from '../core/models/post.model';
import { ActionReducerMap } from '@ngrx/store';
import { authReducer, AuthState } from './auth.reducer';

export interface AppState {
  user: User | null;
  posts: Post[];
}

export interface RootState {
  auth: AuthState;
}

export const appState = signal<AppState>({
  user: null,
  posts: []
});

export const reducers: ActionReducerMap<RootState> = {
  auth: authReducer
};