import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, tap } from 'rxjs';
import { User } from '../../core/models/user.model';

export const authGuard: CanActivateFn = () => {
  const store = inject(Store<{ auth: { user: User | null } }>);
  const router = inject(Router);

  return store.select('auth').pipe(
    map(authState => !!authState?.user), // ✅ checks if logged in
    tap(isLoggedIn => {
      // only redirect on browser (avoid SSR crash)
      if (!isLoggedIn ) {
        router.navigate(['/auth']); // ✅ send to login page
      }
    })
  );
};
