import { useState, useEffect } from "react";

export default function Reservas({ isOpen, onClose, habitaciones = [] }) {
  if (!isOpen) return null;

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
  
  // 1. ESTADO DEL FORMULARIO
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    documentoIdentidad: "",
    telefono: "",
    email: "",
    pais: "Colombia",
    idioma: "Español",
    idHabitacion: "",
    checkIn: "",
    checkOut: "",
    cantidadPersonas: "1", 
    numeroReserva: "",
    estado: "Confirmada"
  });

  // 2. ESTADOS PARA CALCULO DE PRECIOS Y NOCHES (¡Aquí se soluciona el error!)
  const [costoHabitacion, setCostoHabitacion] = useState(0);
  const [noches, setNoches] = useState(0);
  const [totalEstancia, setTotalEstancia] = useState(0);
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });

  // Efecto para buscar el precio de la habitación seleccionada
  useEffect(() => {
    if (formData.idHabitacion) {
      const habSeleccionada = habitaciones.find(
        (h) => String(h.id || h.idHabitacion || h.IdHabitacion) === String(formData.idHabitacion)
      );
      const precio = habSeleccionada?.precio || habSeleccionada?.Precio || habSeleccionada?.precioNoche || 0;
      setCostoHabitacion(precio);
    } else {
      setCostoHabitacion(0);
    }
  }, [formData.idHabitacion, habitaciones]);

  // Efecto para calcular de forma matemática las noches y el monto total automáticamente
  useEffect(() => {
    if (formData.checkIn && formData.checkOut && costoHabitacion > 0) {
      const fechaIn = new Date(formData.checkIn + "T00:00:00");
      const fechaOut = new Date(formData.checkOut + "T00:00:00");
      
      const diferenciaTiempo = fechaOut.getTime() - fechaIn.getTime();
      const diasCalculados = Math.ceil(diferenciaTiempo / (1000 * 60 * 60 * 24));

      if (diasCalculados > 0) {
        setNoches(diasCalculados);
        setTotalEstancia(diasCalculados * costoHabitacion);
      } else {
        setNoches(0);
        setTotalEstancia(0);
      }
    } else {
      setNoches(0);
      setTotalEstancia(0);
    }
  }, [formData.checkIn, formData.checkOut, costoHabitacion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: "", tipo: "" });

    // Validar campos obligatorios
    if (!formData.nombreCompleto || !formData.documentoIdentidad || !formData.idHabitacion || !formData.checkIn || !formData.checkOut) {
      setMensaje({ texto: "Por favor, llena los campos obligatorios (*).", tipo: "error" });
      return;
    }

    try {
      console.log("=== INICIANDO GUARDADO EN LA BASE DE DATOS ===");
      
      // PASO 1: Insertar de verdad el Huésped en la base de datos
      const huespedData = {
        NombreCompleto: formData.nombreCompleto,
        DocumentoIdentidad: formData.documentoIdentidad,
        Telefono: formData.telefono || "",
        Email: formData.email || "",
        Pais: formData.pais,
        Idioma: formData.idioma
      };

      const resHuesped = await fetch(`${API_BASE_URL}/huespedes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(huespedData)
      });

      if (!resHuesped.ok) {
        const errTxt = await resHuesped.text();
        throw new Error(`Error al crear Huésped: ${errTxt}`);
      }

      const huespedCreado = await resHuesped.json();
      const nuevoIdHuesped = huespedCreado.idHuesped || huespedCreado.IdHuesped || huespedCreado.id;

      if (!nuevoIdHuesped) {
        throw new Error("No se pudo obtener el ID del huésped creado.");
      }

      // Aseguramos valores correctos para el envío
      const totalNoches = noches > 0 ? noches : 1;
      const totalPagar = totalEstancia > 0 ? totalEstancia : costoHabitacion;

      // PASO 2: Insertar la Reserva asociada al huésped con el total de dinero calculado
      const reservaData = {
        IdHuesped: parseInt(nuevoIdHuesped),
        IdHabitacion: parseInt(formData.idHabitacion),
        CheckIn: new Date(formData.checkIn + "T00:00:00").toISOString(),
        CheckOut: new Date(formData.checkOut + "T00:00:00").toISOString(),
        NumeroReserva: formData.numeroReserva || `RES-${Date.now().toString().slice(-5)}`,
        Notas: `Noches: ${totalNoches} | TotalEstancia: ${totalPagar} | Personas: ${formData.cantidadPersonas}`,
        Estado: formData.estado
      };

      const resReserva = await fetch(`${API_BASE_URL}/reservas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservaData)
      });

      if (resReserva.ok) {
        alert(`¡Guardado exitoso en SQL Server!\nTotal liquidado: $${totalPagar.toLocaleString()} COP`);
        onClose(); 
        window.location.reload(); // Recarga la pestaña para que veas los datos en tu tabla al instante
      } else {
        const errorR = await resReserva.text();
        setMensaje({ texto: `Huésped creado correctamente con ID ${nuevoIdHuesped}, pero la Reserva falló: ${errorR}`, tipo: "error" });
      }

    } catch (err) {
      setMensaje({ texto: err.message || "Error al conectar con la API.", tipo: "error" });
    }
    // ----------------------------------------------------
    // PASO 3: Generar Automáticamente la Factura para la BD
    // ----------------------------------------------------
    const facturaData = {
      IdReserva: parseInt(nuevoIdReserva),
      IdHuesped: parseInt(nuevoIdHuesped),
      FechaEmision: new Date().toISOString(),
      TotalNoches: parseInt(totalNoches),
      MontoTotal: parseFloat(totalPagar),
      EstadoPago: "Pendiente",
      MetodoPago: "Efectivo"
    };

    console.log("Mando datos de factura hacia C#:", facturaData);

    // Probamos apuntando explícitamente a /facturas
    const resFactura = await fetch(`${API_BASE_URL}/facturas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(facturaData)
    });

    if (resFactura.ok) {
      console.log("La factura se guardó de forma correcta.");
      alert(`¡Reserva Completa!\n\n• Huésped ID: ${nuevoIdHuesped}\n• Reserva ID: ${nuevoIdReserva}\n• Factura guardada en Base de Datos.`);
      onClose(); 
      window.location.reload(); 
    } else {
      const errorF = await resFactura.text();
      console.error("Error devuelto por la API de facturas:", errorF);
      setMensaje({ 
        texto: `Huésped y Reserva creados con éxito, pero la Factura no se guardó: ${errorF}`, 
        tipo: "error" 
      });
    }
  };

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999 }}>
      <div style={{ background: "white", padding: "25px", borderRadius: "12px", width: "100%", maxWidth: "600px", boxShadow: "0 4px 20px rgba(0,0,0,0.3)", maxHeight: "90vh", overflowY: "auto" }}>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
          <h3 style={{ margin: 0, color: "#003399" }}>Nueva Recepción Completa (SQL Server)</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#999" }}>&times;</button>
        </div>
        
        {mensaje.texto && (
          <div style={{ padding: "10px", marginBottom: "15px", borderRadius: "4px", backgroundColor: "#f8d7da", color: "#721c24", fontSize: "14px" }}>
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          
          {/* BLOQUE 1: HUÉSPED */}
          <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "8px", borderLeft: "4px solid #003399" }}>
            <h4 style={{ margin: "0 0 10px 0", color: "#333", fontSize: "14px" }}>1. Datos del Nuevo Huésped</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Nombre Completo: *</label>
                <input type="text" name="nombreCompleto" value={formData.nombreCompleto} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Documento / Cédula: *</label>
                  <input type="text" name="documentoIdentidad" value={formData.documentoIdentidad} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} required />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Número de Celular:</label>
                  <input type="text" name="telefono" value={formData.telefono} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Correo Electrónico:</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} />
              </div>
            </div>
          </div>

          {/* BLOQUE 2: HABITACIÓN Y CALCULADORA AUTOMÁTICA */}
          <div style={{ backgroundColor: "#f1f4fa", padding: "15px", borderRadius: "8px", borderLeft: "4px solid #28a745" }}>
            <h4 style={{ margin: "0 0 10px 0", color: "#333", fontSize: "14px" }}>2. Selección de Habitación y Estancia</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Seleccionar Habitación: *</label>
                <select name="idHabitacion" value={formData.idHabitacion} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} required>
                  <option value="">-- Elige Habitación --</option>
                  {habitaciones.map(hab => {
                    const id = hab.id || hab.idHabitacion || hab.IdHabitacion;
                    const num = hab.numero || hab.Numero || "";
                    const nombreHab = hab.name || hab.nombre || hab.Nombre || "Habitación";
                    return (
                      <option key={id} value={id}>
                        Nº {num} - {nombreHab}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Huéspedes:</label>
                <select name="cantidadPersonas" value={formData.cantidadPersonas} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }}>
                  <option value="1">1 Persona</option>
                  <option value="2">2 Personas</option>
                  <option value="3">3 Personas</option>
                  <option value="4">4 Personas</option>
                </select>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Fecha Check-In: *</label>
                <input type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} required />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: "3px", fontSize: "13px", fontWeight: "500" }}>Fecha Check-Out: *</label>
                <input type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ced4da" }} required />
              </div>
            </div>

            {/* PANEL DE COSTOS EN TIEMPO REAL */}
            <div style={{ background: "#fff", padding: "12px", borderRadius: "6px", border: "1px dashed #28a745", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#666" }}>
                <span>Precio por noche:</span>
                <span>${costoHabitacion.toLocaleString()} COP</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#666" }}>
                <span>Total de noches calculadas:</span>
                <span>{noches} {noches === 1 ? "noche" : "noches"}</span>
              </div>
              <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "4px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: "bold", color: "#333" }}>MONTO TOTAL A PAYAR:</span>
                <strong style={{ fontSize: "18px", color: "#28a745" }}>
                  ${totalEstancia > 0 ? totalEstancia.toLocaleString() : costoHabitacion.toLocaleString()} COP
                </strong>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", borderTop: "1px solid #eee", paddingTop: "15px" }}>
            <button type="button" onClick={onClose} style={{ padding: "10px 15px", background: "#6c757d", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>Cancelar</button>
            <button type="submit" style={{ padding: "10px 25px", background: "#003399", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>Registrar y Confirmar Todo</button>
          </div>
        </form>
      </div>
    </div>
  );
}