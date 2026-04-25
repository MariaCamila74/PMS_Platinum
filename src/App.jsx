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

  const defaultProperties = [
    {
      id: 1,
      name: "Hotel Platimun Medellín",
      address: "Carrera 43 # 7-50, Medellín",
      rooms: [
        { id: "101", nombre: "Hab. Triple 101", tipo: "Suite Ejecutiva", estado: "disponible" },
        { id: "102", nombre: "Hab. Twin 102", tipo: "Habitación Doble", estado: "disponible" },
        { id: "103", nombre: "Hab. Doble 103", tipo: "Habitación Doble", estado: "disponible" },
        { id: "104", nombre: "Hab. Triple 104", tipo: "Suite Ejecutiva", estado: "disponible" },
        { id: "105", nombre: "Hab. Triple 105", tipo: "Suite Ejecutiva", estado: "disponible" },
        { id: "106", nombre: "Hab. Twin 106", tipo: "Habitación Doble", estado: "disponible" },
        { id: "107", nombre: "Hab. Doble 107", tipo: "Habitación Doble", estado: "disponible" },
        { id: "108", nombre: "Hab. Triple 108", tipo: "Suite Ejecutiva", estado: "disponible" },
        { id: "109", nombre: "Hab. Nueva 109", tipo: "Habitación Doble", estado: "disponible" },
        { id: "201", nombre: "Hab. Quíntuple 201", tipo: "Habitación Familiar", estado: "disponible" },
        { id: "202", nombre: "Hab. Triple 202", tipo: "Suite Ejecutiva", estado: "disponible" },
        { id: "203", nombre: "Hab. Cuádruple 203", tipo: "Habitación Familiar", estado: "disponible" },
        { id: "204", nombre: "Hab. Cuádruple 204", tipo: "Habitación Familiar", estado: "disponible" },
        { id: "205", nombre: "Hab. Quíntuple 205", tipo: "Habitación Familiar", estado: "disponible" },
        { id: "206", nombre: "Hab. Triple 206", tipo: "Suite Ejecutiva", estado: "disponible" },
        { id: "207", nombre: "Hab. Quíntuple 207", tipo: "Habitación Familiar", estado: "disponible" },
        { id: "208", nombre: "Hab. Cuádruple 208", tipo: "Habitación Familiar", estado: "disponible" },
      ],
      roomTypes: [
        { id: 1, name: "Suite Ejecutiva", capacity: 3, price: 150000 },
        { id: 2, name: "Habitación Doble", capacity: 2, price: 120000 },
        { id: 3, name: "Habitación Individual", capacity: 1, price: 80000 },
        { id: 4, name: "Habitación Familiar", capacity: 5, price: 200000 }
      ]
    }
  ];

  const [properties, setProperties] = useState(() => {
    const stored = localStorage.getItem("pms-properties");
    return stored ? JSON.parse(stored) : defaultProperties;
  });

  const [currentProperty, setCurrentProperty] = useState(() => {
    const stored = localStorage.getItem("pms-current-property");
    return stored ? JSON.parse(stored) : defaultProperties[0];
  });

  // --- CORRECCIÓN CRÍTICA AQUÍ ---
  const [users, setUsers] = useState(() => {
    const defaultAdmin = {
      id: 1,
      name: "Administrador",
      email: "admin@hotelpms.com",
      password: "1234",
      role: "administrador",
      permissions: {
        dashboard: true, huespedes: true, reservas: true, plano: true, caja: true,
        facturas: true, propiedades: true, usuarios: true, configuraciones: true
      },
      createdAt: new Date().toISOString()
    };

    try {
      const stored = localStorage.getItem("pms-users");
      let parsedUsers = stored ? JSON.parse(stored) : [];
      
      if (!Array.isArray(parsedUsers)) parsedUsers = [];

      // Forzamos que el admin siempre esté en la lista para el Login
      const otherUsers = parsedUsers.filter(u => u.email !== defaultAdmin.email);
      return [defaultAdmin, ...otherUsers]; 
    } catch (e) {
      return [defaultAdmin];
    }
  });

  // --- Persistencia ---
  useEffect(() => {
    localStorage.setItem("pms-user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("pms-users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("pms-properties", JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem("pms-current-property", JSON.stringify(currentProperty));
  }, [currentProperty]);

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