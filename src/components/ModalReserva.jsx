import CrearReserva from "./CrearReserva";

function ModalReserva({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Nueva Reserva</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <CrearReserva onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
}

export default ModalReserva;
