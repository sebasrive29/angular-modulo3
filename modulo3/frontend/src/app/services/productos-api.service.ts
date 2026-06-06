import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { APP_CONFIG, AppConfig } from '../tokens/app.tokens';
import { DexieService } from './dexie.service';
import { ConsoleLoggerService } from './logger.service';
import { Producto, productosObtenidos, productoAgregadoDesdeApi } from '../store/productos.actions';

// Respuesta tipada de la API
interface ApiRespuesta<T> {
  ok: boolean;
  data: T;
}

// Servicio que se comunica con la API Express usando HttpClient - requisito 7
@Injectable({ providedIn: 'root' })
export class ProductosApiService {

  constructor(
    private http: HttpClient,
    private store: Store,
    private dexie: DexieService,
    private logger: ConsoleLoggerService,
    // Inyectamos la configuración via InjectionToken - requisito 3
    @Inject(APP_CONFIG) private config: AppConfig
  ) {}

  // GET a la API - obtiene todos los productos y los carga en Redux
  cargarProductos(): void {
    const url = `${this.config.apiUrl}/productos`;
    this.logger.log(`Cargando productos desde: ${url}`);

    this.http.get<ApiRespuesta<Producto[]>>(url).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          // Notificamos a Redux con los productos obtenidos
          this.store.dispatch(productosObtenidos({ productos: respuesta.data }));
          this.logger.log(`Productos cargados: ${respuesta.data.length}`);
        }
      },
      error: (err) => {
        this.logger.error(`Error al cargar productos: ${err.message}`);
      }
    });
  }

  // POST a la API - agrega producto, notifica Redux y guarda en Dexie - requisitos 7, 8, 10
  agregarProducto(nombre: string, descripcion: string): void {
    const url = `${this.config.apiUrl}/productos`;
    this.logger.log(`Enviando POST a: ${url}`);

    this.http.post<ApiRespuesta<Producto>>(url, { nombre, descripcion }).subscribe({
      next: async (respuesta) => {
        if (respuesta.ok) {
          // Cuando la API confirma el agregado, notificamos a Redux - requisito 8
          this.store.dispatch(productoAgregadoDesdeApi({ producto: respuesta.data }));
          this.logger.log(`Producto agregado en API con id: ${respuesta.data.id}`);

          // También guardamos asíncronamente en Dexie (IndexedDB) - requisito 10
          try {
            await this.dexie.agregarProductoLocal(nombre, descripcion);
            this.logger.log(`Producto también guardado en Dexie`);
          } catch (err) {
            this.logger.error(`Error al guardar en Dexie: ${err}`);
          }
        }
      },
      error: (err) => {
        this.logger.error(`Error al agregar producto: ${err.message}`);
      }
    });
  }
}
