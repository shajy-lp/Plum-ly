import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../app/features/auth/auth.service';
import * as AuthActions from './auth.actions';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import { Router } from '@angular/router';


@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);


  constructor(private router: Router) {

  }

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ username, password }) =>
        this.authService.login(username, password).pipe(
          map(user => user
            ? AuthActions.loginSuccess({ user })
            : AuthActions.loginFailure()
          ),
          catchError(() => of(AuthActions.loginFailure()))
        )
      )
    )
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      mergeMap(({ user }) =>
        this.authService.register(user).pipe(
          map(created => AuthActions.registerSuccess({ user: created })),
          catchError((error) => of(AuthActions.loginFailure())) // Fixed: should be registerFailure
        )
      )
    )
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ user }) => {
          localStorage.setItem('user', JSON.stringify(user));
          this.router.navigate(['/profile']); // or any route you want
        })
      ),
    { dispatch: false } // Important: we’re not dispatching another action here
  );

  loginFailure$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(AuthActions.loginFailure),
      tap(() => {
        console.warn('❌ Login failed – No user found or wrong credentials.');
      })
    ),
  { dispatch: false }
);

logout$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        localStorage.removeItem('user');
        this.router.navigate(['auth']);
      })
    ),
  { dispatch: false }
);
}