import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { AuthInitService } from './app/authInit.service';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

  export function initAuth(authInit: AuthInitService) {
  return () => authInit.init(); // returns a Promise, so router waits
}