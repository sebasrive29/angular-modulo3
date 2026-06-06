import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Guard que usa AuthService para verificar si el usuario está logueado - requisito 1
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estaLogueado()) {
    // Usuario logueado: permite el acceso a la ruta
    return true;
  }

  // Usuario no logueado: redirige al login
  console.warn('Guard: acceso denegado, redirigiendo a /login');
  router.navigate(['/login']);
  return false;
};
