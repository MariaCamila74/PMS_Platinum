function Navbar({ title = "Dashboard PMS", subtitle = "Viernes 24 Abril 2026 · Resumen general", onOpenModal }) {
  return (
    <header className="topbar">
      <div>
        <h2 style={{ margin: 0 }}>{title}</h2>
        <p style={{ margin: "4px 0 0", color: "#6b6b67", fontSize: "14px" }}>
          {subtitle}
        </p>
      </div>

      <div className="topbar-actions">
        <input
          type="text"
          placeholder="Buscar huésped..."
          className="search-input"
        />

        <button className="main-btn" onClick={onOpenModal}>+ Nueva Reserva</button>
      </div>
    </header>
  );
}

export default Navbar;