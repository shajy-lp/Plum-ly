import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { User } from '../core/models/user.model';
const isBrowser = typeof window !== 'undefined';
const storedUser = isBrowser ? localStorage.getItem('user') : null;
export interface AuthState {
  user: User | null;
  error: boolean;
}

export const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  error: false
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.loginSuccess, (state, { user }) => ({ ...state, user, error: false })),
  on(AuthActions.loginFailure, (state) => ({ ...state, error: true })),
  on(AuthActions.logout, (state) => ({
  ...state,
  user: null,
  error: false
}))
);