import { useState } from "react";

function PlanoOcupacion({ onOpenModal, onSelectReserva, reservas = [], habitaciones = [] }) {
  const [startDate, setStartDate] = useState(new Date(2026, 3, 24)); // 24 de Abril
  const labels = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
  
  const fechas = Array.from({ length: 20 }, (_, index) => {
    const fecha = new Date(startDate);
    fecha.setDate(startDate.getDate() + index);
    return fecha;
  });

  const handleDateChange = (e) => {
    const newDate = new Date(e.target.value);
    setStartDate(newDate);
  };

  const handleReservaClick = (reserva) => {
    if (onSelectReserva) {
      onSelectReserva(reserva);
    }
  };

  return (
    <div className="panel occupation-panel">
      <div className="panel-header occupation-topbar">
        <button className="create-reservation" onClick={onOpenModal}>
          + Crear Reserva
        </button>
        <button className="today-pill" onClick={() => setStartDate(new Date())}>Hoy</button>
        <div className="date-chip-input">
          <span>DESDE</span>
          <input
            type="date"
            value={`${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(2, "0")}-${String(startDate.getDate()).padStart(2, "0")}`}
            onChange={handleDateChange}
            className="date-input"
          />
        </div>
      </div>

      <div className="occupation-table">
        <div className="table-row table-head">
          <div className="table-cell table-label">HABITACIÓN</div>
          {fechas.map((fecha, index) => (
            <div key={index} className="table-cell table-date" style={{ gridColumn: "span 2" }}>
              <span>{labels[fecha.getDay()]}</span>
              <strong>{`${String(fecha.getDate()).padStart(2, "0")}/${String(fecha.getMonth() + 1).padStart(2, "0")}`}</strong>
            </div>
          ))}
        </div>

        <div className="table-row table-subhead">
          <div className="table-cell"></div>
          {fechas.map((_, index) => [
            <div key={`out-${index}`} className="table-cell subcell">Out</div>,
            <div key={`in-${index}`} className="table-cell subcell">In</div>,
          ])}
        </div>

        {habitaciones.map((room) => {
          return (
            <div key={room.id} className="table-row">
              <div className="table-cell room-cell">
                <span className={`status-dot`}></span>
                {room.nombre}
              </div>
              
              {fechas.map((fechaCelda, cellIndex) => {
                // BUSCAR RESERVA PARA ESTA HABITACIÓN Y ESTA FECHA ESPECÍFICA
                const reservaEnEstaFecha = reservas.find(res => {
                  const habitacionReserva = res.habs || res.habitacion;
                  if (habitacionReserva !== room.id) return false;
                  
                  const inicio = new Date(res.checkIn + "T00:00:00");
                  const fin = new Date(res.checkOut + "T00:00:00");
                  const fechaActual = new Date(fechaCelda);
                  fechaActual.setHours(0, 0, 0, 0);

                  return fechaActual >= inicio && fechaActual < fin;
                });

                const estiloCelda = reservaEnEstaFecha 
                    ? { backgroundColor: 'rgba(255, 107, 107, 0.2)', borderLeft: 'none', cursor: 'pointer' } 
                    : {};
                
                return [
                  <div 
                    key={`room-out-${room.id}-${cellIndex}`} 
                    className="table-cell" 
                    style={estiloCelda}
                    onClick={() => reservaEnEstaFecha && handleReservaClick(reservaEnEstaFecha)}
                    title={reservaEnEstaFecha ? `${reservaEnEstaFecha.cliente || 'Cliente'} - Click para ver/editar` : ''}
                  >
                    {reservaEnEstaFecha && cellIndex === 0 && (
                      <small style={{fontSize: '9px', color: '#e74c3c', fontWeight: 'bold'}}>
                        {reservaEnEstaFecha.cliente || 'Ocupado'}
                      </small>
                    )}
                  </div>,
                  <div 
                    key={`room-in-${room.id}-${cellIndex}`} 
                    className="table-cell" 
                    style={estiloCelda}
                    onClick={() => reservaEnEstaFecha && handleReservaClick(reservaEnEstaFecha)}
                  ></div>,
                ];
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PlanoOcupacion;