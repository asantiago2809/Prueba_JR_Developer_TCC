using System.ComponentModel.DataAnnotations;

namespace TaskManager.API.Models.Dtos;

/// <summary>
/// DTO para crear o actualizar una tarea. Permite especificar título,
/// descripción, estado, prioridad y fecha de vencimiento. Algunos campos son
/// opcionales y se inicializarán en el backend si se omiten.
/// </summary>
public class TaskRequest
{
    [Required]
    [MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }
;
    [MaxLength(20)]
    public string? Status { get; set; }
;
    [MaxLength(20)]
    public string? Priority { get; set; }
;
    public DateTime? DueDate { get; set; }
;
}