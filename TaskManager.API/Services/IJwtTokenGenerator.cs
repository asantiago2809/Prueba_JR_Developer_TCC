using TaskManager.API.Models;

namespace TaskManager.API.Services;

/// <summary>
/// Generador de tokens JWT. La implementación encapsula la lógica para
/// construir un token seguro utilizando la clave configurada en appsettings.
/// </summary>
public interface IJwtTokenGenerator
{
    string GenerateToken(User user);
}