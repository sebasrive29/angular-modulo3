# Angular Módulo 3 - Guards, DI Avanzada, HTTP, Redux y Dexie

Proyecto del módulo 3: dos partes, backend Express + frontend Angular 17.

## Requisitos cubiertos

1. ✅ `authGuard` usa `AuthService.estaLogueado()` para verificar sesión → `guards/auth.guard.ts`
2. ✅ Ruta `/protegida` tiene `canActivate: [authGuard]` → `app.routes.ts`
3. ✅ `APP_CONFIG` es un `InjectionToken<AppConfig>` inyectado con `useValue` → `tokens/app.tokens.ts`
4. ✅ `useClass`: `NotificacionService` (abstracta) → `AlertNotificacionService` (concreta) → `app.config.ts`
5. ✅ `useExisting`: `LoggerService` (X) → `AppLoggerService` (Y), ambas extienden `LoggerService` (Z) → `app.config.ts`
6. ✅ API Express con array en memoria, `GET /api/productos` y `POST /api/productos` → `backend/server.js`
7. ✅ `ProductosApiService` usa `HttpClient` para GET y POST → `services/productos-api.service.ts`
8. ✅ Cuando el POST retorna éxito, despacha `productoAgregadoDesdeApi` al store Redux → mismo servicio
9. ✅ `DexieService` extiende `Dexie` con tabla `productos` e inyectada en `ProtegidaComponent`
10. ✅ Después del POST exitoso, el servicio llama `dexie.agregarProductoLocal()` asíncronamente

## Estructura

```
modulo3/
├── backend/
│   ├── package.json
│   └── server.js           → API Express (requisito 6)
└── frontend/
    └── src/app/
        ├── guards/
        │   └── auth.guard.ts            → canActivate con AuthService (req. 1, 2)
        ├── tokens/
        │   └── app.tokens.ts            → InjectionToken APP_CONFIG (req. 3)
        ├── services/
        │   ├── auth.service.ts          → manejo de sesión
        │   ├── logger.service.ts        → LoggerService Z, ConsoleLogger X, AppLogger Y (req. 5)
        │   ├── notificacion.service.ts  → abstracta + concreta para useClass (req. 4)
        │   ├── dexie.service.ts         → IndexedDB con Dexie (req. 9, 10)
        │   └── productos-api.service.ts → HTTP + Redux + Dexie (req. 7, 8, 10)
        ├── store/
        │   ├── productos.actions.ts
        │   ├── productos.reducer.ts
        │   └── productos.selectors.ts
        ├── pages/
        │   ├── home/
        │   ├── login/
        │   └── protegida/               → protegida por Guard (req. 2)
        ├── app.config.ts               → providers con useClass y useExisting (req. 3, 4, 5)
        └── app.routes.ts               → canActivate: [authGuard] (req. 2)
```

## Instalación y ejecución

### Backend
```bash
cd backend
npm install
node server.js
# corre en http://localhost:3000
```

### Frontend (en otra terminal)
```bash
cd frontend
npm install
ng serve
# corre en http://localhost:4200
```

### Credenciales de demo
- Usuario: `admin`
- Contraseña: `1234`
