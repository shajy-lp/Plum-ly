import { createAction, props } from '@ngrx/store';
import { User } from '../core/models/user.model';

export const login = createAction('[Auth] Login', props<{ username: string; password: string }>());
export const loginSuccess = createAction('[Auth] Login Success', props<{ user: User }>());
export const loginFailure = createAction('[Auth] Login Failure');

export const register = createAction('[Auth] Register', props<{ user: User }>());
export const registerSuccess = createAction('[Auth] Register Success', props<{ user: User }>());
export const logout = createAction('[Auth] Logout');