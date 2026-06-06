import { Injectable } from '@angular/core';

// Interfaz / clase abstracta base - requisito 4: useClass la vincula a una clase concreta
@Injectable()
export abstract class NotificacionService {
  abstract mostrar(mensaje: string, tipo: 'exito' | 'error' | 'info'): void;
}

// Clase concreta que implementa la interfaz - requisito 4
@Injectable({ providedIn: 'root' })
export class AlertNotificacionService extends NotificacionService {
  mostrar(mensaje: string, tipo: 'exito' | 'error' | 'info'): void {
    const prefijo = tipo === 'exito' ? '✅' : tipo === 'error' ? '❌' : 'ℹ️';
    // En una app real podría ser un toast, aquí usamos console + alert breve
    console.log(`${prefijo} Notificación [${tipo.toUpperCase()}]: ${mensaje}`);
  }
}
