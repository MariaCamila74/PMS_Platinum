import { useState } from "react";

function Propiedades({ properties, setProperties, currentProperty, setCurrentProperty }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [newProperty, setNewProperty] = useState({
    name: "",
    address: "",
    rooms: [],
    roomTypes: []
  });
  const [newRoomType, setNewRoomType] = useState({ name: "", capacity: 1, price: 0 });
  const [newRoom, setNewRoom] = useState({ id: "", nombre: "", tipo: "" });

  // CORRECCIÓN: Definición de addRoomType para el modal de creación
  const addRoomType = () => {
    if (newRoomType.name && newRoomType.capacity > 0) {
      setNewProperty(prev => ({
        ...prev,
        roomTypes: [...prev.roomTypes, { ...newRoomType, id: Date.now() }]
      }));
      setNewRoomType({ name: "", capacity: 1, price: 0 });
    }
  };

  const removeRoomType = (id) => {
    setNewProperty(prev => ({
      ...prev,
      roomTypes: prev.roomTypes.filter(rt => rt.id !== id)
    }));
  };

  const addProperty = () => {
    if (newProperty.name && newProperty.address) {
      const property = {
        ...newProperty,
        id: Date.now(),
        // Aseguramos que rooms sea un array vacío al inicio
        rooms: []
      };
      setProperties(prev => [...prev, property]);
      
      // Resetear el formulario
      setNewProperty({
        name: "",
        address: "",
        rooms: [],
        roomTypes: []
      });
      setIsModalOpen(false);
    }
  };

  const addRoom = () => {
    if (newRoom.id && newRoom.nombre && newRoom.tipo && selectedProperty) {
      const roomType = selectedProperty.roomTypes.find(rt => rt.name === newRoom.tipo);
      const updatedProperties = properties.map(prop => {
        if (prop.id === selectedProperty.id) {
          return {
            ...prop,
            rooms: [...prop.rooms, {
              ...newRoom,
              estado: "disponible",
              capacity: roomType ? roomType.capacity : 1
            }]
          };
        }
        return prop;
      });
      setProperties(updatedProperties);
      
      const updatedProperty = updatedProperties.find(p => p.id === selectedProperty.id);
      setSelectedProperty(updatedProperty);
      
      if (currentProperty && currentProperty.id === selectedProperty.id) {
        setCurrentProperty(updatedProperty);
      }
      setNewRoom({ id: "", nombre: "", tipo: "" });
      // Opcional: no cerrar el modal para poder seguir agregando
    }
  };

  const updateProperty = () => {
    if (editingProperty && editingProperty.name && editingProperty.address) {
      const updatedProperties = properties.map(prop => 
        prop.id === editingProperty.id ? editingProperty : prop
      );
      setProperties(updatedProperties);
      
      if (currentProperty && currentProperty.id === editingProperty.id) {
        setCurrentProperty(editingProperty);
      }
      setEditingProperty(null);
      setIsEditModalOpen(false);
    }
  };

  const startEditProperty = (property) => {
    setEditingProperty({...property});
    setIsEditModalOpen(true);
  };

  const deleteRoom = (propertyId, roomId) => {
    const updatedProperties = properties.map(prop => {
      if (prop.id === propertyId) {
        return {
          ...prop,
          rooms: prop.rooms.filter(room => room.id !== roomId)
        };
      }
      return prop;
    });
    setProperties(updatedProperties);
    if (currentProperty && currentProperty.id === propertyId) {
      const updatedProperty = updatedProperties.find(p => p.id === propertyId);
      setCurrentProperty(updatedProperty);
    }
  };

  return (
    <div className="panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h3 className="panel-title">Propiedades</h3>
          <p className="panel-subtitle">Gestión de propiedades y habitaciones</p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)} style={{backgroundColor: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer'}}>+ Nueva Propiedad</button>
      </div>

      <div className="properties-list">
        {properties.map(prop => (
          <div key={prop.id} className="property-card" style={{border: '1px solid #eee', borderRadius: '12px', padding: '20px', marginBottom: '15px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <h4 style={{margin: 0, color: '#003399'}}>{prop.name}</h4>
                <p style={{margin: '5px 0', color: '#666'}}>{prop.address}</p>
                <small style={{color: '#999'}}>
                  {prop.roomTypes?.length || 0} tipos de habitación • {prop.rooms?.length || 0} habitaciones totales
                </small>
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <button 
                  style={{padding: '8px 16px', borderRadius: '8px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer'}} 
                  onClick={() => startEditProperty(prop)}
                >
                  Editar
                </button>
                <button 
                  style={{padding: '8px 16px', borderRadius: '8px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer'}} 
                  onClick={() => {
                    setSelectedProperty(prop);
                    setIsRoomModalOpen(true);
                  }}
                >
                  Habitaciones ({prop.rooms?.length || 0})
                </button>
              </div>
            </div>
            <div style={{marginTop: '15px'}}>
              <strong>Tipos de habitación:</strong>
              <div style={{display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap'}}>
                {prop.roomTypes?.map(rt => (
                  <span key={rt.id} style={{background: '#f0f4ff', padding: '4px 12px', borderRadius: '20px', fontSize: '12px'}}>
                    {rt.name} ({rt.capacity} pers.) - ${rt.price.toLocaleString()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL HABITACIONES */}
      {isRoomModalOpen && selectedProperty && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'700px', maxHeight: '80vh', overflowY: 'auto'}}>
            <h3>Habitaciones - {selectedProperty.name}</h3>
            
            <div style={{marginBottom: '20px'}}>
              <h4>Habitaciones Existentes</h4>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginTop: '10px'}}>
                {selectedProperty.rooms?.map(room => (
                  <div key={room.id} style={{border: '1px solid #eee', borderRadius: '8px', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div>
                      <strong>{room.nombre}</strong>
                      <br />
                      <small>ID: {room.id} | Tipo: {room.tipo}</small>
                    </div>
                    <button 
                      onClick={() => deleteRoom(selectedProperty.id, room.id)}
                      style={{background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer'}}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4>Agregar Nueva Habitación</h4>
              <div style={{display: 'flex', gap: '10px', marginTop: '10px'}}>
                <input
                  placeholder="ID de habitación"
                  value={newRoom.id}
                  onChange={(e) => setNewRoom(prev => ({...prev, id: e.target.value}))}
                  style={{flex: 1, padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                />
                <input
                  placeholder="Nombre"
                  value={newRoom.nombre}
                  onChange={(e) => setNewRoom(prev => ({...prev, nombre: e.target.value}))}
                  style={{flex: 2, padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                />
                <select
                  value={newRoom.tipo}
                  onChange={(e) => setNewRoom(prev => ({...prev, tipo: e.target.value}))}
                  style={{flex: 1, padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                >
                  <option value="">Tipo</option>
                  {selectedProperty.roomTypes?.map(rt => (
                    <option key={rt.id} value={rt.name}>{rt.name}</option>
                  ))}
                </select>
                <button type="button" onClick={addRoom} style={{padding:'10px 15px', background:'#000', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer'}}>+</button>
              </div>
            </div>

            <div style={{display:'flex', gap:'10px', marginTop: '20px'}}>
              <button type="button" onClick={() => setIsRoomModalOpen(false)} style={{flex:1, padding:'12px', background:'#eee', border:'none', borderRadius:'8px'}}>Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CREAR PROPIEDAD */}
      {isModalOpen && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'600px', maxHeight: '80vh', overflowY: 'auto'}}>
            <h3>Agregar Nueva Propiedad</h3>
            <form style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'15px'}} onSubmit={(e) => { e.preventDefault(); addProperty(); }}>
              <input
                placeholder="Nombre de la propiedad"
                value={newProperty.name}
                onChange={(e) => setNewProperty(prev => ({...prev, name: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />
              <input
                placeholder="Dirección"
                value={newProperty.address}
                onChange={(e) => setNewProperty(prev => ({...prev, address: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />

              <div>
                <h4>Tipos de habitación</h4>
                <div style={{display: 'flex', gap: '10px', marginBottom: '10px'}}>
                  <input
                    placeholder="Tipo"
                    value={newRoomType.name}
                    onChange={(e) => setNewRoomType(prev => ({...prev, name: e.target.value}))}
                    style={{flex: 1, padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                  />
                  <input
                    type="number"
                    value={newRoomType.capacity}
                    onChange={(e) => setNewRoomType(prev => ({...prev, capacity: parseInt(e.target.value) || 1}))}
                    style={{width: '70px', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                    min="1"
                  />
                  <input
                    type="number"
                    value={newRoomType.price}
                    onChange={(e) => setNewRoomType(prev => ({...prev, price: parseFloat(e.target.value) || 0}))}
                    style={{width: '100px', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                  />
                  <button type="button" onClick={addRoomType} style={{padding:'10px 15px', background:'#000', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer'}}>+</button>
                </div>
                <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
                  {newProperty.roomTypes.map(rt => (
                    <span key={rt.id} style={{background: '#f0f4ff', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px'}}>
                      {rt.name} ({rt.capacity}) - ${rt.price.toLocaleString()}
                      <button type="button" onClick={() => removeRoomType(rt.id)} style={{background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: '14px'}}>×</button>
                    </span>
                  ))}
                </div>
              </div>

              <div style={{display:'flex', gap:'10px', marginTop: '20px'}}>
                <button type="submit" style={{flex:1, padding:'12px', background:'#000', color:'#fff', border:'none', borderRadius:'8px'}}>Crear Propiedad</button>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{flex:1, padding:'12px', background:'#eee', border:'none', borderRadius:'8px'}}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITAR PROPIEDAD */}
      {isEditModalOpen && editingProperty && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'600px', maxHeight: '80vh', overflowY: 'auto'}}>
            <h3>Editar Propiedad</h3>
            <form style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'15px'}} onSubmit={(e) => { e.preventDefault(); updateProperty(); }}>
              <input
                placeholder="Nombre"
                value={editingProperty.name}
                onChange={(e) => setEditingProperty(prev => ({...prev, name: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />
              <input
                placeholder="Dirección"
                value={editingProperty.address}
                onChange={(e) => setEditingProperty(prev => ({...prev, address: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />

              <div style={{display:'flex', gap:'10px', marginTop: '20px'}}>
                <button type="submit" style={{flex:1, padding:'12px', background:'#000', color:'#fff', border:'none', borderRadius:'8px'}}>Actualizar</button>
                <button type="button" onClick={() => setIsEditModalOpen(false)} style={{flex:1, padding:'12px', background:'#eee', border:'none', borderRadius:'8px'}}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Propiedades;