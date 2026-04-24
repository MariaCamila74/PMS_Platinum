import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import KPIGrid from "../components/KPIGrid";
import ReporteHab from "../components/ReporteHab";
import PlanoOcupacion from "../components/PlanoOcupacion";
import PaymentsList from "../components/PaymentsList";
import PropertiesList from "../components/PropertiesList";
import ModalReserva from "../components/ModalReserva";

function Dashboard() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderMainPanel = () => {
    if (activeItem === "plano") {
      return <PlanoOcupacion onOpenModal={() => setIsModalOpen(true)} />;
    }
    return <ReporteHab onOpenModal={() => setIsModalOpen(true)} />;
  };

  const title = activeItem === "plano" ? "Plano de Ocupación" : "Dashboard PMS";
  const subtitle =
    activeItem === "plano"
      ? "Vista de ocupación de habitaciones"
      : "Viernes 24 Abril 2026 · Resumen general";

  return (
    <div className="layout">
      <Sidebar activeItem={activeItem} onSelect={setActiveItem} />

      <main className="layout-main">
        <Navbar
          title={title}
          subtitle={subtitle}
          onOpenModal={() => setIsModalOpen(true)}
        />

        <section className="content">
          <KPIGrid />

          <section className="grid-2-1">
            {renderMainPanel()}
            <div className="panel-stack">
              <PaymentsList />

              <div className="panel summary-panel">
                <h3 className="panel-title">Resumen General</h3>

                <div className="list-item">
                  <span>Check-ins hoy</span>
                  <strong>12</strong>
                </div>

                <div className="list-item">
                  <span>Check-outs hoy</span>
                  <strong>8</strong>
                </div>

                <div className="list-item">
                  <span>Reservas nuevas</span>
                  <strong>6</strong>
                </div>

                <div className="list-item">
                  <span>Pendientes</span>
                  <strong>4</strong>
                </div>
              </div>
            </div>
          </section>

          {activeItem === "dashboard" && <PropertiesList />}
        </section>
      </main>

      <ModalReserva isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default Dashboard;