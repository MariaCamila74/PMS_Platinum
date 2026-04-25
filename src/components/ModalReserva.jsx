import { useState } from "react";

function ModalReserva({ isOpen, onClose, onAddReserva }) {
  const [formData, setFormData] = useState({
    cliente: "",
    email: "",
    telefono: "",
    habs: "101",
    adultos: 1,
    menores: 0,
    checkIn: "",
    checkOut: "",
    precioNoche: 150000,
    notas: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const calcularNoches = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const inicio = new Date(formData.checkIn);
    const fin = new Date(formData.checkOut);
    const dif = fin - inicio;
    return Math.max(0, Math.ceil(dif / (1000 * 60 * 60 * 24)));
  };

  const totalPersonas = parseInt(formData.adultos) + parseInt(formData.menores);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (totalPersonas > 5) {
      alert("El máximo permitido son 5 personas por reserva.");
      return;
    }
    
    const noches = calcularNoches();
    const total = noches * formData.precioNoche;
    
    onAddReserva({
      ...formData,
      id: Date.now(),
      noches,
      total,
      personas: totalPersonas,
      fechaRegistro: new Date().toLocaleDateString()
    });
    onClose();
  };

  return (
    <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.7)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:3000}}>
      <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'650px', maxHeight:'90vh', overflowY:'auto'}}>
        <h2 style={{marginBottom:'20px', color:'#003399', borderBottom:'2px solid #f0f4ff', paddingBottom:'10px'}}>Registrar Nueva Reserva</h2>
        
        <form onSubmit={handleSubmit} style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'15px'}}>
          {/* Datos del Cliente */}
          <div style={{gridColumn:'span 2'}}>
            <label>Nombre Completo *</label>
            <input name="cliente" required value={formData.cliente} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          <div>
            <label>Email *</label>
            <input name="email" type="email" required value={formData.email} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          <div>
            <label>Teléfono / Celular *</label>
            <input name="telefono" type="tel" required value={formData.telefono} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          {/* Detalles de Estancia */}
          <div>
            <label>Habitación</label>
            <select name="habs" value={formData.habs} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}>
              <option value="101">101 - Triple</option>
              <option value="102">102 - Twin</option>
              <option value="103">103 - Doble</option>
              <option value="104">104 - Triple</option>
              <option value="105">105 - Triple</option>
              <option value="106">106 - Twin</option>
              <option value="107">107 - Doble</option>
              <option value="108">108 - Triple</option>
              <option value="201">201 - Quíntuple</option>
              <option value="202">202 - Triple</option>
              <option value="204">204 - Cuádruple</option>
              <option value="205">205 - Quíntuple</option>
              <option value="206">206 - Triple</option>
              <option value="207">207 - Quíntuple</option>
              <option value="209">208 - Cuádruple</option>

              
            </select>
          </div>

          <div>
            <label>Precio por Noche ($)</label>
            <input name="precioNoche" type="number" value={formData.precioNoche} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          {/* Ocupantes */}
          <div>
            <label>Adultos</label>
            <input name="adultos" type="number" min="1" max="5" value={formData.adultos} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          <div>
            <label>Niños</label>
            <input name="menores" type="number" min="0" max="4" value={formData.menores} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          {/* Fechas */}
          <div>
            <label>Check-In</label>
            <input name="checkIn" type="date" required value={formData.checkIn} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          <div>
            <label>Check-Out</label>
            <input name="checkOut" type="date" required value={formData.checkOut} onChange={handleChange} style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
          </div>

          {/* Resumen Visual */}
          <div style={{gridColumn:'span 2', background:'#f8f9fa', padding:'15px', borderRadius:'10px', border:'1px dashed #003399', textAlign:'center'}}>
            <span style={{marginRight:'15px'}}><strong>Noches:</strong> {calcularNoches()}</span>
            <span style={{marginRight:'15px'}}><strong>Personas:</strong> {totalPersonas} / 5</span>
            <span style={{fontSize:'1.2rem', color:'#003399'}}><strong>Total:</strong> ${(calcularNoches() * formData.precioNoche).toLocaleString()}</span>
          </div>

          <div style={{gridColumn:'span 2', display:'flex', gap:'10px'}}>
            <button type="submit" style={{flex:2, padding:'12px', background:'#003399', color:'#fff', border:'none', borderRadius:'8px', fontWeight:'bold', cursor:'pointer'}}>Confirmar Reserva y Generar Factura</button>
            <button type="button" onClick={onClose} style={{flex:1, padding:'12px', background:'#eee', border:'none', borderRadius:'8px', cursor:'pointer'}}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalReserva;