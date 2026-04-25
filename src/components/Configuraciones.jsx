import { useState } from "react";

function Configuraciones({ user, users, setUsers }) {
  const [userSettings, setUserSettings] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const updateUserSetting = (key, value) => {
    setUserSettings(prev => ({ ...prev, [key]: value }));
  };

  const changePassword = () => {
    setError("");
    setSuccess("");

    if (!userSettings.currentPassword || !userSettings.newPassword || !userSettings.confirmPassword) {
      setError("Completa todos los campos.");
      return;
    }

    if (userSettings.currentPassword !== user.password) {
      setError("La contraseña actual es incorrecta.");
      return;
    }

    if (userSettings.newPassword !== userSettings.confirmPassword) {
      setError("Las contraseñas nuevas no coinciden.");
      return;
    }

    if (userSettings.newPassword.length < 4) {
      setError("La nueva contraseña debe tener al menos 4 caracteres.");
      return;
    }

    // Actualizar la contraseña del usuario
    const updatedUsers = users.map(u => 
      u.id === user.id ? { ...u, password: userSettings.newPassword } : u
    );
    setUsers(updatedUsers);

    setUserSettings({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setSuccess("Contraseña actualizada exitosamente.");
  };

  return (
    <div className="panel">
      <div style={{ marginBottom: '20px' }}>
        <h3 className="panel-title">Configuración de Usuario</h3>
        <p className="panel-subtitle">Gestiona tu cuenta y contraseña</p>
      </div>

      <div style={{ maxWidth: '600px' }}>
        {/* Información del Usuario */}
        <div className="settings-section" style={{ marginBottom: '30px' }}>
          <h4 style={{ marginBottom: '15px', color: '#003399' }}>Información del Usuario</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nombre</label>
              <input
                type="text"
                value={user?.name || ""}
                readOnly
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Correo electrónico</label>
              <input
                type="email"
                value={user?.email || ""}
                readOnly
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Rol</label>
              <input
                type="text"
                value={user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : ""}
                readOnly
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f5f5f5' }}
              />
            </div>
          </div>
        </div>

        {/* Cambio de Contraseña */}
        <div className="settings-section">
          <h4 style={{ marginBottom: '15px', color: '#003399' }}>Cambiar Contraseña</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Contraseña Actual</label>
              <input
                type="password"
                value={userSettings.currentPassword}
                onChange={(e) => updateUserSetting('currentPassword', e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                placeholder="Ingresa tu contraseña actual"
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nueva Contraseña</label>
              <input
                type="password"
                value={userSettings.newPassword}
                onChange={(e) => updateUserSetting('newPassword', e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                placeholder="Ingresa la nueva contraseña"
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Confirmar Nueva Contraseña</label>
              <input
                type="password"
                value={userSettings.confirmPassword}
                onChange={(e) => updateUserSetting('confirmPassword', e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                placeholder="Confirma la nueva contraseña"
              />
            </div>

            {error && (
              <div style={{ color: '#dc3545', fontSize: '14px', padding: '10px', backgroundColor: '#f8d7da', borderRadius: '8px', border: '1px solid #f5c6cb' }}>
                {error}
              </div>
            )}

            {success && (
              <div style={{ color: '#28a745', fontSize: '14px', padding: '10px', backgroundColor: '#d4edda', borderRadius: '8px', border: '1px solid #c3e6cb' }}>
                {success}
              </div>
            )}

            <button 
              onClick={changePassword}
              style={{
                padding: '12px 24px',
                backgroundColor: '#000',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                marginTop: '10px'
              }}
            >
              Actualizar Contraseña
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Configuraciones;