namespace TaskManager.API.Models.Dtos;

/// <summary>
/// DTO devuelto tras un inicio de sesión exitoso. Incluye el token JWT y los
/// datos básicos del usuario autenticado. El frontend debe almacenar
/// temporalmente el token para autorizar solicitudes posteriores.
/// </summary>
public class LoginResponse
{
    public required string Token { get; set; }
    public required int UserId { get; set; }
    public required string Username { get; set; }
    public required string Email { get; set; }
}