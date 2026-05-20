function Sidebar({ activeItem = "dashboard", onSelect = () => {}, currentProperty, properties, onPropertyChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>{currentProperty?.name || "Hotel Platimun"}</h2>
        <p>Sistema PMS</p>
        <div className="property-selector">
          <select 
            value={currentProperty?.id || ""} 
            onChange={(e) => onPropertyChange(properties.find(p => p.id === parseInt(e.target.value)))}
            className="property-select"
          >
            {properties.map(prop => (
              <option key={prop.id} value={prop.id}>{prop.name}</option>
            ))}
          </select>
        </div>
      </div>

      <nav className="sidebar-menu">
        <span className="menu-label">Principal</span>

        <a
          href="#"
          className={`menu-item${activeItem === "dashboard" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("dashboard");
          }}
        >
          Dashboard
        </a>

        <span className="menu-label">Operaciones</span>

        <a
          href="#"
          className={`menu-item${activeItem === "huespedes" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("huespedes");
          }}
        >
          Huéspedes
        </a>

        <a 
          href="#" 
          className={`menu-item${activeItem === "reservas" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("reservas");
          }}
        >
          Reservas
        </a>

        <a
          href="#"
          className={`menu-item${activeItem === "plano" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("plano");
          }}
        >
          Plano de Ocupación
        </a>

        <span className="menu-label">Finanzas</span>

        <a 
        href="#" 
        className={`menu-item${activeItem === "caja" ? " active" : ""}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect("caja");
        }}
        >
          Caja diaria
        </a>

        <a 
          href="#" 
          className={`menu-item${activeItem === "facturas" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("facturas");
          }}
        >
          Facturación
        </a>

        <span className="menu-label">Administración</span>

        <a 
          href="#" 
          className={`menu-item${activeItem === "propiedades" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("propiedades");
          }}
        >
          Propiedades
        </a>

        <a 
          href="#" 
          className={`menu-item${activeItem === "usuarios" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("usuarios");
          }}
        >
          Usuarios
        </a>

        <a 
          href="#" 
          className={`menu-item${activeItem === "configuraciones" ? " active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onSelect("configuraciones");
          }}
        >
          Configuraciones
        </a>
      </nav>

      <div className="sidebar-user">
        <div className="avatar">MC</div>

        <div>
          <strong>Maria Camila</strong>
          <p>Administrador</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;