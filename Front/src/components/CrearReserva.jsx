import { useState } from "react";

function CrearReserva({ onSuccess, onSave }) { // <-- Añadimos onSave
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
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Enviamos los datos al Dashboard a través de la prop onSave
    if (onSave) {
        onSave({
            cliente: formData.huésped,
            habs: formData.habitacion,
            email: formData.email,
            tel: formData.teléfono,
            checkIn: formData.checkIn,
            checkOut: formData.checkOut,
            total: 150000 // Valor por defecto para que no salga en 0
        });
    }

    alert("Reserva creada exitosamente");
    if (onSuccess) onSuccess(); // Esto cierra el modal
  };

  return (
    <div className="panel crear-reserva-panel">
      <form onSubmit={handleSubmit} className="reserva-form">
        <div className="form-row">
          <div className="form-group">
            <label>Habitación *</label>
            <select name="habitacion" value={formData.habitacion} onChange={handleInputChange} required className="form-input">
              <option value="">Selecciona...</option>
              {habitaciones.map((hab) => <option key={hab.id} value={hab.id}>{hab.nombre}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Nombre del Huésped *</label>
            <input type="text" name="huésped" value={formData.huésped} onChange={handleInputChange} required className="form-input" />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email *</label>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="form-input" />
          </div>
          <div className="form-group">
            <label>Teléfono *</label>
            <input type="tel" name="teléfono" value={formData.teléfono} onChange={handleInputChange} required className="form-input" />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Check-In *</label>
            <input type="date" name="checkIn" value={formData.checkIn} onChange={handleInputChange} required className="form-input" />
          </div>
          <div className="form-group">
            <label>Check-Out *</label>
            <input type="date" name="checkOut" value={formData.checkOut} onChange={handleInputChange} required className="form-input" />
          </div>
        </div>
        <div className="form-actions" style={{marginTop: '20px'}}>
          <button type="submit" className="main-btn" style={{background: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer'}}>Crear Reserva</button>
        </div>
      </form>
    </div>
  );
}

export default CrearReserva;