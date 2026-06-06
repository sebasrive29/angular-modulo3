import { Injectable } from '@angular/core';

// Servicio de autenticación - usado por el Guard para verificar si el usuario está logueado
// requisitos 1 y 2
@Injectable({ providedIn: 'root' })
export class AuthService {

  // Estado de sesión en memoria
  private usuarioLogueado: boolean = false;
  private nombreUsuario: string = '';

  // Verifica si hay sesión activa - requisito 1
  estaLogueado(): boolean {
    return this.usuarioLogueado;
  }

  // Nombre del usuario actual
  getUsuario(): string {
    return this.nombreUsuario;
  }

  // Simula el login (sin backend real de auth)
  login(usuario: string, password: string): boolean {
    // Credenciales hardcodeadas para demo del curso
    if (usuario === 'admin' && password === '1234') {
      this.usuarioLogueado = true;
      this.nombreUsuario = usuario;
      return true;
    }
    return false;
  }

  // Cierra la sesión
  logout(): void {
    this.usuarioLogueado = false;
    this.nombreUsuario = '';
  }
}
