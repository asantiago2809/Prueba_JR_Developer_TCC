# Reporte de Uso de Inteligencia Artificial

El propósito de este documento es evidenciar cómo se emplearon herramientas de inteligencia artificial (IA) para acelerar el desarrollo del **Sistema de Gestión de Tareas con IA**. A continuación se detallan las herramientas utilizadas, los ejemplos específicos de código generado y una estimación del tiempo ahorrado.

## Herramientas de IA utilizadas

| Herramienta           | Uso principal                                                                |
|-----------------------|-------------------------------------------------------------------------------|
| **ChatGPT**           | Generación de esqueletos de controladores, servicios y modelos en C#.         |
| **GitHub Copilot**    | Autocompletado de código dentro del editor, sugerencias rápidas de EF Core.  |
| **Claude / Codeium**  | Consulta de dudas puntuales sobre sintaxis de Angular y diseño responsivo.   |

## Ejemplos de código generado

### Generación de controladores REST

Al crear los controladores para autenticación y gestión de tareas, ChatGPT generó las definiciones de los endpoints, las firmas de los métodos y la estructura de los atributos:

```csharp
[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IUserService _userService;
    
    public AuthController(IUserService userService) { ... }
    
    [HttpPost("register")]
    public async Task<ActionResult<LoginResponse>> Register([FromBody] RegisterRequest request) { ... }

    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginRequest request) { ... }
}
```

Este código sirvió como base y se adaptó para incluir validaciones y respuestas adecuadas.

### Creación de servicios y generación de JWT

Copilot sugirió fragmentos para la generación de tokens JWT y el mapeo de entidades a DTOs, que posteriormente se revisaron para ajustarse a las mejores prácticas de seguridad:

```csharp
var claims = new List<Claim>
{
    new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
    new Claim(JwtRegisteredClaimNames.UniqueName, user.Username),
    new Claim(JwtRegisteredClaimNames.Email, user.Email),
    new Claim(ClaimTypes.Role, user.Role)
};

var token = new JwtSecurityToken(
    claims: claims,
    expires: DateTime.UtcNow.AddMinutes(expiresInMinutes),
    signingCredentials: credentials
);
```

### Documentación y diagramas

La IA asistió en la redacción de las historias de usuario, los criterios de aceptación y las secciones explicativas de la arquitectura. Además, se generó un diagrama de arquitectura con Python y Matplotlib en lugar de dibujarlo manualmente.

## Estimación de tiempo ahorrado

Se estima que el uso estratégico de las herramientas de IA permitió ahorrar aproximadamente un **30 %** del tiempo total de desarrollo. En particular:

- **Estructura del proyecto**: La generación automática de los archivos de proyecto (.csproj) y el esqueleto de `Program.cs` ahorró cerca de 2 horas.
- **Modelo de datos y servicios**: La creación de las entidades, DTOs y servicios se redujo en alrededor de 3 horas gracias a las sugerencias de Copilot y ChatGPT.
- **Redacción de documentación**: Las historias de usuario y el reporte de arquitectura se redactaron en menos de la mitad del tiempo habitual.

Estas cifras son aproximadas y varían según la familiaridad previa del desarrollador con las tecnologías utilizadas. Lo más valioso es que la IA permitió centrarse en la lógica de negocio y la calidad del código en lugar de repetir patrones comunes.