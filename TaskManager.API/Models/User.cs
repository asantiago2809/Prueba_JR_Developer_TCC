using System.ComponentModel.DataAnnotations;

namespace TaskManager.API.Models;

/// <summary>
/// Entidad que representa a un usuario del sistema. Incluye el nombre de usuario,
/// correo electrónico, contraseña cifrada y rol. La contraseña no debe
/// exponerse fuera del backend y se almacena como hash.
/// </summary>
public class User
{
    public int Id { get; set; }

    [Required]
    [MaxLength(50)]
    public string Username { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string PasswordHash { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string Role { get; set; } = "User";

    public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
}