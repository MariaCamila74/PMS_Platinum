function ReporteHab({ habitaciones = [], reservas = [] }) {
  const today = new Date().toISOString().split('T')[0];
  
  const habitacionesConEstado = habitaciones.map(room => {
    // Verificar si la habitación está reservada para hoy
    const reservaHoy = reservas.find(res => 
      (res.habs === room.id || res.habitacion === room.id) &&
      res.checkIn <= today && res.checkOut > today
    );
    
    let estado = "Disponible";
    let clase = "free";
    
    if (reservaHoy) {
      estado = "Ocupada";
      clase = "busy";
    } else {
      // Simular otros estados para demostración
      const estadosPosibles = ["Disponible", "Limpieza", "Mantenimiento"];
      const clasesPosibles = ["free", "clean", "fix"];
      const randomIndex = Math.floor(Math.random() * estadosPosibles.length);
      estado = estadosPosibles[randomIndex];
      clase = clasesPosibles[randomIndex];
    }
    
    return {
      numero: room.id,
      nombre: room.nombre,
      estado,
      clase
    };
  });

  const totalHabitaciones = habitacionesConEstado.length;
  const disponibles = habitacionesConEstado.filter(h => h.estado === "Disponible").length;
  const ocupadas = habitacionesConEstado.filter(h => h.estado === "Ocupada").length;
  const operacion = habitacionesConEstado.filter(h => h.estado !== "Disponible").length;

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">Reporte de Habitaciones</h3>
          <p className="panel-subtitle">
            Estado actual de habitaciones en tiempo real
          </p>
        </div>
      </div>

      <div className="legend">
        <span><i className="dot free-dot"></i> Disponible</span>
        <span><i className="dot busy-dot"></i> Ocupada</span>
        <span><i className="dot clean-dot"></i> Limpieza</span>
        <span><i className="dot fix-dot"></i> Mantenimiento</span>
      </div>

      <div className="rooms-grid-premium">
        {habitacionesConEstado.map((room, index) => (
          <div key={index} className={`room-card ${room.clase}`}>
            <h4>{room.numero}</h4>
            <p>{room.estado}</p>
          </div>
        ))}
      </div>

      <div className="summary-box">
        <div className="summary-item">
          <strong>{totalHabitaciones}</strong>
          <span>Total</span>
        </div>

        <div className="summary-item">
          <strong>{disponibles}</strong>
          <span>Disponibles</span>
        </div>

        <div className="summary-item">
          <strong>{ocupadas}</strong>
          <span>Ocupadas</span>
        </div>

        <div className="summary-item">
          <strong>{operacion}</strong>
          <span>Operación</span>
        </div>
      </div>
    </div>
  );
}

export default ReporteHab;