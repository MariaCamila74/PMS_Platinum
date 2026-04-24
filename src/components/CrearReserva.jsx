import { useState } from "react";

function CrearReserva({ onSuccess }) {
  const [formData, setFormData] = useState({
    habitacion: "",
    huésped: "",
    email: "",
    teléfono: "",
    checkIn: "",
    checkOut: "",
    notas: "",
  });

  const habitaciones = [
    { id: "101", nombre: "Hab. Triple 101" },
    { id: "102", nombre: "Hab. Twin 102" },
    { id: "103", nombre: "Hab. Doble 103" },
    { id: "104", nombre: "Hab. Triple 104" },
    { id: "201", nombre: "Hab. Quíntuple 201" },
    { id: "202", nombre: "Hab. Triple 202" },
    { id: "203", nombre: "Hab. Cuádruple 203" },
    { id: "204", nombre: "Hab. Twin 204" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reserva creada:", formData);
    alert("Reserva creada exitosamente");
    setFormData({
      habitacion: "",
      huésped: "",
      email: "",
      teléfono: "",
      checkIn: "",
      checkOut: "",
      notas: "",
    });
    if (onSuccess) onSuccess();
  };

  return (
    <div className="panel crear-reserva-panel">
      <h3 className="panel-title">Crear Nueva Reserva</h3>
      <p className="panel-subtitle">Completa los datos para registrar una nueva reserva</p>

      <form onSubmit={handleSubmit} className="reserva-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="habitacion">Habitación *</label>
            <select
              id="habitacion"
              name="habitacion"
              value={formData.habitacion}
              onChange={handleInputChange}
              required
              className="form-input"
            >
              <option value="">Selecciona una habitación</option>
              {habitaciones.map((hab) => (
                <option key={hab.id} value={hab.id}>
                  {hab.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="huésped">Nombre del Huésped *</label>
            <input
              id="huésped"
              type="text"
              name="huésped"
              value={formData.huésped}
              onChange={handleInputChange}
              placeholder="Ej: María García"
              required
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="correo@ejemplo.com"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="teléfono">Teléfono *</label>
            <input
              id="teléfono"
              type="tel"
              name="teléfono"
              value={formData.teléfono}
              onChange={handleInputChange}
              placeholder="+57 300 000 0000"
              required
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="checkIn">Check-In *</label>
            <input
              id="checkIn"
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleInputChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkOut">Check-Out *</label>
            <input
              id="checkOut"
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleInputChange}
              required
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notas">Notas Especiales</label>
          <textarea
            id="notas"
            name="notas"
            value={formData.notas}
            onChange={handleInputChange}
            placeholder="Notas adicionales sobre la reserva..."
            rows="4"
            className="form-input"
          ></textarea>
        </div>

        <div className="form-actions">
          <button type="submit" className="main-btn">
            Crear Reserva
          </button>
          <button
            type="reset"
            className="btn-secondary"
            onClick={() =>
              setFormData({
                habitacion: "",
                huésped: "",
                email: "",
                teléfono: "",
                checkIn: "",
                checkOut: "",
                notas: "",
              })
            }
          >
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
}

export default CrearReserva;
