# 🔍 Guía: Verificar que el Backend está Recibiendo Datos

## 1. **Swagger UI (Recomendado)**
La forma más fácil es usar la interfaz Swagger del backend.

### Pasos:
1. Asegúrate que el backend está corriendo:
   ```powershell
   cd Back\src\PMS.Api
   dotnet run
   ```

2. Abre tu navegador en: **http://localhost:5000/swagger**

3. En Swagger, busca el endpoint `POST /reservas`

4. Haz clic en **"Try it out"**

5. En el recuadro de `Request body`, copia y pega este JSON de prueba:
   ```json
   {
     "cliente": "Juan Pérez Test",
     "email": "juan@test.com",
     "telefono": "3001234567",
     "habs": "101",
     "noches": 3,
     "adultos": 2,
     "menores": 1,
     "precioNoche": 150000,
     "total": 450000,
     "checkIn": "2026-04-24",
     "checkOut": "2026-04-27",
     "fechaRegistro": "2026-04-20T15:30:00Z"
   }
   ```

6. Haz clic en **"Execute"**

7. **Resultado esperado**: Deberías ver un código `201 Created` y la reserva devuelta con su ID.

---

## 2. **Ver Datos en la Base de Datos**
Para confirmar que los datos fueron guardados en SQL Server:

### SQL Server Management Studio (SSMS):
```sql
SELECT * FROM Reservas
ORDER BY FechaRegistro DESC
```

### O con sqlcmd desde terminal:
```powershell
sqlcmd -S localhost -U sa -P "TuPassword123" -d PMS_DB -Q "SELECT * FROM Reservas ORDER BY FechaRegistro DESC"
```

---

## 3. **Ver Logs del Backend**
El backend imprime logs en la consola. Busca mensajes como:

```
info: PMS.Api.Controllers.ReservationsController
      Reserva creada exitosamente
```

O si hay error:
```
error: PMS.Api.Repositories.ReservationRepository
      Error al crear reserva: ...
```

---

## 4. **Usar Postman (Alternativa)**
Si prefieres una herramienta de escritorio:

### Pasos:
1. Descarga [Postman](https://www.postman.com/downloads/)

2. Crea una nueva request:
   - **Método**: POST
   - **URL**: `http://localhost:5000/reservas`
   - **Headers**: 
     ```
     Content-Type: application/json
     ```
   - **Body** (raw JSON):
     ```json
     {
       "cliente": "Prueba Postman",
       "email": "test@postman.com",
       "telefono": "3109876543",
       "habs": "102",
       "noches": 2,
       "adultos": 1,
       "menores": 0,
       "precioNoche": 120000,
       "total": 240000,
       "checkIn": "2026-04-25",
       "checkOut": "2026-04-27"
     }
     ```

3. Haz clic en **Send**

4. Verifica la respuesta (debe ser `201 Created`)

---

## 5. **Usar cURL desde PowerShell**
```powershell
$body = @{
    cliente = "Prueba cURL"
    email = "curl@test.com"
    telefono = "3115551234"
    habs = "103"
    noches = 1
    adultos = 1
    menores = 0
    precioNoche = 80000
    total = 80000
    checkIn = "2026-04-26"
    checkOut = "2026-04-27"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/reservas" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

---

## 6. **Verificar desde el Frontend**
Cuando creas una reserva en la aplicación React:

1. **Abre la consola de desarrollador** (F12 en el navegador)

2. **Pestaña Network**:
   - Crea una nueva reserva en la app
   - Busca la solicitud POST a `http://localhost:5000/reservas`
   - Verifica que el status sea `201` o `200`

3. **Pestaña Console**:
   - Si hay errores, los verás allí
   - Busca mensajes como: `"No fue posible cargar reservas desde la API"`

---

## 7. **Endpoint de Verificación: GET /reservas**
Para verificar que el backend puede **leer** las reservas:

En Swagger o navegador, ve a: **http://localhost:5000/reservas**

Deberías ver un JSON con todas las reservas guardadas.

---

## ✅ Checklist de Verificación

- [ ] Backend corriendo (`dotnet run`)
- [ ] Frontend conectado a `http://localhost:5000` (ver `Front/.env`)
- [ ] Swagger accesible en `http://localhost:5000/swagger`
- [ ] POST a `/reservas` devuelve `201 Created` en Swagger
- [ ] GET a `/reservas` devuelve la lista de reservas
- [ ] Datos en Base de Datos: `SELECT * FROM Reservas`
- [ ] Logs del backend muestran operación exitosa

---

## 🐛 Solución de Problemas

### "El backend no responde"
- Verifica que está corriendo: `dotnet run` en `Back\src\PMS.Api`
- Comprueba que es accesible: abre `http://localhost:5000` en el navegador

### "Error de conexión a la base de datos"
- Verifica la cadena de conexión en `Back/src/PMS.Api/appsettings.json`
- Asegúrate que SQL Server está corriendo

### "CORS error en el navegador"
- El backend debe permitir solicitudes desde `http://localhost:5173`
- Verifica `Program.cs` tenga CORS habilitado

### "La reserva no aparece en el plano de ocupación"
- Verifica que estás en la sección "PLANO DE OCUPACIÓN"
- El frontend debe haber recibido las reservas del API
- Abre F12 → Network → verifica que `/reservas` retorna datos

