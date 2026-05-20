# Front

Este directorio es el frontend de la aplicación PMS.

## Cómo ejecutar

1. Desde la raíz del proyecto:

```powershell
cd Front
```

2. Instalar dependencias:

```powershell
npm install
```

3. Ejecutar en modo desarrollo:

```powershell
cmd /c "npm run dev"
```

4. Abrir la URL que indique Vite, normalmente `http://localhost:5173`.

## Configuración de conexión con backend

El frontend lee la URL de la API desde `Front/.env`:

```text
VITE_API_URL=http://localhost:5000
```

Si el backend usa otro host o puerto, actualiza esa variable.

## Qué probar

- Inicio de sesión con `admin@hotelpms.com` / `1234`
- Creación de reservas en el modal
- Carga de datos iniciales de reservas desde `GET /reservas`
- Registro de movimientos y facturas

## Notas

Si no quieres usar el backend, la app también funciona en modo local con `localStorage`.
