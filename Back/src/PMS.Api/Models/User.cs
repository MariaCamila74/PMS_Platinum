using System;
using System.Collections.Generic;
using System.Text.Json;

namespace PMS.Api.Models
{
    public class User
    {
        public int IdUsuario { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Rol { get; set; } = string.Empty;
        public string Permisos { get; set; } = "{}";
        public bool Activo { get; set; } = true;
        public DateTime FechaCreacion { get; set; } = DateTime.UtcNow;

        public Dictionary<string, bool> Permissions
        {
            get
            {
                if (string.IsNullOrWhiteSpace(Permisos))
                {
                    return new Dictionary<string, bool>();
                }

                try
                {
                    return JsonSerializer.Deserialize<Dictionary<string, bool>>(Permisos) ?? new Dictionary<string, bool>();
                }
                catch
                {
                    return new Dictionary<string, bool>();
                }
            }
            set => Permisos = JsonSerializer.Serialize(value ?? new Dictionary<string, bool>());
        }
    }
}
