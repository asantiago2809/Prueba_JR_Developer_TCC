using TaskManager.API.Models.Dtos;

namespace TaskManager.API.Services;

/// <summary>
/// Define operaciones para gestionar tareas. Incluye métodos para crear,
/// actualizar, obtener y eliminar tareas, así como filtrado sencillo. Las
/// implementaciones deben respetar la propiedad de la tarea (UserId).
/// </summary>
public interface ITaskService
{
    Task<IEnumerable<TaskResponse>> GetTasksAsync(int userId);
    Task<TaskResponse?> GetTaskByIdAsync(int taskId, int userId);
    Task<TaskResponse> CreateTaskAsync(TaskRequest request, int userId);
    Task<TaskResponse?> UpdateTaskAsync(int taskId, TaskRequest request, int userId);
    Task<bool> DeleteTaskAsync(int taskId, int userId);
}