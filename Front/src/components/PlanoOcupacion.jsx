import { useState } from "react";

function PlanoOcupacion({ onOpenModal, onSelectReserva, reservas = [], habitaciones = [] }) {
  const [startDate, setStartDate] = useState(new Date());

  const normalizeRoomNumber = (room) => room.numero || room.Numero || room.id || room.IdHabitacion || "-";

  const calcularEstado = (room) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const roomId = normalizeRoomNumber(room);
    const reservaHoy = reservas.find(res => {
      const habitacionReserva = res.habs || res.Habs || res.habitacion || res.habitacionId || "";
      const inicio = new Date(res.checkIn || res.CheckIn || res.CheckInDate || "");
      const fin = new Date(res.checkOut || res.CheckOut || res.CheckOutDate || "");
      inicio.setHours(0, 0, 0, 0);
      fin.setHours(0, 0, 0, 0);
      return habitacionReserva === roomId && today >= inicio && today < fin;
    });

    const reservaCheckoutHoy = reservas.find(res => {
      const habitacionReserva = res.habs || res.Habs || res.habitacion || res.habitacionId || "";
      const fin = new Date(res.checkOut || res.CheckOut || res.CheckOutDate || "");
      fin.setHours(0, 0, 0, 0);
      return habitacionReserva === roomId && fin.getTime() === today.getTime();
    });

    if (reservaHoy) return { estado: "ocupada", reserva: reservaHoy };
    if (reservaCheckoutHoy) return { estado: "checkout", reserva: reservaCheckoutHoy };
    return { estado: "disponible", reserva: null };
  };

  const getStateColor = (estado) => {
    switch (estado) {
      case "ocupada":
        return "#fbe4e4";
      case "checkout":
        return "#fff7d6";
      default:
        return "#e8f6eb";
    }
  };

  return (
    <div className="panel occupation-panel">
      <div className="panel-header occupation-topbar">
        <button className="create-reservation" onClick={() => onOpenModal(null)}>
          + Crear Reserva
        </button>
        <button className="today-pill" onClick={() => setStartDate(new Date())}>Hoy</button>
        <div className="date-chip-input">
          <span>FECHA</span>
          <strong>{`${String(startDate.getDate()).padStart(2, "0")}/${String(startDate.getMonth() + 1).padStart(2, "0")}/${startDate.getFullYear()}`}</strong>
        </div>
      </div>

      <div className="panel" style={{ padding: '20px', display: 'grid', gap: '14px' }}>
        {habitaciones.length === 0 ? (
          <p style={{ color: '#666' }}>Selecciona una propiedad con habitaciones para mostrar el plano de ocupación.</p>
        ) : (
          habitaciones.map(room => {
            const { estado, reserva } = calcularEstado(room);
            const nombreHabitacion = room.nombre || room.Numero || room.numero || room.id || `#${room.IdHabitacion || 'N/A'}`;
            return (
              <div
                key={normalizeRoomNumber(room)}
                className="reservation-card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  alignItems: 'center',
                  padding: '18px',
                  borderRadius: '14px',
                  border: '1px solid #e8e8e8',
                  background: getStateColor(estado),
                  cursor: 'pointer'
                }}
                onClick={() => reserva ? onSelectReserva(reserva) : onOpenModal(room)}
              >
                <div>
                  <h4 style={{ margin: 0 }}>{nombreHabitacion}</h4>
                  <small style={{ color: '#666' }}>
                    {room.tipo || room.Tipo || 'Habitación'} · Piso {room.piso || room.Piso || 'N/A'}
                  </small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ display: 'block', fontWeight: 'bold' }}>
                    {estado === 'ocupada' ? 'Ocupada' : estado === 'checkout' ? 'Checkout' : 'Disponible'}
                  </span>
                  {reserva && (
                    <small style={{ color: '#555' }}>{reserva.cliente || reserva.Cliente || 'Reservada'}</small>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default PlanoOcupacion;
