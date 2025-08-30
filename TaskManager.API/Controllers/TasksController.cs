using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt;
using TaskManager.API.Models.Dtos;
using TaskManager.API.Services;

namespace TaskManager.API.Controllers;

/// <summary>
/// Controlador para las operaciones CRUD de tareas. Todos los endpoints
/// requieren autenticación y restringen las acciones al usuario logueado.
/// </summary>
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    /// <summary>
    /// Obtiene todas las tareas del usuario autenticado.
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetTasks()
    {
        int userId = GetUserId();
        var tasks = await _taskService.GetTasksAsync(userId);
        return Ok(tasks);
    }

    /// <summary>
    /// Obtiene una tarea específica por id. Devuelve 404 si no existe o
    /// pertenece a otro usuario.
    /// </summary>
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetTask(int id)
    {
        int userId = GetUserId();
        var task = await _taskService.GetTaskByIdAsync(id, userId);
        if (task == null) return NotFound();
        return Ok(task);
    }

    /// <summary>
    /// Crea una nueva tarea para el usuario autenticado.
    /// </summary>
    [HttpPost]
    public async Task<IActionResult> CreateTask([FromBody] TaskRequest request)
    {
        int userId = GetUserId();
        var task = await _taskService.CreateTaskAsync(request, userId);
        return CreatedAtAction(nameof(GetTask), new { id = task.Id }, task);
    }

    /// <summary>
    /// Actualiza una tarea existente. Devuelve 404 si no existe o pertenece a
    /// otro usuario.
    /// </summary>
    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateTask(int id, [FromBody] TaskRequest request)
    {
        int userId = GetUserId();
        var updated = await _taskService.UpdateTaskAsync(id, request, userId);
        if (updated == null) return NotFound();
        return Ok(updated);
    }

    /// <summary>
    /// Elimina una tarea existente. Devuelve 404 si no existe o pertenece a
    /// otro usuario.
    /// </summary>
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        int userId = GetUserId();
        bool removed = await _taskService.DeleteTaskAsync(id, userId);
        if (!removed) return NotFound();
        return NoContent();
    }

    /// <summary>
    /// Obtiene el identificador de usuario del token JWT. Lanza una
    /// excepción si no existe.
    /// </summary>
    private int GetUserId()
    {
        // Buscar el claim con el ID de usuario. Puede estar como NameIdentifier o como "sub".
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier) ?? User.FindFirst(JwtRegisteredClaimNames.Sub);
        if (userIdClaim == null)
        {
            throw new InvalidOperationException("No se pudo determinar el usuario actual a partir del token.");
        }
        return int.Parse(userIdClaim.Value);
    }
}