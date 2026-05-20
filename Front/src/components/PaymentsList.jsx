function PaymentsList({ movimientos = [] }) {
  const ultimaActividad = [...movimientos].slice(0, 5);

  return (
    <div className="panel">
      <h3 className="panel-title">Últimos Movimientos</h3>

      <div className="list-item">
        <span>María Rodríguez</span>
        <strong>$320.000</strong>
      </div>

      {ultimaActividad.length === 0 ? (
        <div className="list-item" style={{ color: '#666' }}>No hay movimientos registrados.</div>
      ) : ultimaActividad.map(mov => (
        <div key={mov.id} className="list-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>{mov.desc}</strong>
            <br />
            <small style={{ color: '#666' }}>{mov.metodo} · {mov.hora}</small>
          </div>
          <span style={{ color: mov.tipo === 'Egreso' ? '#dc2626' : '#16a34a' }}>
            {mov.tipo === 'Egreso' ? '-' : '+'}${mov.valor.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export default PaymentsList;