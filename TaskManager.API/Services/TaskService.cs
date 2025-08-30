using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.Models;
using TaskManager.API.Models.Dtos;

namespace TaskManager.API.Services;

/// <summary>
/// Implementación de ITaskService. Gestiona la persistencia de tareas y
/// garantiza que los usuarios solo puedan acceder o modificar sus propias
/// tareas. Utiliza mapeo manual de entidades a DTOs para simplificar.
/// </summary>
public class TaskService : ITaskService
{
    private readonly TaskManagerContext _context;

    public TaskService(TaskManagerContext context)
    {
        _context = context;
    }

    /// <inheritdoc />
    public async Task<IEnumerable<TaskResponse>> GetTasksAsync(int userId)
    {
        return await _context.Tasks
            .Where(t => t.UserId == userId)
            .OrderByDescending(t => t.CreatedAt)
            .Select(t => new TaskResponse
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                DueDate = t.DueDate,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt
            })
            .ToListAsync();
    }

    /// <inheritdoc />
    public async Task<TaskResponse?> GetTaskByIdAsync(int taskId, int userId)
    {
        var task = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == taskId && t.UserId == userId);
        return task is null ? null : MapToResponse(task);
    }

    /// <inheritdoc />
    public async Task<TaskResponse> CreateTaskAsync(TaskRequest request, int userId)
    {
        var now = DateTime.UtcNow;
        var task = new TaskItem
        {
            Title = request.Title,
            Description = request.Description,
            Status = string.IsNullOrWhiteSpace(request.Status) ? "Pending" : request.Status!,
            Priority = string.IsNullOrWhiteSpace(request.Priority) ? "Medium" : request.Priority!,
            DueDate = request.DueDate,
            CreatedAt = now,
            UpdatedAt = now,
            UserId = userId
        };
        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();
        return MapToResponse(task);
    }

    /// <inheritdoc />
    public async Task<TaskResponse?> UpdateTaskAsync(int taskId, TaskRequest request, int userId)
    {
        var task = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == taskId && t.UserId == userId);
        if (task == null) return null;

        task.Title = request.Title;
        task.Description = request.Description;
        if (!string.IsNullOrWhiteSpace(request.Status))
            task.Status = request.Status!;
        if (!string.IsNullOrWhiteSpace(request.Priority))
            task.Priority = request.Priority!;
        task.DueDate = request.DueDate;
        task.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return MapToResponse(task);
    }

    /// <inheritdoc />
    public async Task<bool> DeleteTaskAsync(int taskId, int userId)
    {
        var task = await _context.Tasks.FirstOrDefaultAsync(t => t.Id == taskId && t.UserId == userId);
        if (task == null) return false;

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();
        return true;
    }

    private static TaskResponse MapToResponse(TaskItem task) => new()
    {
        Id = task.Id,
        Title = task.Title,
        Description = task.Description,
        Status = task.Status,
        Priority = task.Priority,
        DueDate = task.DueDate,
        CreatedAt = task.CreatedAt,
        UpdatedAt = task.UpdatedAt
    };
}