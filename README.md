# TechStore

## 1. Descripción del proyecto
TechStore es un sistema web de ventas para registrar usuarios, productos, clientes, ventas, tickets imprimibles, historial y reportes de negocio.

## 2. Tecnologías utilizadas
Backend: Node.js 18+, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs, dotenv y cors. Frontend: React 18, Create React App, React Router DOM v6, Axios, Bootstrap 5, Chart.js y react-chartjs-2.

## 3. Requisitos previos
- Node.js v18+
- npm v9+
- Cuenta en MongoDB Atlas
- Cuenta en GitHub
- Cuenta en Render
- Cuenta en Vercel

## 4. Instalación local
```bash
git clone https://github.com/TU_USUARIO/techstore.git
cd techstore
cd backend
npm install
cp .env.example .env
node scripts/seedDatabase.js
npm run dev
cd ../frontend
npm install
cp .env.example .env
npm start
```

## 5. Cómo obtener el connection string de MongoDB Atlas
Crea una cuenta en MongoDB Atlas, crea un cluster M0 gratuito, crea un usuario en Database Access, agrega la IP `0.0.0.0/0` en Network Access, abre Connect → Drivers, copia el connection string y reemplaza `<password>` por la contraseña del usuario.

## 6. Despliegue del backend en Render
Sube el repositorio a GitHub. En Render crea un Web Service con Root Directory `backend`, Runtime Node, Build Command `npm install` y Start Command `node server.js`. Agrega `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production` y `FRONTEND_URL` con la URL de Vercel.

## 7. Despliegue del frontend en Vercel
Importa el repositorio en Vercel, selecciona Root Directory `frontend`, Framework Preset Create React App y agrega `REACT_APP_API_URL=https://TU_URL_DE_RENDER.onrender.com/api`.

## 8. Qué archivos modificar antes de desplegar
| Archivo | Variable | Qué poner |
|---|---|---|
| `backend/.env` | `MONGODB_URI` | Connection string de Atlas |
| `backend/.env` | `JWT_SECRET` | Secreto aleatorio de mínimo 32 caracteres |
| `backend/.env` | `FRONTEND_URL` | URL del frontend |
| `frontend/.env` | `REACT_APP_API_URL` | URL del backend + `/api` |
| Render | `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV`, `FRONTEND_URL` | Valores de producción |
| Vercel | `REACT_APP_API_URL` | URL de Render + `/api` |

## 9. Credenciales de prueba
```txt
Admin:    admin@techstore.com    / admin123
Vendedor: vendedor@techstore.com / vendedor123
```

## 10. Estructura del proyecto
El proyecto contiene `backend/` con configuración, modelos, middleware, rutas, script de seed y servidor; y `frontend/` con componentes, contexto, páginas, servicios, estilos y configuración.

## 11. Endpoints de la API
| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Registrar usuario | No |
| POST | `/api/auth/login` | Login con JWT | No |
| GET | `/api/auth/me` | Usuario actual | Sí |
| GET | `/api/productos` | Listar productos | Sí |
| GET | `/api/productos/:id` | Obtener producto | Sí |
| POST | `/api/productos` | Crear producto | Sí |
| PUT | `/api/productos/:id` | Actualizar producto | Sí |
| DELETE | `/api/productos/:id` | Soft delete producto | Sí |
| GET | `/api/productos/stock-bajo` | Stock menor a 5 | Sí |
| GET | `/api/clientes` | Listar clientes | Sí |
| GET | `/api/clientes/:id` | Obtener cliente | Sí |
| POST | `/api/clientes` | Crear cliente | Sí |
| PUT | `/api/clientes/:id` | Actualizar cliente | Sí |
| GET | `/api/ventas` | Listar ventas | Sí |
| GET | `/api/ventas/:id` | Detalle de venta | Sí |
| POST | `/api/ventas` | Crear venta | Sí |
| PATCH | `/api/ventas/:id/cancelar` | Cancelar venta | Sí |
| GET | `/api/reportes/total-vendido` | Total vendido | Sí |
| GET | `/api/reportes/productos-mas-vendidos` | Top 10 productos | Sí |
| GET | `/api/reportes/ventas-por-fecha` | Ventas por día | Sí |
| GET | `/api/reportes/inventario` | Inventario | Sí |
| GET | `/api/reportes/ventas-mayores` | Ventas mayores a $10,000 | Sí |
