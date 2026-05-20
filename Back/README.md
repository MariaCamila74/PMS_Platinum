# Backend (Back)

Este directorio contiene la API REST del sistema PMS, creada con C# y .NET 9.

## Archivos relevantes

- `PMS.Api.csproj` → proyecto .NET con dependencias de Dapper y Swagger.
- `Program.cs` → arranque de la API, CORS y middleware.
- `appsettings.json` → conexión a SQL Server y configuración de Kestrel.
- `Controllers/ReservationsController.cs` → endpoints para reservas.
- `Controllers/GuestsController.cs` → endpoints de ejemplo para huéspedes.
- `Data/DapperContext.cs` → fábrica de conexiones SQL.
- `Repositories/ReservationRepository.cs` → consultas Dapper.
- `Models/Reservation.cs`, `Models/Guest.cs` → entidades.

## Cómo ejecutar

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

La API debe arrancar en `http://localhost:5000`.

## Configurar base de datos

La cadena de conexión se lee desde `appsettings.json` y puede modificarse por entorno o variable de entorno:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=.;Database=PMS;Trusted_Connection=True;"
}
```

## Endpoints disponibles

- `GET /reservas`
- `POST /reservas`
- `GET /huespedes`
- `POST /huespedes`

## Nota

Asegúrate de ejecutar el script `BD/schema.sql` en SQL Server antes de arrancar el backend.
