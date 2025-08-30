namespace TaskManager.API.Models.Dtos;

/// <summary>
/// DTO que representa una tarea devuelta al cliente. Incluye todos los campos
/// relevantes del modelo de dominio y permite al frontend mostrar la tarea
/// correctamente.
/// </summary>
public class TaskResponse
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
;
    public string Status { get; set; } = string.Empty;
    public string Priority { get; set; } = string.Empty;
    public DateTime? DueDate { get; set; }
;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}