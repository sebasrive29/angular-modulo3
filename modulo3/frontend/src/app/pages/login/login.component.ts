import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

// Página de login: sin Guard, accesible por todos
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  template: `
    <div class="container d-flex justify-content-center align-items-center" style="min-height: 80vh">
      <div class="card shadow" style="width: 380px">
        <div class="card-header bg-primary text-white text-center">
          <h4 class="mb-0">🔐 Iniciar sesión</h4>
        </div>
        <div class="card-body">

          <div class="mb-3">
            <label class="form-label">Usuario</label>
            <input type="text" class="form-control" [(ngModel)]="usuario" placeholder="admin" />
          </div>

          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input type="password" class="form-control" [(ngModel)]="password" placeholder="1234" />
          </div>

          <div *ngIf="errorMensaje" class="alert alert-danger py-2">
            {{ errorMensaje }}
          </div>

          <button class="btn btn-primary w-100" (click)="iniciarSesion()">
            Ingresar
          </button>

          <p class="text-muted text-center mt-3 small">
            Credenciales demo: <strong>admin / 1234</strong>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  usuario = '';
  password = '';
  errorMensaje = '';

  constructor(private auth: AuthService, private router: Router) {}

  iniciarSesion(): void {
    const exito = this.auth.login(this.usuario, this.password);
    if (exito) {
      this.router.navigate(['/protegida']);
    } else {
      this.errorMensaje = 'Usuario o contraseña incorrectos.';
    }
  }
}
