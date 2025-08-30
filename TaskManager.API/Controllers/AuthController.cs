using Microsoft.AspNetCore.Mvc;
using TaskManager.API.Models.Dtos;
using TaskManager.API.Services;

namespace TaskManager.API.Controllers;

/// <summary>
/// Controlador responsable del flujo de autenticación. Permite registrar
/// nuevos usuarios y autenticarlos para obtener un token JWT. No requiere
/// autorización previa.
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IUserService _userService;

    public AuthController(IUserService userService)
    {
        _userService = userService;
    }

    /// <summary>
    /// Registra un nuevo usuario y devuelve el token de autenticación.
    /// </summary>
    /// <param name="request">Datos del usuario a crear</param>
    [HttpPost("register")]
    public async Task<ActionResult<LoginResponse>> Register([FromBody] RegisterRequest request)
    {
        var response = await _userService.RegisterAsync(request);
        return Ok(response);
    }

    /// <summary>
    /// Autentica a un usuario existente y devuelve su token JWT.
    /// </summary>
    /// <param name="request">Credenciales de inicio de sesión</param>
    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginRequest request)
    {
        var response = await _userService.LoginAsync(request);
        return Ok(response);
    }
}