import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { productosReducer } from './store/productos.reducer';
import { APP_CONFIG, appConfigValue } from './tokens/app.tokens';
import { NotificacionService, AlertNotificacionService } from './services/notificacion.service';
import { LoggerService, ConsoleLoggerService, AppLoggerService } from './services/logger.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ productos: productosReducer }),
    provideHttpClient(),

    // Requisito 3: inyección de InjectionToken propio con useValue
    { provide: APP_CONFIG, useValue: appConfigValue },

    // Requisito 4: useClass — vincula la clase abstracta NotificacionService
    // a la clase concreta AlertNotificacionService
    { provide: NotificacionService, useClass: AlertNotificacionService },

    // Requisito 5: useExisting — vincula LoggerService (X) a la instancia existente
    // de AppLoggerService (Y), donde ambas heredan de la misma clase base LoggerService (Z)
    // useExisting reutiliza la instancia ya creada, no crea una nueva
    AppLoggerService,
    { provide: LoggerService, useExisting: AppLoggerService }
  ]
};
