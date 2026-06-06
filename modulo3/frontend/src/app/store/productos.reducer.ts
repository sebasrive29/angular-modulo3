import { createReducer, on } from '@ngrx/store';
import { Producto, productosObtenidos, productoAgregadoDesdeApi } from './productos.actions';

export interface ProductosState {
  lista: Producto[];
  cargando: boolean;
  error: string | null;
}

const estadoInicial: ProductosState = {
  lista: [],
  cargando: false,
  error: null
};

export const productosReducer = createReducer(
  estadoInicial,

  // Reemplaza la lista completa con los datos de la API
  on(productosObtenidos, (estado, { productos }) => ({
    ...estado,
    lista: productos,
    cargando: false
  })),

  // Agrega el nuevo producto notificado por el servicio HTTP - requisito 8
  on(productoAgregadoDesdeApi, (estado, { producto }) => ({
    ...estado,
    lista: [...estado.lista, producto]
  }))
);
