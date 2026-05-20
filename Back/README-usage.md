# Uso rápido del Backend (Back/src/PMS.Api)

1. Desde PowerShell (Windows) o bash:

```powershell
cd Back\src\PMS.Api
dotnet restore
dotnet run
```

2. Configura la cadena de conexión en `appsettings.json` o como variable de entorno `ConnectionStrings__DefaultConnection`.

3. Endpoints expuestos (ejemplos):
- `GET /reservas` → obtiene reservas
- `POST /reservas` → crea nueva reserva (body JSON con campos de `Reservation`)
- `GET /huespedes` → lista de huéspedes (mock)
- `POST /huespedes` → crear huésped (mock)

4. Para usar Dapper asegúrate de tener SQL Server disponible y ejecutar el script `BD/schema.sql`.
