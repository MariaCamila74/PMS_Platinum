import { useState } from "react";

function PlanoOcupacion({ onOpenModal }) {
  const [startDate, setStartDate] = useState(new Date(2026, 3, 24));
  const labels = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
  
  const fechas = Array.from({ length: 20 }, (_, index) => {
    const fecha = new Date(startDate);
    fecha.setDate(startDate.getDate() + index);
    const dia = labels[fecha.getDay()];
    const day = String(fecha.getDate()).padStart(2, "0");
    const month = String(fecha.getMonth() + 1).padStart(2, "0");
    return {
      dia,
      fecha: `${day}/${month}`,
    };
  });

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 19);
  const startDay = String(startDate.getDate()).padStart(2, "0");
  const startMonth = String(startDate.getMonth() + 1).padStart(2, "0");
  const endDay = String(endDate.getDate()).padStart(2, "0");
  const endMonth = String(endDate.getMonth() + 1).padStart(2, "0");

  const handleDateChange = (e) => {
    const newDate = new Date(e.target.value);
    setStartDate(newDate);
  };

  const habitaciones = [
    { nombre: "Hab. Triple 101", clase: "free" },
    { nombre: "Hab. Twin 102", clase: "busy" },
    { nombre: "Hab. Doble 103", clase: "free" },
    { nombre: "Hab. Triple 104", clase: "busy" },
    { nombre: "Hab. Quíntuple 201", clase: "free" },
    { nombre: "Hab. Triple 202", clase: "free" },
    { nombre: "Hab. Cuádruple 203", clase: "busy" },
    { nombre: "Hab. Twin 204", clase: "free" },
  ];

  return (
    <div className="panel occupation-panel">
      <div className="panel-header occupation-topbar">
        <button className="create-reservation" onClick={onOpenModal}>
          + Crear Reserva
        </button>

        <button
          className="today-pill"
          onClick={() => setStartDate(new Date())}
        >
          Hoy
        </button>

        <div className="date-chip-input">
          <span>DESDE</span>
          <input
            type="date"
            value={`${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(
              2,
              "0"
            )}-${String(startDate.getDate()).padStart(2, "0")}`}
            onChange={handleDateChange}
            className="date-input"
          />
        </div>
      </div>

      <div className="occupation-table">
        <div className="table-row table-head">
          <div className="table-cell table-label">HABITACIÓN</div>
          {fechas.map((item, index) => (
            <div
              key={index}
              className="table-cell table-date"
              style={{ gridColumn: "span 2" }}
            >
              <span>{item.dia}</span>
              <strong>{item.fecha}</strong>
            </div>
          ))}
        </div>

        <div className="table-row table-subhead">
          <div className="table-cell"></div>
          {fechas.map((_, index) => ([
            <div key={`out-${index}`} className="table-cell subcell">
              Out
            </div>,
            <div key={`in-${index}`} className="table-cell subcell">
              In
            </div>,
          ]))}
        </div>

        {habitaciones.map((room, index) => (
          <div key={index} className="table-row">
            <div className="table-cell room-cell">
              <span className={`status-dot status-${room.clase}`}></span>
              {room.nombre}
            </div>
            {fechas.map((_, cellIndex) => ([
              <div key={`room-out-${index}-${cellIndex}`} className="table-cell"></div>,
              <div key={`room-in-${index}-${cellIndex}`} className="table-cell"></div>,
            ]))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlanoOcupacion;