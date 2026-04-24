function ReporteHab() {
  const habitaciones = [
    { numero: "101", estado: "Disponible", clase: "free" },
    { numero: "102", estado: "Ocupada", clase: "busy" },
    { numero: "103", estado: "Limpieza", clase: "clean" },
    { numero: "104", estado: "Mantenimiento", clase: "fix" },
    { numero: "105", estado: "Disponible", clase: "free" },
    { numero: "106", estado: "Ocupada", clase: "busy" },
    { numero: "107", estado: "Disponible", clase: "free" },
    { numero: "108", estado: "Ocupada", clase: "busy" },
    { numero: "201", estado: "Disponible", clase: "free" },
    { numero: "202", estado: "Limpieza", clase: "clean" },
    { numero: "203", estado: "Ocupada", clase: "busy" },
    { numero: "204", estado: "Disponible", clase: "free" },
    { numero: "205", estado: "Mantenimiento", clase: "fix" },
    { numero: "206", estado: "Disponible", clase: "free" },
    { numero: "207", estado: "Ocupada", clase: "busy" },
    { numero: "208", estado: "Disponible", clase: "free" },
  ];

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
        {habitaciones.map((room, index) => (
          <div key={index} className={`room-card ${room.clase}`}>
            <h4>{room.numero}</h4>
            <p>{room.estado}</p>
          </div>
        ))}
      </div>

      <div className="summary-box">
        <div className="summary-item">
          <strong>16</strong>
          <span>Total</span>
        </div>

        <div className="summary-item">
          <strong>7</strong>
          <span>Disponibles</span>
        </div>

        <div className="summary-item">
          <strong>5</strong>
          <span>Ocupadas</span>
        </div>

        <div className="summary-item">
          <strong>4</strong>
          <span>Operación</span>
        </div>
      </div>
    </div>
  );
}

export default ReporteHab;