import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductosState } from './productos.reducer';

const selectProductosState = createFeatureSelector<ProductosState>('productos');

export const selectListaProductos = createSelector(
  selectProductosState,
  (estado) => estado.lista
);
