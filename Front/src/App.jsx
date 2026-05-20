import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import "./App.css";

function App() {
  // 1. Estado de Usuario Autenticado
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("pms-user");
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      return null;
    }
  });

  const [properties, setProperties] = useState([]);
  const [currentProperty, setCurrentProperty] = useState(null);
  const [users, setUsers] = useState([]);

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const defaultAdmin = {
    id: 1,
    name: "Administrador",
    email: "admin@pms.com",
    password: "1234",
    role: "administrador",
    permissions: {
      dashboard: true,
      huespedes: true,
      reservas: true,
      plano: true,
      caja: true,
      facturas: true,
      propiedades: true,
      usuarios: true,
      configuraciones: true
    },
    createdAt: new Date().toISOString()
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/usuarios`);
        if (!response.ok) throw new Error("No users");

        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setUsers(data);
          return;
        }
      } catch (error) {
        console.warn("No se pudo cargar usuarios desde el API:", error);
      }

      const stored = localStorage.getItem("pms-users");
      let parsedUsers = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(parsedUsers)) parsedUsers = [];
      const otherUsers = parsedUsers.filter(u => u.email !== defaultAdmin.email);
      setUsers([defaultAdmin, ...otherUsers]);
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/propiedades`);
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data)) {
          const normalized = data.map(property => ({
            ...property,
            id: property.idPropiedad || property.IdPropiedad || property.id,
            name: property.nombre || property.Nombre,
            address: property.direccion || property.Direccion,
            rooms: property.habitaciones || []
          }));

          setProperties(normalized);
          if (!currentProperty && normalized.length > 0) {
            setCurrentProperty(normalized[0]);
          }
        }
      } catch (error) {
        console.warn("No se pudo cargar propiedades desde el API:", error);
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    const fetchRooms = async () => {
      if (!currentProperty?.id) return;
      if (currentProperty.rooms && currentProperty.rooms.length > 0) return;

      try {
        const response = await fetch(`${API_BASE_URL}/habitaciones?idPropiedad=${currentProperty.id}`);
        if (!response.ok) return;
        const data = await response.json();
        if (!Array.isArray(data)) return;

        const rooms = data.map(room => ({
          ...room,
          id: room.idHabitacion || room.IdHabitacion || room.id || room.Numero,
          numero: room.numero || room.Numero || room.id || room.numero,
          piso: room.piso || room.Piso || "1",
          tipo: room.tipo || room.Tipo || "",
          estadoActual: room.estadoActual || room.EstadoActual || "Disponible",
          Activa: room.activa || room.Activa || true
        }));

        const updatedProperties = properties.map(prop =>
          prop.id === currentProperty.id ? { ...prop, rooms } : prop
        );
        setProperties(updatedProperties);
        setCurrentProperty(prev => prev ? { ...prev, rooms } : prev);
      } catch (error) {
        console.warn("No se pudieron cargar habitaciones desde el API:", error);
      }
    };

    fetchRooms();
  }, [API_BASE_URL, currentProperty, properties]);

  // --- Persistencia ---
  useEffect(() => {
    localStorage.setItem("pms-user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("pms-users", JSON.stringify(users));
  }, [users]);

  return user ? (
    <Dashboard
      user={user}
      onLogout={() => setUser(null)}
      properties={properties}
      setProperties={setProperties}
      currentProperty={currentProperty}
      setCurrentProperty={setCurrentProperty}
      users={users}
      setUsers={setUsers}
    />
  ) : (
    <Login onLogin={setUser} users={users} />
  );
}

export default App;