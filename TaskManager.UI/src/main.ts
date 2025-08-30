import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { jwtInterceptor } from './app/core/services/jwt-interceptor.service';

/*
 * Punto de entrada de la aplicación Angular. Utiliza el API de bootstrap
 * simplificado introducido en Angular 16+ en lugar de NgModule para
 * aplicaciones pequeñas. Se registran los interceptores de HTTP y las
 * rutas de la aplicación.
 */
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([jwtInterceptor])),
    provideAnimations()
  ]
}).catch(err => console.error(err));