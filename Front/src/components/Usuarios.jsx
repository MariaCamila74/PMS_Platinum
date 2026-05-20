import { useState } from "react";

function Usuarios({ users, setUsers }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "recepcionista",
    permissions: {
      dashboard: true,
      huespedes: true,
      reservas: true,
      plano: true,
      caja: false,
      facturas: false,
      propiedades: false,
      usuarios: false,
      configuraciones: false
    }
  });

  const roles = {
    recepcionista: {
      label: "Recepcionista",
      defaultPermissions: {
        dashboard: true,
        huespedes: true,
        reservas: true,
        plano: true,
        caja: false,
        facturas: false,
        propiedades: false,
        usuarios: false,
        configuraciones: false
      }
    },
    gerente: {
      label: "Gerente",
      defaultPermissions: {
        dashboard: true,
        huespedes: true,
        reservas: true,
        plano: true,
        caja: true,
        facturas: true,
        propiedades: false,
        usuarios: false,
        configuraciones: false
      }
    },
    administrador: {
      label: "Administrador",
      defaultPermissions: {
        dashboard: true,
        huespedes: true,
        reservas: true,
        plano: true,
        caja: true,
        facturas: true,
        propiedades: true,
        usuarios: true,
        configuraciones: true
      }
    }
  };

  const handleRoleChange = (role) => {
    setNewUser(prev => ({
      ...prev,
      role,
      permissions: { ...roles[role].defaultPermissions }
    }));
  };

  const togglePermission = (permission) => {
    setNewUser(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: !prev.permissions[permission]
      }
    }));
  };

  const addUser = () => {
    if (newUser.name && newUser.email && newUser.password) {
      const user = {
        ...newUser,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      setUsers([...users, user]);
      setNewUser({
        name: "",
        email: "",
        password: "",
        role: "recepcionista",
        permissions: { ...roles.recepcionista.defaultPermissions }
      });
      setIsModalOpen(false);
    }
  };

  const deleteUser = (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este usuario?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h3 className="panel-title">Usuarios</h3>
          <p className="panel-subtitle">Gestión de usuarios y permisos</p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)} style={{backgroundColor: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer'}}>+ Nuevo Usuario</button>
      </div>

      <div className="users-list">
        {users.map(user => (
          <div key={user.id} className="user-card" style={{border: '1px solid #eee', borderRadius: '12px', padding: '20px', marginBottom: '15px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <h4 style={{margin: 0, color: '#003399'}}>{user.name}</h4>
                <p style={{margin: '5px 0', color: '#666'}}>{user.email}</p>
                <small style={{color: '#999'}}>
                  Rol: {roles[user.role]?.label || user.role} • Creado: {new Date(user.createdAt).toLocaleDateString()}
                </small>
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <button style={{padding: '8px 16px', borderRadius: '8px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer'}}>Editar</button>
                <button onClick={() => deleteUser(user.id)} style={{padding: '8px 16px', borderRadius: '8px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer', color: '#dc3545'}}>Eliminar</button>
              </div>
            </div>
            <div style={{marginTop: '15px'}}>
              <strong>Permisos:</strong>
              <div style={{display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap'}}>
                {Object.entries(user.permissions).map(([key, hasPermission]) => (
                  hasPermission && (
                    <span key={key} style={{background: '#f0f4ff', padding: '4px 12px', borderRadius: '20px', fontSize: '12px'}}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                  )
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'600px', maxHeight: '80vh', overflowY: 'auto'}}>
            <h3>Crear Nuevo Usuario</h3>
            <form style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'15px'}}>
              <input
                placeholder="Nombre completo"
                value={newUser.name}
                onChange={(e) => setNewUser(prev => ({...prev, name: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />
              <input
                type="email"
                placeholder="Correo electrónico"
                value={newUser.email}
                onChange={(e) => setNewUser(prev => ({...prev, email: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={newUser.password}
                onChange={(e) => setNewUser(prev => ({...prev, password: e.target.value}))}
                style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}
                required
              />

              <div>
                <label>Rol:</label>
                <select
                  value={newUser.role}
                  onChange={(e) => handleRoleChange(e.target.value)}
                  style={{width: '100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd', marginTop: '5px'}}
                >
                  {Object.entries(roles).map(([key, role]) => (
                    <option key={key} value={key}>{role.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>Permisos personalizados:</label>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '10px'}}>
                  {Object.entries(newUser.permissions).map(([key, hasPermission]) => (
                    <label key={key} style={{display: 'flex', alignItems: 'center', gap: '5px'}}>
                      <input
                        type="checkbox"
                        checked={hasPermission}
                        onChange={() => togglePermission(key)}
                      />
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </label>
                  ))}
                </div>
              </div>

              <div style={{display:'flex', gap:'10px', marginTop: '20px'}}>
                <button type="button" onClick={addUser} style={{flex:1, padding:'12px', background:'#000', color:'#fff', border:'none', borderRadius:'8px'}}>Crear Usuario</button>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{flex:1, padding:'12px', background:'#eee', border:'none', borderRadius:'8px'}}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Usuarios;