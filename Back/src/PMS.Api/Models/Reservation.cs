namespace PMS.Api.Models
{
    public class Reservation
    {
        public int IdReserva { get; set; }
        public int IdHuesped { get; set; }
        public int IdHabitacion { get; set; }
        public DateTime CheckIn { get; set; }
        public DateTime CheckOut { get; set; }
        public string NumeroReserva { get; set; } = string.Empty;
        public string Notas { get; set; } = string.Empty;
        public string Estado { get; set; } = string.Empty;

        // Campos adicionales del frontend (no se guardan en la BD, solo para referencia)
        public string Cliente { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
        public string Habs { get; set; } = string.Empty;
        public string DocumentoIdentidad { get; set; } = string.Empty;
        public string Pais { get; set; } = string.Empty;
        public string Idioma { get; set; } = string.Empty;
        public int Noches { get; set; }
        public int Adultos { get; set; }
        public int Menores { get; set; }
        public decimal PrecioNoche { get; set; }
        public decimal Total { get; set; }
        public DateTime FechaRegistro { get; set; }

        // Para compatibilidad con frontend
        public int Id 
        { 
            get => IdReserva;
            set => IdReserva = value;
        }
    }
}
