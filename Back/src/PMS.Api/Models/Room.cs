namespace PMS.Api.Models
{
    public class Room
    {
        public int IdHabitacion { get; set; }
        public int IdPropiedad { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string Nombre { get; set; } = string.Empty;
        public string Tipo { get; set; } = string.Empty;
        public int Capacidad { get; set; } = 1;
        public decimal Precio { get; set; }
        public string Piso { get; set; } = string.Empty;
        public string EstadoActual { get; set; } = string.Empty;
        public bool Activa { get; set; } = true;
    }
}
