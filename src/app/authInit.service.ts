import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Store } from '@ngrx/store';
import * as AuthActions from './store/auth.actions';
import { User } from '../app/core/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthInitService {
  private platformId = inject(PLATFORM_ID);

  constructor(private store: Store) {}

  init() {
    // ✅ only run in browser (avoid SSR crash)
    if (isPlatformBrowser(this.platformId)) {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user: User = JSON.parse(storedUser);
        this.store.dispatch(AuthActions.loginSuccess({ user }));
      }
    }
  }
}
