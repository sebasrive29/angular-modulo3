import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Producto } from '../../store/productos.actions';
import { selectListaProductos } from '../../store/productos.selectors';
import { ProductosApiService } from '../../services/productos-api.service';
import { AuthService } from '../../services/auth.service';
import { DexieService, ProductoLocal } from '../../services/dexie.service';
import { NotificacionService } from '../../services/notificacion.service';

// Página protegida por authGuard - requisito 2
// Solo accesible si el usuario está logueado
@Component({
  selector: 'app-protegida',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, FormsModule],
  template: `
    <div class="container py-4">

      <!-- Header con info del usuario -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>🔒 Zona Protegida — Productos</h2>
        <div class="d-flex align-items-center gap-3">
          <span class="badge bg-success">👤 {{ usuario }}</span>
          <button class="btn btn-sm btn-outline-danger" (click)="cerrarSesion()">Cerrar sesión</button>
        </div>
      </div>

      <div class="row">

        <!-- Formulario para agregar producto -->
        <div class="col-md-4 mb-4">
          <div class="card shadow-sm">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">➕ Nuevo producto</h5>
            </div>
            <div class="card-body">
              <div class="mb-3">
                <label class="form-label">Nombre</label>
                <input type="text" class="form-control" [(ngModel)]="nuevoNombre" placeholder="Nombre del producto" />
              </div>
              <div class="mb-3">
                <label class="form-label">Descripción</label>
                <input type="text" class="form-control" [(ngModel)]="nuevaDescripcion" placeholder="Descripción breve" />
              </div>
              <button class="btn btn-success w-100" (click)="agregarProducto()">
                Agregar a la API
              </button>
            </div>
          </div>

          <!-- Productos guardados en Dexie -->
          <div class="card shadow-sm mt-3">
            <div class="card-header bg-warning text-dark">
              <h6 class="mb-0">💾 Caché local (Dexie)</h6>
            </div>
            <div class="card-body p-2">
              <div *ngIf="productosLocales.length === 0" class="text-muted small text-center py-2">
                Sin datos locales
              </div>
              <div *ngFor="let p of productosLocales" class="border-bottom py-1 px-2">
                <small><strong>{{ p.nombre }}</strong></small><br>
                <small class="text-muted">{{ p.fechaGuardado | slice:0:10 }}</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Listado desde Redux (fuente: API) -->
        <div class="col-md-8">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white d-flex justify-content-between">
              <h5 class="mb-0">📋 Productos (desde Redux ← API)</h5>
              <button class="btn btn-sm btn-light" (click)="recargar()">🔄 Recargar</button>
            </div>
            <div class="card-body p-0">
              <div *ngIf="(productos$ | async) as lista">
                <p *ngIf="lista.length === 0" class="text-muted text-center py-4">
                  No hay productos. Inicia el backend con <code>node server.js</code>
                </p>
                <div *ngFor="let p of lista" class="border-bottom p-3 d-flex justify-content-between">
                  <div>
                    <strong>{{ p.nombre }}</strong>
                    <br><small class="text-muted">{{ p.descripcion }}</small>
                  </div>
                  <span class="badge bg-secondary align-self-center">#{{ p.id }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `
})
export class ProtegidaComponent implements OnInit {

  productos$!: Observable<Producto[]>;
  productosLocales: ProductoLocal[] = [];
  nuevoNombre = '';
  nuevaDescripcion = '';
  usuario = '';

  constructor(
    private store: Store,
    private apiService: ProductosApiService,
    private authService: AuthService,
    private dexie: DexieService,
    // useClass: inyectamos NotificacionService (interfaz) → AlertNotificacionService (concreta) - requisito 4
    private notificaciones: NotificacionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();
    this.productos$ = this.store.select(selectListaProductos);
    this.apiService.cargarProductos();
    this.cargarDexie();
  }

  async cargarDexie(): Promise<void> {
    this.productosLocales = await this.dexie.obtenerProductosLocales();
  }

  agregarProducto(): void {
    if (!this.nuevoNombre.trim() || !this.nuevaDescripcion.trim()) {
      this.notificaciones.mostrar('Completá ambos campos', 'error');
      return;
    }
    // El servicio hace POST, notifica Redux y guarda en Dexie
    this.apiService.agregarProducto(this.nuevoNombre.trim(), this.nuevaDescripcion.trim());
    this.nuevoNombre = '';
    this.nuevaDescripcion = '';
    // Recargamos Dexie después de un breve delay para mostrar el nuevo registro
    setTimeout(() => this.cargarDexie(), 500);
  }

  recargar(): void {
    this.apiService.cargarProductos();
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
