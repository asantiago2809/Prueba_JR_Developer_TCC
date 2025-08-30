using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskManager.API.Services;

namespace TaskManager.API.Controllers;

/// <summary>
/// Controlador para gestionar usuarios. Para efectos de la prueba, sólo
/// expone un endpoint para obtener todos los usuarios registrados. Se
/// limita a usuarios autenticados.
/// </summary>
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly IUserService _userService;

    public UsersController(IUserService userService)
    {
        _userService = userService;
    }

    /// <summary>
    /// Obtiene la lista completa de usuarios registrados. Útil para
    /// administradores o para pruebas de funcionalidad. Requiere estar
    /// autenticado.
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _userService.GetAllUsersAsync();
        return Ok(users.Select(u => new { u.Id, u.Username, u.Email, u.Role }));
    }
}