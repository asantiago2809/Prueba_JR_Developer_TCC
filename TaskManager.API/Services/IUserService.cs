using TaskManager.API.Models.Dtos;
using TaskManager.API.Models;

namespace TaskManager.API.Services;

/// <summary>
/// Define las operaciones para gestionar usuarios, incluyendo registro,
/// autenticación y consulta de usuarios. La implementación debe encargarse
/// de la encriptación de contraseñas y la generación de tokens JWT.
/// </summary>
public interface IUserService
{
    Task<LoginResponse> RegisterAsync(RegisterRequest request);
    Task<LoginResponse> LoginAsync(LoginRequest request);
    Task<IEnumerable<User>> GetAllUsersAsync();
}