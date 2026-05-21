using System.ComponentModel.DataAnnotations;

namespace PMS.Api.Models
{
    public class Facturas
    {
        [Key]
        public int IdFactura { get; set; }
        public int IdReserva { get; set; }
        public int IdHuesped { get; set; }
        public DateTime FechaEmision { get; set; } = DateTime.Now;
        public decimal TotalNoches { get; set; }
        public decimal MontoTotal { get; set; }
        public string EstadoPago { get; set; } = "Pendiente";
        public string MetodoPago { get; set; } = "Efectivo";
    }
}