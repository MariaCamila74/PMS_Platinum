using System.ComponentModel.DataAnnotations;

namespace PMS.Api.Models
{
    public class Huesped
    {
        [Key]
        public int IdHuesped { get; set; }
        public string NombreCompleto { get; set; } = string.Empty;
        public string DocumentoIdentidad { get; set; } = string.Empty;
        public string? Telefono { get; set; }
        public string? Email { get; set; }
        public string? Pais { get; set; } = "Colombia";
        public string? Idioma { get; set; } = "Español";
    }
}