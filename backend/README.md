# Backend - Sistema de Gestión de Inventario

## Instalación

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Configura el archivo `.env` con la URI de MongoDB, el puerto y el secreto JWT.
3. Inicia el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

## Estructura
- `src/models/`: Modelos de datos (Usuario, Categoría, Producto, Movimiento)
- `src/controllers/`: Lógica de negocio (por implementar)
- `src/routes/`: Rutas de la API (por implementar)
- `src/middlewares/`: Middlewares (por implementar)
- `src/app.js`: Configuración principal de Express y MongoDB

## Funcionalidades (por implementar)
- CRUD de productos, categorías y movimientos
- Autenticación de usuarios (login/registro)
- API RESTful
- Control de stock y registro de historial
