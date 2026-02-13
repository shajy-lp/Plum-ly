import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { ɵSERVER_CONTEXT } from '@angular/platform-server';
import { mergeApplicationConfig } from '@angular/core';

export default function bootstrap(context: any) {
  const serverConfig = mergeApplicationConfig(appConfig, {
    providers: [{ provide: ɵSERVER_CONTEXT, useValue: 'ssr' }],
  });
  

  return bootstrapApplication(App, serverConfig, context);
}