import { Injectable } from '@angular/core';

// Clase base abstracta Z - ambas clases hijas heredan de ella
// Usada para demostrar useExisting - requisito 5
@Injectable()
export abstract class LoggerService {
  abstract log(mensaje: string): void;
  abstract error(mensaje: string): void;
}

// Clase X: implementación concreta de LoggerService
@Injectable({ providedIn: 'root' })
export class ConsoleLoggerService extends LoggerService {
  log(mensaje: string): void {
    console.log(`[LOG] ${new Date().toISOString()} - ${mensaje}`);
  }
  error(mensaje: string): void {
    console.error(`[ERROR] ${new Date().toISOString()} - ${mensaje}`);
  }
}

// Clase Y: otra implementación compatible porque también extiende LoggerService (Z)
// useExisting vinculará LoggerService → ConsoleLoggerService reutilizando la misma instancia
@Injectable({ providedIn: 'root' })
export class AppLoggerService extends LoggerService {
  log(mensaje: string): void {
    console.log(`%c[APP] ${mensaje}`, 'color: #4CAF50; font-weight: bold');
  }
  error(mensaje: string): void {
    console.error(`%c[APP-ERROR] ${mensaje}`, 'color: #f44336; font-weight: bold');
  }
}
