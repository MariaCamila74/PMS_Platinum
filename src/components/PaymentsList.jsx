function PaymentsList() {
  return (
    <div className="panel">
      <h3 className="panel-title">Últimos Pagos</h3>

      <div className="list-item">
        <span>María Rodríguez</span>
        <strong>$320.000</strong>
      </div>

      <div className="list-item">
        <span>James Liu</span>
        <strong>$480.000</strong>
      </div>

      <div className="list-item">
        <span>Carlos Mora</span>
        <strong>$560.000</strong>
      </div>
    </div>
  );
}

export default PaymentsList;