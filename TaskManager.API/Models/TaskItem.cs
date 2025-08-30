using System.ComponentModel.DataAnnotations;

namespace TaskManager.API.Models;

/// <summary>
/// Entidad que representa una tarea en el sistema. Cada tarea pertenece a un
/// usuario y contiene información de título, descripción, estado, prioridad
/// y fechas de creación/actualización.
/// </summary>
public class TaskItem
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }
;
    [Required]
    [MaxLength(20)]
    public string Status { get; set; } = "Pending";

    [Required]
    [MaxLength(20)]
    public string Priority { get; set; } = "Medium";

    public DateTime? DueDate { get; set; }
;
    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }

    // Clave foránea al usuario propietario de la tarea
    public int UserId { get; set; }

    public User? User { get; set; }
;
}