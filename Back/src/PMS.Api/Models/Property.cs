using System.Collections.Generic;

namespace PMS.Api.Models
{
    public class Property
    {
        public int IdPropiedad { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Direccion { get; set; } = string.Empty;
        public string Pais { get; set; } = string.Empty;
        public string Moneda { get; set; } = string.Empty;
        public bool Activa { get; set; } = true;
        public IEnumerable<Room>? Habitaciones { get; set; }
    }
}
