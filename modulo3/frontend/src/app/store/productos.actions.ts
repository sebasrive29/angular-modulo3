import { createAction, props } from '@ngrx/store';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
}

// Action para cargar productos desde la API
export const cargarProductos = createAction('[Productos] Cargar Productos');

// Action despachada cuando la API retorna los productos
export const productosObtenidos = createAction(
  '[Productos] Productos Obtenidos',
  props<{ productos: Producto[] }>()
);

// Action despachada cuando la API confirma el agregado exitoso - requisito 8
export const productoAgregadoDesdeApi = createAction(
  '[Productos] Producto Agregado Desde API',
  props<{ producto: Producto }>()
);

// Action para indicar error
export const errorApi = createAction(
  '[Productos] Error API',
  props<{ mensaje: string }>()
);
