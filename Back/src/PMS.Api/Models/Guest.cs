namespace PMS.Api.Models
{
    public class Guest
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string DocumentoIdentidad { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Pais { get; set; } = string.Empty;
        public string Idioma { get; set; } = string.Empty;
    }
}
