using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;
using TaskManager.API.Data;
using TaskManager.API.Models;
using TaskManager.API.Models.Dtos;

namespace TaskManager.API.Services;

/// <summary>
/// Implementa la gestión de usuarios utilizando Entity Framework Core.
/// Maneja el registro, la autenticación y la consulta de usuarios.
/// Las contraseñas se almacenan como hash SHA256. Para producción se
/// recomienda utilizar algoritmos más robustos (por ejemplo, BCrypt o Argon2).
/// </summary>
public class UserService : IUserService
{
    private readonly TaskManagerContext _context;
    private readonly IJwtTokenGenerator _jwtTokenGenerator;

    public UserService(TaskManagerContext context, IJwtTokenGenerator jwtTokenGenerator)
    {
        _context = context;
        _jwtTokenGenerator = jwtTokenGenerator;
    }

    /// <inheritdoc />
    public async Task<LoginResponse> RegisterAsync(RegisterRequest request)
    {
        // Comprobar si el usuario o correo ya existe
        if (await _context.Users.AnyAsync(u => u.Username == request.Username || u.Email == request.Email))
        {
            throw new InvalidOperationException("Nombre de usuario o correo ya registrado.");
        }

        var user = new User
        {
            Username = request.Username,
            Email = request.Email,
            PasswordHash = HashPassword(request.Password),
            Role = "User"
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        var token = _jwtTokenGenerator.GenerateToken(user);
        return new LoginResponse
        {
            Token = token,
            UserId = user.Id,
            Username = user.Username,
            Email = user.Email
        };
    }

    /// <inheritdoc />
    public async Task<LoginResponse> LoginAsync(LoginRequest request)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Username == request.UsernameOrEmail || u.Email == request.UsernameOrEmail);

        if (user is null || !VerifyPassword(request.Password, user.PasswordHash))
        {
            throw new InvalidOperationException("Credenciales inválidas.");
        }

        var token = _jwtTokenGenerator.GenerateToken(user);
        return new LoginResponse
        {
            Token = token,
            UserId = user.Id,
            Username = user.Username,
            Email = user.Email
        };
    }

    /// <inheritdoc />
    public async Task<IEnumerable<User>> GetAllUsersAsync() => await _context.Users.ToListAsync();

    // Generar hash SHA256 para la contraseña.
    private static string HashPassword(string password)
    {
        using var sha256 = SHA256.Create();
        var bytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToHexString(bytes);
    }

    // Verificar contraseña comparando el hash almacenado con el hash generado.
    private static bool VerifyPassword(string password, string storedHash)
    {
        var hashOfInput = HashPassword(password);
        return hashOfInput.Equals(storedHash, StringComparison.OrdinalIgnoreCase);
    }
}