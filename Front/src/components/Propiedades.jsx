import { useState, useEffect } from "react";

function Propiedades({
  properties,
  setProperties,
  currentProperty,
  setCurrentProperty
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);

  const [selectedProperty, setSelectedProperty] = useState(
    currentProperty || null
  );

  const [newProperty, setNewProperty] = useState({
    name: "",
    address: "",
    country: "",
    currency: ""
  });

  const [newRoom, setNewRoom] = useState({
    id: "",
    nombre: "",
    tipo: "",
    capacity: 1,
    price: 0
  });

  const [createStatus, setCreateStatus] = useState(null);
  const [createError, setCreateError] = useState(null);

  const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchProperties = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/propiedades`
      );

      if (!response.ok) return;

      const data = await response.json();

      if (!Array.isArray(data)) return;

      const normalized = data.map((property) => ({
        ...property,

        id:
          property.idPropiedad ||
          property.IdPropiedad ||
          property.id,

        name:
          property.nombre ||
          property.Nombre ||
          property.name ||
          "",

        address:
          property.direccion ||
          property.Direccion ||
          property.address ||
          "",

        activa:
          property.activa ??
          property.Activa ??
          true,

        country:
          property.pais ||
          property.Pais ||
          property.country ||
          property.Country ||
          "",

        currency:
          property.moneda ||
          property.Moneda ||
          property.currency ||
          property.Currency ||
          "",

        rooms: property.habitaciones || property.rooms || [],

        roomTypes: getRoomTypesFromRooms(
          property.habitaciones || property.rooms || []
        )
      }));

      setProperties(normalized);

      if (
        !currentProperty &&
        normalized.length > 0
      ) {
        setCurrentProperty(normalized[0]);
        setSelectedProperty(normalized[0]);
      }
    } catch (error) {
      console.warn(
        "No se pudo cargar propiedades:",
        error
      );
    }
  };

  useEffect(() => {
    if (currentProperty) {
      setSelectedProperty(currentProperty);
    } else if (properties.length > 0) {
      setSelectedProperty(properties[0]);
    }
  }, [currentProperty, properties]);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    const fetchRooms = async () => {
      if (!selectedProperty?.id) return;

      try {
        const response = await fetch(
          `${API_BASE_URL}/habitaciones?idPropiedad=${selectedProperty.id}`
        );

        if (!response.ok) return;

        const data = await response.json();

        if (!Array.isArray(data)) return;

        const normalizedRooms = data.map(
          (room) => ({
            ...room,

            id:
              room.idHabitacion ||
              room.IdHabitacion ||
              room.id ||
              room.Numero,

            numero:
              room.numero ||
              room.Numero ||
              room.id ||
              "",

            piso:
              room.piso ||
              room.Piso ||
              "1",

            tipo:
              room.tipo ||
              room.Tipo ||
              "",

            estado:
              room.estadoActual ||
              room.EstadoActual ||
              "Disponible",

            activa:
              room.activa ??
              room.Activa ??
              true
          })
        );

        const updatedProperties =
          properties.map((prop) =>
            prop.id === selectedProperty.id
              ? {
                ...prop,
                rooms: normalizedRooms
              }
              : prop
          );

        setProperties(updatedProperties);

        setSelectedProperty((prev) =>
          prev
            ? {
              ...prev,
              rooms: normalizedRooms
            }
            : prev
        );
      } catch (error) {
        console.warn(
          "No se pudieron cargar habitaciones:",
          error
        );
      }
    };

    fetchRooms();
  }, [selectedProperty]);

  const getRoomTypesFromRooms = (
    rooms
  ) => {
    const uniqueTypes = Array.from(
      new Set(
        (rooms || [])
          .map(
            (room) =>
              room.tipo || room.Tipo
          )
          .filter(Boolean)
      )
    );

    return uniqueTypes.map(
      (name, index) => ({
        id: `type-${index}-${name}`,
        name,
        capacity: 0,
        price: 0
      })
    );
  };

  const normalizeProperty = (
    property
  ) => {
    const rooms =
      property.habitaciones ||
      property.rooms ||
      [];

    return {
      ...property,

      id:
        property.idPropiedad ||
        property.IdPropiedad ||
        property.id,

      name:
        property.nombre ||
        property.Nombre ||
        property.name ||
        "",

      address:
        property.direccion ||
        property.Direccion ||
        property.address ||
        "",

      country:
        property.pais ||
        property.Pais ||
        property.country ||
        property.Country ||
        "",

      currency:
        property.moneda ||
        property.Moneda ||
        property.currency ||
        property.Currency ||
        "",

      activa:
        property.activa ??
        property.Activa ??
        true,

      rooms,

      roomTypes: getRoomTypesFromRooms(rooms)
    };
  };

  const formatPrice = (price) => {
    const value = Number(price ?? 0);
    return Number.isFinite(value)
      ? value.toLocaleString()
      : "0";
  };

  const openCreatePropertyModal = () => {
    setEditingProperty(null);
    setNewProperty({
      name: "",
      address: "",
      country: "",
      currency: ""
    });
    setCreateError(null);
    setCreateStatus(null);
    setIsModalOpen(true);
  };

  const openEditPropertyModal = (property) => {
    setEditingProperty(property);
    setNewProperty({
      name: property.name || "",
      address: property.address || "",
      country: property.country || property.Pais || property.pais || "",
      currency: property.currency || property.Moneda || property.moneda || ""
    });
    setCreateError(null);
    setCreateStatus(null);
    setIsModalOpen(true);
  };

const updateProperty = async () => {
    if (
      !newProperty.name ||
      !newProperty.address ||
      !editingProperty
    ) {
      setCreateError(
        "Completa nombre y dirección"
      );
      return;
    }

    setCreateError(null);
    setCreateStatus("loading");

    try {
      const response = await fetch(
        `${API_BASE_URL}/propiedades/${editingProperty.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            IdPropiedad: editingProperty.id,
            Nombre: newProperty.name,
            Direccion: newProperty.address,
            Pais: newProperty.country,
            Moneda: newProperty.currency,
            Activa: editingProperty.activa ?? true
          })
        }
      );

      if (!response.ok) {
        throw new Error(
          "No se pudo actualizar la propiedad"
        );
      }

      await fetchProperties();
      setIsModalOpen(false);
      setEditingProperty(null);
      setCreateStatus("success");
    } catch (error) {
      console.warn(error);
      setCreateError(
        "Error al actualizar la propiedad"
      );
      setCreateStatus("error");
    }
  };

  const saveProperty = async () => {
    if (editingProperty) {
      return updateProperty();
    }

    if (
      !newProperty.name ||
      !newProperty.address
    ) {
      setCreateError(
        "Completa nombre y dirección"
      );
      return;
    }

    setCreateError(null);
    setCreateStatus("loading");

    try {
      const response = await fetch(
        `${API_BASE_URL}/propiedades`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            Nombre: newProperty.name,
            Direccion: newProperty.address,
            Pais: newProperty.country,
            Moneda: newProperty.currency,
            Activa: true
          })
        }
      );

      if (!response.ok) {
        throw new Error(
          "No se pudo crear la propiedad"
        );
      }

      await fetchProperties();
      setNewProperty({
        name: "",
        address: "",
        country: "",
        currency: ""
      });
      setIsModalOpen(false);
      setCreateStatus("success");
    } catch (error) {
      console.warn(error);
      setCreateError(
        "Error al crear la propiedad"
      );
      setCreateStatus("error");
    }
  };

    const addRoom = async () => {
      if (
        !newRoom.id ||
        !newRoom.nombre ||
        !newRoom.tipo ||
        !selectedProperty
      ) {
        return;
      }

      try {
        const response = await fetch(
          `${API_BASE_URL}/habitaciones`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              idPropiedad:
                selectedProperty.id,

              numero: newRoom.id,

              nombre: newRoom.nombre,

              tipo: newRoom.tipo,

              capacidad: newRoom.capacity,

              precio: newRoom.price,

              piso: "1",

              estadoActual:
                "Disponible",

              activa: true
            })
          }
        );

        if (!response.ok) {
          throw new Error(
            "No se pudo crear habitación"
          );
        }

        const created =
          await response.json();

        const room = {
          ...created,

          id:
            created.idHabitacion ||
            created.IdHabitacion ||
            created.id,

          numero:
            created.numero ||
            created.Numero ||
            newRoom.id,

          tipo:
            created.tipo ||
            created.Tipo ||
            newRoom.tipo,

          nombre: newRoom.nombre
        };

        const updatedRooms = [
          ...(selectedProperty.rooms || []),
          room
        ];
        const roomTypes = getRoomTypesFromRooms(updatedRooms);

        const updatedProperties = properties.map((prop) => {
          if (prop.id === selectedProperty.id) {
            return {
              ...prop,
              rooms: updatedRooms,
              roomTypes
            };
          }

          return prop;
        });

        setProperties(updatedProperties);

        setSelectedProperty((prev) =>
          prev
            ? {
                ...prev,
                rooms: updatedRooms,
                roomTypes
              }
            : prev
        );

        setNewRoom({
          id: "",
          nombre: "",
          tipo: "",
          capacity: 1,
          price: 0
        });
      } catch (error) {
        console.warn(error);
      }
    };

    return (
      <div className="panel">
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            marginBottom: "20px"
          }}
        >
          <div>
            <h3 className="panel-title">
              Propiedades
            </h3>

            <p className="panel-subtitle">
              Gestión de propiedades y
              habitaciones
            </p>
          </div>

          <button
            className="main-btn"
            onClick={openCreatePropertyModal}
          >
            + Nueva Propiedad
          </button>
        </div>

        <div className="properties-list">
          {properties.length === 0 ? (
            <div
              style={{
                padding: "40px 20px",
                textAlign: "center",
                color: "#666",
                border: "1px solid var(--border)",
                borderRadius: "18px",
                background: "#fafbff"
              }}
            >
              No hay propiedades registradas.
            </div>
          ) : (
            properties.map((prop) => {
              return (
                <div
                  key={prop.id}
                  className="property-card"
                >
                  <h4 className="property-card-title">
                    {prop.name}
                  </h4>

                  <p className="property-card-subtitle">
                    {prop.address}
                  </p>
                  <p className="property-card-subtitle" style={{ marginTop: '4px', fontSize: '0.92rem' }}>
                    {prop.country ? `${prop.country} · ` : ""}{prop.currency ? `${prop.currency}` : ""}
                  </p>

                  <div>
                    <strong>Habitaciones</strong>

                    <div className="property-card-roomtypes">
                      <span className="pill-tag">
                        Total: {prop.rooms?.length || 0}
                      </span>
                    </div>
                  </div>

                  <div className="property-card-actions">
                    <button
                      className="btn-secondary"
                      onClick={() =>
                        openEditPropertyModal(
                          prop
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      className="main-btn"
                      onClick={() => {
                        setSelectedProperty(
                          prop
                        );

                        setCurrentProperty(
                          prop
                        );

                        setIsRoomModalOpen(
                          true
                        );
                      }}
                    >
                      Habitaciones
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3 className="modal-title">
                  {editingProperty
                    ? "Editar Propiedad"
                    : "Nueva Propiedad"}
                </h3>
                <button
                  className="modal-close"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Cerrar"
                >
                  ×
                </button>
              </div>

              <div className="modal-body">
                <form
                  style={{ display: "flex", flexDirection: "column", gap: "18px" }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveProperty();
                  }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label>Nombre de la propiedad</label>
                      <input
                        className="form-input"
                        placeholder="Nombre de la propiedad"
                        value={newProperty.name}
                        onChange={(e) =>
                          setNewProperty((prev) => ({
                            ...prev,
                            name: e.target.value
                          }))
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Dirección</label>
                      <input
                        className="form-input"
                        placeholder="Dirección"
                        value={newProperty.address}
                        onChange={(e) =>
                          setNewProperty((prev) => ({
                            ...prev,
                            address: e.target.value
                          }))
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>País</label>
                      <input
                        className="form-input"
                        placeholder="Ej. Colombia"
                        value={newProperty.country}
                        onChange={(e) =>
                          setNewProperty((prev) => ({
                            ...prev,
                            country: e.target.value
                          }))
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Moneda</label>
                      <input
                        className="form-input"
                        placeholder="Ej. COP"
                        value={newProperty.currency}
                        onChange={(e) =>
                          setNewProperty((prev) => ({
                            ...prev,
                            currency: e.target.value
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="main-btn">
                      {editingProperty ? "Guardar Cambios" : "Crear Propiedad"}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setIsModalOpen(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                </form>

                {createError && (
                  <div className="form-row form-grid-full" style={{ color: "#dc2626" }}>
                    {createError}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

export default Propiedades;