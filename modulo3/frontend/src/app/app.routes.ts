import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { ProtegidaComponent } from './pages/protegida/protegida.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Ruta pública de inicio
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },

  // Ruta de login (pública)
  { path: 'login', component: LoginComponent },

  // Ruta protegida por authGuard - requisito 2
  // canActivate usa el Guard que consulta al AuthService
  { path: 'protegida', component: ProtegidaComponent, canActivate: [authGuard] },

  { path: '**', redirectTo: 'home' }
];
