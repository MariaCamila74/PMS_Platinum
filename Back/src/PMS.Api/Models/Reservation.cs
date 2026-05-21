namespace PMS.Api.Models
{
    public class Reservation
    {
        public int IdReserva { get; set; }

        public int IdHuesped { get; set; }

        public int IdHabitacion { get; set; }

        public DateTime CheckIn { get; set; }

        public DateTime CheckOut { get; set; }

        public string? NumeroReserva { get; set; }

        public string? Notas { get; set; }

        public string? Estado { get; set; }
    }
}