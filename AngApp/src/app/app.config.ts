import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withPreloading } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withXsrfConfiguration } from '@angular/common/http';
import { MyErrorHandler } from './my-error-handler';
import { MyPreloadStrategy } from './my-preloading-strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: ErrorHandler, useClass: MyErrorHandler },
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withPreloading(MyPreloadStrategy)),
    provideClientHydration(),
    provideHttpClient(
      //withInterceptors([authInterceptor]),
      withXsrfConfiguration({
        cookieName: "XSRF-TOKEN",
        headerName: "X-CSRF-TOKEN"
      }),
    ),
  ]
};
