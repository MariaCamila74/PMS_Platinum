PMS Proyecto

Estructura del entregable

```
/Front   -> Frontend (React + Vite)
/Back    -> Backend (.NET 9 Web API + Dapper)
/BD      -> Script DDL de la base de datos
```

## Descripci�n general

Este repositorio contiene una aplicación PMS que gestiona reservas, habitaciones, facturaci�n y caja diaria.

- `Front/`: aplicaci�n web React con estado local y conexi�n opcional a la API REST.
- `Back/`: API REST en C# (.NET 9) usando Dapper para persistir reservas.
- `BD/schema.sql`: creaci�n de tablas SQL Server para la base de datos del sistema.

## Requisitos previos

- Node.js y npm
- .NET SDK 9
- SQL Server o SQL Server Express
- Un editor de c�digo como Visual Studio Code

## Paso a paso para probar toda la app

### 1. Preparar la base de datos

1. Abrir SQL Server Management Studio o Azure Data Studio.
2. Crear la base de datos `PMS`.
3. Ejecutar el script `BD/schema.sql`.

### 2. Iniciar el backend

1. Abrir terminal en `Back/src/PMS.Api`.
2. Restaurar paquetes:

```powershell
cd Back\src\PMS.Api
dotnet restore
```

3. Ejecutar la API:

```powershell
dotnet run
```

La API escuchar� en `http://localhost:5000`.

### 3. Iniciar el frontend

1. Abrir terminal en `Front`.
2. Instalar dependencias:

```powershell
cd Front
npm install
```

3. Ejecutar el servidor de desarrollo:

```powershell
cmd /c "npm run dev"
```

4. Abrir el navegador en la URL que indique Vite, normalmente `http://localhost:5173`.

### 4. Probar la aplicaci�n

1. Iniciar sesi�n con:
   - Usuario: `admin@hotelpms.com`
   - Contrase�a: `1234`
2. Crear una reserva desde el tablero.
3. Verificar que el backend reciba la solicitud `POST /reservas`.
4. Si el backend no est� disponible, el frontend guardar� la reserva en `localStorage`.

## Notas importantes

- El backend est� configurado para permitir CORS desde `http://localhost:5173`.
- El frontend usa la variable `VITE_API_URL` definida en `Front/.env`.
- Si cambia el puerto del backend, actualiza `Front/.env`.

## Comprobaciones

- Backend: `dotnet build` en `Back/src/PMS.Api`
- Frontend: `cmd /c "npm run build"` en `Front`

Si necesitas, tambi�n puedo agregar endpoints adicionales a la API para hu�spedes, facturas y movimientos.
