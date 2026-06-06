import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-dark bg-dark px-4">
      <span class="navbar-brand fw-bold">🅰️ Módulo 3</span>
      <div class="ms-auto d-flex gap-3">
        <a routerLink="/home" routerLinkActive="text-warning" class="nav-link text-white">Inicio</a>
        <a routerLink="/login" routerLinkActive="text-warning" class="nav-link text-white">Login</a>
        <a routerLink="/protegida" routerLinkActive="text-warning" class="nav-link text-white">Zona Protegida</a>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
