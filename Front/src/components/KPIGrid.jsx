function KPIGrid({ stats = {} }) {
  return (
    <div className="cards">
      <div className="card">
        <h3>Ocupación</h3>
        <h2>{stats.porcentajeOcupacion ?? 0}%</h2>
      </div>

      <div className="card">
        <h3>Reservas Hoy</h3>
        <h2>{stats.reservasHoy ?? 0}</h2>
      </div>

      <div className="card">
        <h3>Ingresos</h3>
        <h2>{stats.ingresosTexto ?? "$0"}</h2>
      </div>

      <div className="card">
        <h3>Pendientes</h3>
        <h2>{stats.pendientes ?? 0}</h2>
      </div>
    </div>
  );
}

export default KPIGrid;