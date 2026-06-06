import { InjectionToken } from '@angular/core';

// Interfaz de configuración de la app
export interface AppConfig {
  apiUrl: string;
  appNombre: string;
  version: string;
}

// InjectionToken propio para inyectar la configuración como dependencia - requisito 3
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');

// Valor concreto de la configuración
export const appConfigValue: AppConfig = {
  apiUrl: 'http://localhost:3000/api',
  appNombre: 'Módulo 3 - Angular Avanzado',
  version: '1.0.0'
};
