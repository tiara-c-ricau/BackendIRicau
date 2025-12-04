# Ecommerce Server - API Products & Carts

Servidor Node + Express que expone endpoints para manejar productos y carritos, con persistencia en archivos JSON.

## Requisitos
- Node >= 16
- npm

## Instalación
1. Clonar repo
2. `npm install`
3. `npm run dev` (requiere `nodemon`) o `npm start`

Servidor escucha en `http://localhost:8080`.

## Endpoints

### Productos (prefijo `/api/products`)
- `GET /api/products/` -> listar todos los productos.
- `GET /api/products/:pid` -> obtener producto por id.
- `POST /api/products/` -> crear producto. Body JSON:
  ```json
  {
    "title":"Nombre",
    "description":"... ",
    "code":"ABC123",
    "price": 100,
    "status": true,
    "stock": 10,
    "category": "ropa",
    "thumbnails": ["ruta1.jpg"]
  }
