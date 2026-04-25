import { useState } from "react";

function Login({ onLogin, users = [] }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Completa todos los campos.");
      return;
    }

    // Buscar usuario en la lista de usuarios
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      setError("Usuario o contraseña incorrectos.");
      return;
    }

    onLogin(user);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <h2>Hotel Palma</h2>
          <p>Sistema PMS</p>
        </div>
        <h3>Iniciar sesión</h3>
        <p>Accede al panel de administración del hotel.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="login-input"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
          <input
            type="password"
            className="login-input"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="main-btn login-cta">
            Iniciar sesión
          </button>
        </form>

        <div className="login-footer">
          <p>Usuario de prueba: admin@hotelpms.com / 1234</p>
          <p>O crea un nuevo usuario desde el panel de administración</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
