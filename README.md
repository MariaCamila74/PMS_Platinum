# PMS Platinum

Aplicación de gestión hotelera con frontend en React/Vite y backend en ASP.NET Core.

## Descripción

Este repositorio contiene:

- `Back/src/PMS.Api`: API REST en ASP.NET Core 9 usando Dapper y SQL Server.
- `Front`: aplicación web en React + Vite para la interfaz de usuario.
- `BD/schema.sql`: esquema de base de datos y datos iniciales.

## Características principales

- Gestión de propiedades y habitaciones
- Persistencia real de propiedades y reservas en SQL Server
- Usuarios y roles con un usuario administrador predefinido
- Plan de ocupación conectado a habitaciones reales
- CRUD de huéspedes, reservas, facturas y pagos

## Estructura del proyecto

- `Back/src/PMS.Api`
  - Controladores: `Controllers/`
  - Repositorios: `Repositories/`
  - Modelos: `Models/`
  - Configuración Dapper: `Data/DapperContext.cs`
- `Front`
  - Componentes React: `src/components/`
  - Páginas: `src/pages/`
  - Configuración Vite: `vite.config.js`
- `BD/schema.sql`
  - Crea tablas principales y datos iniciales, incluido el usuario admin.

## Requisitos

- .NET 9 SDK
- Node.js 18+ y npm
- SQL Server (o compatible)

## Arranque rápido

### 1. Preparar la base de datos

Ejecuta `BD/schema.sql` en tu SQL Server para crear las tablas y el usuario por defecto.

### 2. Iniciar el backend

```powershell
cd Back\src\PMS.Api
dotnet run
```

El backend se expone normalmente en `http://localhost:5000`.

### 3. Iniciar el frontend

```powershell
cd Front
npm install
npm run dev
```

Abre la URL que indique Vite, normalmente `http://localhost:5173`.

## Configuración de conexión

- Backend: ajusta la cadena `DefaultConnection` en `Back/src/PMS.Api/appsettings.json`.
- Frontend: puedes usar `Front/.env` con:

```text
VITE_API_URL=http://localhost:5000
```

## Credenciales por defecto

- Email: `admin@pms.com`
- Password: `admin123`

## APIs importantes

- `GET /propiedades`
- `POST /propiedades`
- `PUT /propiedades/{id}`
- `GET /habitaciones?idPropiedad={id}`
- `POST /habitaciones`
- `GET /usuarios`
- `POST /usuarios`

## Notas

- El frontend admite un modo de fallback local si el backend no está disponible.
- El proyecto ya incluye persistencia de propiedades y habitaciones con los campos directos `Nombre`, `Tipo`, `Capacidad` y `Precio`.

## Mantenimiento

- Para agregar nuevas entidades, actualiza primero `BD/schema.sql` y luego los modelos/repositorios en `Back`.
- Si cambias rutas de API, ajusta `Front/src/App.jsx` y los componentes correspondientes.
