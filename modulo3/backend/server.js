const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Array en memoria que almacena los elementos - requisito 6
let productos = [
  { id: 1, nombre: 'Teclado mecánico', descripcion: 'Teclado con switches Cherry MX' },
  { id: 2, nombre: 'Monitor ultrawide', descripcion: '34 pulgadas 144Hz' },
  { id: 3, nombre: 'Mouse inalámbrico', descripcion: 'Logitech MX Master 3' }
];

// Contador para generar IDs únicos
let contadorId = 3;

// GET /api/productos - retorna el array completo - requisito 6
app.get('/api/productos', (req, res) => {
  console.log('GET /api/productos - retornando', productos.length, 'elementos');
  res.json({ ok: true, data: productos });
});

// POST /api/productos - recibe JSON y agrega al array - requisito 6
app.post('/api/productos', (req, res) => {
  const { nombre, descripcion } = req.body;

  // Validación básica
  if (!nombre || !descripcion) {
    return res.status(400).json({ ok: false, mensaje: 'nombre y descripcion son requeridos' });
  }

  contadorId++;
  const nuevoProducto = { id: contadorId, nombre, descripcion };
  productos.push(nuevoProducto);

  console.log('POST /api/productos - agregado:', nuevoProducto);
  res.status(201).json({ ok: true, data: nuevoProducto });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
