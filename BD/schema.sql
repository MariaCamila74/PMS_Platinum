-- Script DDL para la base de datos PMS (SQL Server)

CREATE TABLE Propiedades (
  IdPropiedad INT IDENTITY(1,1) PRIMARY KEY,
  Nombre NVARCHAR(250) NOT NULL,
  Direccion NVARCHAR(250) NOT NULL,
  Pais NVARCHAR(120) NULL,
  Moneda NVARCHAR(50) NULL,
  Activa BIT NOT NULL DEFAULT 1,
  FechaCreacion DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE Habitaciones (
  IdHabitacion INT IDENTITY(1,1) PRIMARY KEY,
  IdPropiedad INT NOT NULL,
  Numero NVARCHAR(50) NOT NULL,
  Nombre NVARCHAR(250) NULL,
  Tipo NVARCHAR(120) NULL,
  Capacidad INT NOT NULL DEFAULT 1,
  Precio DECIMAL(18,2) NOT NULL DEFAULT 0,
  Piso NVARCHAR(50) NULL,
  EstadoActual NVARCHAR(50) NULL,
  Activa BIT NOT NULL DEFAULT 1,
  CONSTRAINT FK_Habitaciones_Propiedades FOREIGN KEY (IdPropiedad) REFERENCES Propiedades(IdPropiedad)
);

CREATE TABLE Huespedes (
  IdHuesped INT IDENTITY(1,1) PRIMARY KEY,
  NombreCompleto NVARCHAR(250) NOT NULL,
  DocumentoIdentidad NVARCHAR(120) NULL,
  Telefono NVARCHAR(50) NULL,
  Email NVARCHAR(200) NULL,
  Pais NVARCHAR(120) NULL,
  Idioma NVARCHAR(50) NULL
);

CREATE TABLE Usuarios (
  IdUsuario INT IDENTITY(1,1) PRIMARY KEY,
  Nombre NVARCHAR(250) NOT NULL,
  Email NVARCHAR(200) NOT NULL,
  Password NVARCHAR(250) NOT NULL,
  Rol NVARCHAR(100) NOT NULL,
  Permisos NVARCHAR(MAX) NULL,
  Activo BIT NOT NULL DEFAULT 1,
  FechaCreacion DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

INSERT INTO Usuarios (Nombre, Email, Password, Rol, Permisos, Activo)
VALUES (
  N'Administrador Global',
  N'admin@pms.com',
  N'admin123',
  N'administrador',
  N'{"dashboard":true,"huespedes":true,"reservas":true,"plano":true,"caja":true,"facturas":true,"propiedades":true,"usuarios":true,"configuraciones":true}',
  1
);

CREATE TABLE Reservas (
  IdReserva INT IDENTITY(1,1) PRIMARY KEY,
  IdHuesped INT NOT NULL,
  IdHabitacion INT NOT NULL,
  CheckIn DATE NOT NULL,
  CheckOut DATE NOT NULL,
  NumeroReserva NVARCHAR(100) NULL,
  Notas NVARCHAR(1000) NULL,
  Estado NVARCHAR(100) NULL,
  CONSTRAINT FK_Reservas_Huespedes FOREIGN KEY (IdHuesped) REFERENCES Huespedes(IdHuesped),
  CONSTRAINT FK_Reservas_Habitaciones FOREIGN KEY (IdHabitacion) REFERENCES Habitaciones(IdHabitacion)
);

CREATE TABLE MetodoPago (
  IdMetodoPago INT IDENTITY(1,1) PRIMARY KEY,
  Nombre NVARCHAR(100) NOT NULL,
  Activo BIT NOT NULL DEFAULT 1
);

CREATE TABLE Facturas (
  IdFactura INT IDENTITY(1,1) PRIMARY KEY,
  IdReserva INT NOT NULL,
  NumeroFactura NVARCHAR(100) NULL,
  FechaEmision DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  Estado NVARCHAR(100) NULL,
  Total DECIMAL(18,2) NOT NULL,
  CONSTRAINT FK_Facturas_Reservas FOREIGN KEY (IdReserva) REFERENCES Reservas(IdReserva)
);

CREATE TABLE Pagos (
  IdPago INT IDENTITY(1,1) PRIMARY KEY,
  IdFactura INT NOT NULL,
  IdMetodoPago INT NOT NULL,
  Monto DECIMAL(18,2) NOT NULL,
  FechaPago DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  Estado NVARCHAR(100) NULL,
  ReferenciaProveedor NVARCHAR(200) NULL,
  CONSTRAINT FK_Pagos_Facturas FOREIGN KEY (IdFactura) REFERENCES Facturas(IdFactura),
  CONSTRAINT FK_Pagos_MetodoPago FOREIGN KEY (IdMetodoPago) REFERENCES MetodoPago(IdMetodoPago)
);
