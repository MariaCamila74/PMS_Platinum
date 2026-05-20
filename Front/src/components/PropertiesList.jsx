function PropertiesList({ properties }) {
  return (
    <div className="panel">
      <h3 className="panel-title">Propiedades Activas</h3>

      {properties.map(prop => (
        <div key={prop.id} className="list-item">
          <span>{prop.name}</span>
          <strong>Activa</strong>
        </div>
      ))}
    </div>
  );
}

export default PropertiesList;