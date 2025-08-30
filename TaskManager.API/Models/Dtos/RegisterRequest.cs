using System.ComponentModel.DataAnnotations;

namespace TaskManager.API.Models.Dtos;

/// <summary>
/// DTO utilizado para la creación de nuevos usuarios. Incluye los campos
/// necesarios para registrar un usuario en el sistema. La contraseña se
/// almacenará como hash en la base de datos.
/// </summary>
public class RegisterRequest
{
    [Required]
    [MaxLength(50)]
    public string Username { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(100)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MinLength(6)]
    public string Password { get; set; } = string.Empty;
}