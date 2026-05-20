import { useState, useMemo, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import KPIGrid from "../components/KPIGrid";
import ReporteHab from "../components/ReporteHab";
import PlanoOcupacion from "../components/PlanoOcupacion";
import PaymentsList from "../components/PaymentsList";
import PropertiesList from "../components/PropertiesList";
import ModalReserva from "../components/ModalReserva";
import Propiedades from "../components/Propiedades";
import Usuarios from "../components/Usuarios";
import Configuraciones from "../components/Configuraciones";

function Dashboard({ user, onLogout, properties, setProperties, currentProperty, setCurrentProperty, users, setUsers }) {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const activeProperty = properties.find(prop => prop.id === currentProperty?.id) || currentProperty;

  // --- ESTADOS PARA CONTROLAR MODALES ---
  const [isCajaModalOpen, setIsCajaModalOpen] = useState(false);
  const [isFacturaModalOpen, setIsFacturaModalOpen] = useState(false);
  const [isCierreModalOpen, setIsCierreModalOpen] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);
  const [presetRoom, setPresetRoom] = useState(null);

  // --- ESTADOS DE DATOS ---
  const [listaReservas, setListaReservas] = useState([]);
  const [listaHuespedes, setListaHuespedes] = useState([]);

  const [movimientos, setMovimientos] = useState(() => {
    const stored = localStorage.getItem("pms-movimientos");
    return stored ? JSON.parse(stored) : [];
  });

  const [facturasGeneradas, setFacturasGeneradas] = useState(() => {
    const stored = localStorage.getItem("pms-facturas");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/reservas`);
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data)) {
          setListaReservas(data.map(item => ({
            ...item,
            id: item.id || item.idReserva || item.IdReserva || Date.now(),
            cliente: item.cliente || item.Cliente || "",
            email: item.email || item.Email || "",
            telefono: item.telefono || item.Telefono || "",
            habs: item.habs || item.Habs || item.Habs || "",
            checkIn: item.checkIn?.split?.('T')[0] || item.CheckIn?.split?.('T')[0] || item.CheckIn || "",
            checkOut: item.checkOut?.split?.('T')[0] || item.CheckOut?.split?.('T')[0] || item.CheckOut || "",
            notas: item.notas || item.Notas || "",
            estado: item.estado || item.Estado || ""
          })));
        }
      } catch (error) {
        console.warn("No fue posible cargar reservas desde la API:", error);
      }
    };

    fetchReservas();
  }, [API_BASE_URL]);

  useEffect(() => {
    const fetchHuespedes = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/huespedes`);
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data)) {
          setListaHuespedes(data.map(item => ({
            ...item,
            id: item.id || item.Id || item.idHuesped || item.IdHuesped || Date.now(),
            nombre: item.nombre || item.Nombre || item.NombreCompleto || item.nombreCompleto || "",
            email: item.email || item.Email || "",
            telefono: item.telefono || item.Telefono || ""
          })));
        }
      } catch (error) {
        console.warn("No fue posible cargar huéspedes desde la API:", error);
      }
    };

    fetchHuespedes();
  }, [API_BASE_URL]);

  // --- LÓGICA DE CÁLCULOS REALES (KPIs) ---
  const stats = useMemo(() => {
    const totalHabitaciones = activeProperty?.rooms?.length || 0;
    const ocupadas = listaReservas.length;
    const ingresosTotal = movimientos
      .filter(m => m.tipo === "Ingreso")
      .reduce((acc, m) => acc + m.valor, 0);
    
    return {
      porcentajeOcupacion: totalHabitaciones ? Math.round((ocupadas / totalHabitaciones) * 100) : 0,
      reservasHoy: listaReservas.filter(res => res.checkIn === new Date().toISOString().split('T')[0]).length,
      ingresosTexto: ingresosTotal >= 1000 ? `$${(ingresosTotal / 1000).toFixed(1)}k` : `$${ingresosTotal}`,
      pendientes: listaReservas.filter(res => new Date(res.checkIn) > new Date()).length,
    };
  }, [listaReservas, movimientos, activeProperty]);

  const today = new Date().toISOString().split("T")[0];
  const resumenGeneral = {
    checkInsHoy: listaReservas.filter(res => res.checkIn === today).length,
    checkOutsHoy: listaReservas.filter(res => res.checkOut === today).length,
    reservasNuevas: listaReservas.length,
    pendientes: stats.pendientes,
  };

  // --- FILTRO DE BÚSQUEDA ---
  const filteredHuespedes = listaHuespedes.filter(h => {
    const nombre = (h.nombre || h.Nombre || "").toString().toLowerCase();
    const email = (h.email || h.Email || "").toString().toLowerCase();
    return nombre.includes(searchTerm.toLowerCase()) || email.includes(searchTerm.toLowerCase());
  });

  // --- FUNCIONES DE ACCIÓN ACTUALIZADAS ---
  const agregarReserva = async (nuevaReserva) => {
    const isEdit = reservaSeleccionada && nuevaReserva.id === reservaSeleccionada.id;
    const reservaConId = isEdit ? nuevaReserva : { ...nuevaReserva, id: Date.now() };

    try {
      const method = isEdit ? "PUT" : "POST";
      const endpoint = isEdit ? `${API_BASE_URL}/reservas/${nuevaReserva.id}` : `${API_BASE_URL}/reservas`;
      
      const response = await fetch(endpoint, {
        method: method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...nuevaReserva,
          PrecioNoche: nuevaReserva.precioNoche,
          Total: nuevaReserva.total,
          CheckIn: nuevaReserva.checkIn,
          CheckOut: nuevaReserva.checkOut,
          FechaRegistro: new Date().toISOString()
        })
      });

      if (response.ok) {
        const created = await response.json();
        if (isEdit) {
          // Actualizar en la lista
          setListaReservas(listaReservas.map(r => r.id === nuevaReserva.id ? { ...nuevaReserva, id: created.id || nuevaReserva.id } : r));
        } else {
          // Agregar a la lista
          setListaReservas([...listaReservas, { ...nuevaReserva, id: created.id || reservaConId.id }]);
        }
      } else {
        console.warn("Error al guardar reserva en el API, se guarda localmente.");
        if (isEdit) {
          setListaReservas(listaReservas.map(r => r.id === nuevaReserva.id ? nuevaReserva : r));
        } else {
          setListaReservas([...listaReservas, reservaConId]);
        }
      }
    } catch (error) {
      console.warn("API de reservas no disponible, guardando localmente.", error);
      if (isEdit) {
        setListaReservas(listaReservas.map(r => r.id === nuevaReserva.id ? nuevaReserva : r));
      } else {
        setListaReservas([...listaReservas, reservaConId]);
      }
    }

    if (!isEdit) {
      const nuevoMov = {
        id: Date.now() + 1,
        desc: `Reserva Hab ${nuevaReserva.habs} - ${nuevaReserva.cliente}`,
        tipo: "Ingreso",
        metodo: "Efectivo",
        valor: nuevaReserva.total,
        hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMovimientos([nuevoMov, ...movimientos]);

      const nuevaFac = {
        id: Date.now() + 2,
        cliente: nuevaReserva.cliente,
        nit: "Pendiente",
        numFactura: `FAC-00${facturasGeneradas.length + 1}`,
        metodo: "Efectivo",
        valor: nuevaReserva.total,
        fecha: nuevaReserva.checkIn
      };
      setFacturasGeneradas([nuevaFac, ...facturasGeneradas]);
    }
  };

  const agregarMovimiento = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const nuevoMov = {
      id: Date.now(),
      desc: formData.get("desc"),
      tipo: formData.get("tipo"),
      metodo: formData.get("metodo"),
      valor: parseFloat(formData.get("valor")),
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMovimientos([nuevoMov, ...movimientos]);
    setIsCajaModalOpen(false);
  };

  const generarFactura = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const nuevaFac = {
      id: Date.now(),
      cliente: formData.get("cliente"),
      nit: formData.get("nit"),
      numFactura: `FAC-00${facturasGeneradas.length + 1}`,
      metodo: formData.get("metodo"),
      valor: parseFloat(formData.get("valor")),
      fecha: new Date().toISOString().split('T')[0]
    };
    setFacturasGeneradas([nuevaFac, ...facturasGeneradas]);
    
    // Al generar factura manual también entra a caja
    const autoMov = {
      id: Date.now() + 1,
      desc: `Factura ${nuevaFac.numFactura} - ${nuevaFac.cliente}`,
      tipo: "Ingreso",
      metodo: nuevaFac.metodo,
      valor: nuevaFac.valor,
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMovimientos([autoMov, ...movimientos]);
    setIsFacturaModalOpen(false);
  };

  const confirmarCierreCaja = () => {
    alert("Caja cerrada exitosamente. Generando reporte Z...");
    setMovimientos([]); 
    setIsCierreModalOpen(false);
  };

  // --- RENDERIZADO DE PANELES ---
  const renderCajaDiaria = () => {
    const ingresos = movimientos.filter(m => m.tipo === "Ingreso").reduce((acc, m) => acc + m.valor, 0);
    const egresos = movimientos.filter(m => m.tipo === "Egreso").reduce((acc, m) => acc + m.valor, 0);
    const saldoFinal = ingresos - egresos;
    
    return (
      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 className="panel-title">Caja Diaria</h3>
            <p className="panel-subtitle">Control de efectivo y medios de pago</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-primary" onClick={() => setIsCajaModalOpen(true)} style={{backgroundColor: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer'}}>+ Nuevo Movimiento</button>
            <button className="btn-outline" onClick={() => setIsCierreModalOpen(true)} style={{padding: '10px 20px', borderRadius: '8px', border: '1px solid #000', cursor: 'pointer', fontWeight: 'bold'}}>Cierre de Caja</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '25px' }}>
          <div className="card-money" style={{padding: '20px', border: '1px solid #eee', borderRadius: '12px'}}>
            <small style={{color: '#28a745'}}> Total Ingresos</small>
            <h2 style={{margin: '5px 0'}}>${ingresos.toLocaleString()}</h2>
          </div>
          <div className="card-money" style={{padding: '20px', border: '1px solid #eee', borderRadius: '12px'}}>
            <small style={{color: '#dc3545'}}> Total Egresos</small>
            <h2 style={{margin: '5px 0'}}>${egresos.toLocaleString()}</h2>
          </div>
          <div className="card-money" style={{padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '12px', borderLeft: '5px solid #000'}}>
            <small style={{color: '#666', fontWeight: 'bold'}}>Saldo en Caja</small>
            <h2 style={{margin: '5px 0'}}>${saldoFinal.toLocaleString()}</h2>
          </div>
        </div>
        <div className="lista-movimientos">
          {movimientos.length === 0 ? <p style={{color: '#999', textAlign: 'center', padding: '20px'}}>No hay movimientos registrados.</p> : 
            movimientos.map(m => (
              <div key={m.id} style={{display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #f9f9f9', alignItems: 'center'}}>
                <div><strong>{m.desc}</strong><br/><small style={{color: '#999'}}>{m.metodo} · {m.hora}</small></div>
                <span style={{fontWeight: 'bold', color: m.tipo === 'Ingreso' ? '#28a745' : '#dc3545'}}>
                  {m.tipo === 'Ingreso' ? '+' : '-'}${m.valor.toLocaleString()}
                </span>
              </div>
            ))
          }
        </div>
      </div>
    );
  };

  const renderHuespedes = () => (
    <div className="panel">
      <h3 className="panel-title">Directorio de Huéspedes</h3>
      <p className="panel-subtitle">Base de datos de clientes registrados</p>
      <table style={{width: '100%', marginTop: '20px', borderCollapse: 'collapse'}}>
        <thead>
          <tr style={{textAlign: 'left', borderBottom: '2px solid #eee', color: '#666'}}>
            <th style={{padding: '12px'}}>Nombre</th>
            <th>Contacto</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredHuespedes.map(h => (
            <tr key={h.id} style={{borderBottom: '1px solid #eee'}}>
              <td style={{padding: '12px'}}><strong>{h.nombre || h.Nombre}</strong></td>
              <td>{(h.email || h.Email) || 'N/A'}<br/><small>{(h.telefono || h.Telefono) || 'S/T'}</small></td>
              <td>{h.telefono || h.telefono || 'S/T'}</td>
              <td><button style={{padding: '5px 10px', borderRadius: '5px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer'}}>Ver Perfil</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderMainPanel = () => {
    if (activeItem === "plano") return <PlanoOcupacion onOpenModal={(room) => { setReservaSeleccionada(null); setPresetRoom(room || null); setIsModalOpen(true); }} onSelectReserva={(res) => { setReservaSeleccionada(res); setPresetRoom(null); setIsModalOpen(true); }} reservas={listaReservas} habitaciones={activeProperty?.rooms || []} />;
    
    if (activeItem === "reservas") return (
      <div className="panel">
        <h3 className="panel-title">Informe Detallado de Reservas</h3>
        <table style={{width: '100%', marginTop: '20px', borderCollapse: 'collapse', fontSize: '14px'}}>
          <thead>
            <tr style={{textAlign: 'left', borderBottom: '2px solid #eee', color: '#666'}}>
              <th style={{padding:'12px'}}>Huésped / Contacto</th>
              <th>Hab.</th>
              <th>Estancia</th>
              <th>Pers.</th>
              <th>Precio Noche</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {listaReservas.map(res => (
              <tr key={res.id} style={{borderBottom: '1px solid #eee'}}>
                <td style={{padding:'12px'}}>
                  <strong>{res.cliente}</strong><br/>
                  <small style={{color: '#888'}}>{res.email}</small>
                </td>
                <td><span style={{background: '#f0f4ff', padding: '2px 8px', borderRadius: '4px'}}>{res.habs}</span></td>
                <td>{res.noches} nts <br/> <small>{res.checkIn} / {res.checkOut}</small></td>
                <td>{res.adultos}A + {res.menores}N</td>
                <td>${(res.precioNoche || 0).toLocaleString()}</td>
                <td style={{fontWeight:'bold', color: '#003399'}}>${res.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

    if (activeItem === "caja") return renderCajaDiaria();

    if (activeItem === "facturas") return (
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
            <h3 className="panel-title">Facturación</h3>
            <button className="btn-primary" onClick={() => setIsFacturaModalOpen(true)} style={{backgroundColor: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer'}}>+ Nueva Factura</button>
          </div>
          <div className="facturas-lista" style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
            {facturasGeneradas.map((fac) => (
              <div key={fac.id} style={{display: 'flex', justifyContent: 'space-between', padding: '15px', border: '1px solid #eee', borderRadius: '12px', alignItems: 'center'}}>
                <div>
                    <strong>{fac.cliente}</strong><br/>
                    <small>{fac.numFactura} | {fac.nit}</small>
                </div>
                <div style={{textAlign: 'right'}}>
                    <span style={{fontWeight: 'bold', display: 'block'}}>${fac.valor.toLocaleString()}</span>
                    <small style={{color: '#28a745'}}>Pagada</small>
                </div>
              </div>
            ))}
          </div>
        </div>
    );

    if (activeItem === "huespedes") return renderHuespedes();
    if (activeItem === "propiedades") return <Propiedades properties={properties} setProperties={setProperties} currentProperty={currentProperty} setCurrentProperty={setCurrentProperty} />;
    if (activeItem === "usuarios") return <Usuarios users={users} setUsers={setUsers} />;
    if (activeItem === "configuraciones") return <Configuraciones user={user} users={users} setUsers={setUsers} />;
    return <ReporteHab onOpenModal={() => setIsModalOpen(true)} reservas={listaReservas} habitaciones={currentProperty?.rooms || []} />;
  };

  return (
    <div className="layout">
      <Sidebar
        activeItem={activeItem}
        onSelect={setActiveItem}
        currentProperty={currentProperty}
        properties={properties}
        onPropertyChange={setCurrentProperty}
      />

      <main className="layout-main">
        <div className="navbar-container" style={{padding: '20px', background: '#fff', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
                <h1 style={{fontSize: '1.5rem', margin: 0}}>{activeItem === "dashboard" ? `Dashboard - ${currentProperty?.name || "Hotel Platimun"}` : activeItem.toUpperCase()}</h1>
                <small style={{color: '#999'}}>24 Abril 2026</small>
            </div>
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                <input 
                    type="text" 
                    placeholder="Buscar huésped..." 
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        if (activeItem !== "huespedes") setActiveItem("huespedes");
                    }}
                    style={{padding: '10px 20px', borderRadius: '25px', border: '1px solid #eee', width: '300px'}}
                />
                <button className="btn-primary" onClick={() => setIsModalOpen(true)} style={{backgroundColor: '#003399', color: '#fff', padding: '10px 25px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold'}}>+ Nueva Reserva</button>
                <button onClick={onLogout} className="main-btn" style={{padding: '10px 20px', borderRadius: '12px'}}>Cerrar sesión</button>
            </div>
        </div>

        <section className="content" style={{padding: '20px'}}>
          {activeItem === "dashboard" && (
            <>
              <KPIGrid stats={stats} />

              <section className="grid-2-1">
                <ReporteHab onOpenModal={() => setIsModalOpen(true)} reservas={listaReservas} habitaciones={activeProperty?.rooms || []} />
                <div className="panel-stack">
                  <PaymentsList movimientos={movimientos} />

                  <div className="panel">
                    <h3 className="panel-title">Resumen General</h3>
                    <div className="list-item" style={{padding:'18px 0'}}>
                      <span>Check-ins hoy</span>
                      <strong>{resumenGeneral.checkInsHoy}</strong>
                    </div>
                    <div className="list-item" style={{padding:'18px 0'}}>
                      <span>Check-outs hoy</span>
                      <strong>{resumenGeneral.checkOutsHoy}</strong>
                    </div>
                    <div className="list-item" style={{padding:'18px 0'}}>
                      <span>Reservas nuevas</span>
                      <strong>{resumenGeneral.reservasNuevas}</strong>
                    </div>
                    <div className="list-item" style={{padding:'18px 0', borderBottom:'none'}}>
                      <span>Pendientes</span>
                      <strong>{resumenGeneral.pendientes}</strong>
                    </div>
                  </div>
                </div>
              </section>

              <PropertiesList properties={properties} />
            </>
          )}

          {activeItem !== "dashboard" && (
            <section className="panel-unico">
              {renderMainPanel()}
            </section>
          )}
        </section>
      </main>

      {/* MODAL NUEVO MOVIMIENTO (CAJA) */}
      {isCajaModalOpen && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'400px'}}>
            <h3>Registrar Movimiento Manual</h3>
            <form onSubmit={agregarMovimiento} style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'15px'}}>
              <input name="desc" placeholder="Descripción" required style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
              <select name="tipo" style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}><option value="Ingreso">Ingreso (+)</option><option value="Egreso">Egreso (-)</option></select>
              <select name="metodo" style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}><option value="Efectivo">Efectivo</option><option value="Transferencia">Transferencia</option><option value="Tarjeta">Tarjeta</option></select>
              <input name="valor" type="number" placeholder="Valor $" required style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
              <div style={{display:'flex', gap:'10px'}}>
                <button type="submit" style={{flex:1, padding:'12px', background:'#000', color:'#fff', border:'none', borderRadius:'8px'}}>Guardar</button>
                <button type="button" onClick={() => setIsCajaModalOpen(false)} style={{flex:1, padding:'12px', background:'#eee', border:'none', borderRadius:'8px'}}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CIERRE DE CAJA */}
      {isCierreModalOpen && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.8)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'40px', borderRadius:'20px', width:'450px', textAlign:'center'}}>
            <h2 style={{marginBottom:'10px'}}>Cierre de Caja</h2>
            <p style={{color:'#666', marginBottom:'25px'}}>Resumen del turno actual</p>
            <div style={{background:'#f9f9f9', padding:'20px', borderRadius:'15px', marginBottom:'25px', textAlign:'left'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}><span>Total Ingresos:</span><strong style={{color:'#28a745'}}>${movimientos.filter(m=>m.tipo==="Ingreso").reduce((a,b)=>a+b.valor,0).toLocaleString()}</strong></div>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}><span>Total Egresos:</span><strong style={{color:'#dc3545'}}>${movimientos.filter(m=>m.tipo==="Egreso").reduce((a,b)=>a+b.valor,0).toLocaleString()}</strong></div>
              <hr style={{border:'0.5px solid #eee'}} />
              <div style={{display:'flex', justifyContent:'space-between', marginTop:'10px', fontSize:'1.2rem'}}><span>Saldo Final:</span><strong>${(movimientos.filter(m=>m.tipo==="Ingreso").reduce((a,b)=>a+b.valor,0) - movimientos.filter(m=>m.tipo==="Egreso").reduce((a,b)=>a+b.valor,0)).toLocaleString()}</strong></div>
            </div>
            <div style={{display:'flex', gap:'15px'}}>
              <button onClick={confirmarCierreCaja} style={{flex:2, padding:'15px', background:'#000', color:'#fff', border:'none', borderRadius:'10px', fontWeight:'bold', cursor:'pointer'}}>Confirmar y Cerrar</button>
              <button onClick={() => setIsCierreModalOpen(false)} style={{flex:1, padding:'15px', background:'#eee', border:'none', borderRadius:'10px', cursor:'pointer'}}>Volver</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FACTURA MANUAL */}
      {isFacturaModalOpen && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:2000}}>
          <div className="modal-content" style={{background:'#fff', padding:'30px', borderRadius:'15px', width:'400px'}}>
            <h3>Generar Factura Manual</h3>
            <form onSubmit={generarFactura} style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'15px'}}>
              <input name="cliente" placeholder="Cliente" required style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
              <input name="nit" placeholder="NIT / Cédula" required style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
              <input name="valor" type="number" placeholder="Valor $" required style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}} />
              <select name="metodo" style={{padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}><option value="Efectivo">Efectivo</option><option value="Transferencia">Transferencia</option></select>
              <button type="submit" style={{padding:'12px', background:'#000', color:'#fff', border:'none', borderRadius:'8px', fontWeight:'bold'}}>Generar Factura</button>
              <button type="button" onClick={() => setIsFacturaModalOpen(false)} style={{padding:'12px', background:'#eee', border:'none', borderRadius:'8px'}}>Cerrar</button>
            </form>
          </div>
        </div>
      )}

      <ModalReserva
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setReservaSeleccionada(null); setPresetRoom(null); }}
        onAddReserva={agregarReserva}
        currentProperty={activeProperty}
        reservaExistente={reservaSeleccionada}
        presetRoom={presetRoom}
      />
    </div>
  );
}

export default Dashboard;