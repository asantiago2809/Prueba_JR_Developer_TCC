using System.ComponentModel.DataAnnotations;

namespace TaskManager.API.Models.Dtos;

/// <summary>
/// DTO utilizado para la petición de inicio de sesión. Contiene el nombre de
/// usuario o correo electrónico y la contraseña en texto plano. La contraseña
/// será verificada por el servicio de usuarios.
/// </summary>
public class LoginRequest
{
    [Required]
    public string UsernameOrEmail { get; set; } = string.Empty;

    [Required]
    [MinLength(6)]
    public string Password { get; set; } = string.Empty;
}