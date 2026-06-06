import { Component, Inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_CONFIG, AppConfig } from '../../tokens/app.tokens';

// Página pública de inicio - muestra info de configuración inyectada
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container py-5 text-center">
      <div class="card shadow mx-auto" style="max-width: 500px">
        <div class="card-body">
          <h2>🏠 Inicio</h2>
          <p class="text-muted">{{ config.appNombre }}</p>
          <p class="badge bg-secondary">v{{ config.version }}</p>
          <hr>
          <a routerLink="/login" class="btn btn-primary me-2">Ir al Login</a>
          <a routerLink="/protegida" class="btn btn-outline-danger">Zona Protegida</a>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {
  // Inyectamos la configuración con el InjectionToken - requisito 3
  constructor(@Inject(APP_CONFIG) public config: AppConfig) {}
}
