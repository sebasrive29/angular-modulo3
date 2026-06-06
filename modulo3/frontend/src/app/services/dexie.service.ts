import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';

// Interfaz de la entidad que persiste en IndexedDB
export interface ProductoLocal {
  id?: number;
  nombre: string;
  descripcion: string;
  fechaGuardado: string;
}

// Clase que extiende Dexie para definir la base de datos local - requisito 9
@Injectable({ providedIn: 'root' })
export class DexieService extends Dexie {

  // Tabla de productos en IndexedDB - requisito 9
  productos!: Table<ProductoLocal, number>;

  constructor() {
    super('ModuloTresDB');

    // Definimos el esquema de la base de datos con la entidad productos
    this.version(1).stores({
      productos: '++id, nombre, descripcion, fechaGuardado'
    });
  }

  // Agrega un producto a la base de datos local Dexie - requisito 10
  async agregarProductoLocal(nombre: string, descripcion: string): Promise<number> {
    const id = await this.productos.add({
      nombre,
      descripcion,
      fechaGuardado: new Date().toISOString()
    });
    console.log('Dexie: producto guardado localmente con id', id);
    return id as number;
  }

  // Obtiene todos los productos guardados localmente
  async obtenerProductosLocales(): Promise<ProductoLocal[]> {
    return await this.productos.toArray();
  }
}
