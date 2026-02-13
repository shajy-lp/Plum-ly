import { ApplicationConfig, provideZoneChangeDetection, isDevMode, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { AuthEffects } from './store/auth.effects';
import { reducers } from './store/app.state';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { AuthInitService } from './authInit.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideStore(reducers),
    provideEffects([AuthEffects]),
    provideStoreDevtools({ 
      maxAge: 25, 
      logOnly: !isDevMode(),
      connectInZone: true
    }),
    {
      provide: APP_INITIALIZER,
      useFactory: (authInit: AuthInitService) => () => authInit.init(),
      deps: [AuthInitService],
      multi: true
    }
  ]
};