# Sistema de Gestión de Tareas con IA

Este repositorio contiene la implementación del proyecto de evaluación JR Developer de TCC. El objetivo es desarrollar una aplicación web completa para gestionar tareas corporativas con enfoque en buenas prácticas, uso de herramientas de inteligencia artificial y una arquitectura limpia.

## Estructura del repositorio

```
task_manager_dotnet/
├── TaskManager.API/        # Proyecto backend en .NET 8 Web API
│   ├── Controllers/        # Controladores REST
│   ├── Data/              # DbContext y configuraciones de EF Core
│   ├── Middleware/        # Middleware personalizado de excepciones
│   ├── Models/            # Entidades de dominio y DTOs
│   ├── Services/          # Lógica de negocio y generación de JWT
│   ├── appsettings.json   # Configuraciones (conexión, JWT, logging)
│   ├── Program.cs         # Configuración de la aplicación ASP.NET Core
│   └── TaskManager.API.csproj
├── database/
│   └── oracle_schema.sql   # Script SQL para crear las tablas en Oracle
├── docs/
│   ├── user_stories.md     # Historias de usuario y criterios de aceptación
│   ├── architecture.md     # Descripción y diagrama de arquitectura
│   └── IA_report.md        # Reporte del uso de IA en el desarrollo
└── README.md               # Este archivo
```

## Requisitos previos

- **.NET 8 SDK**: Descargue e instale el SDK desde [dotnet.microsoft.com](https://dotnet.microsoft.com/).  
- **Oracle Database**: Puede utilizar Oracle XE para pruebas. Asegúrese de tener un usuario y una instancia disponibles.  
- **Node.js y Angular CLI** (para el frontend, si se desarrolla): Requiere Node 18+ y Angular CLI 17.

## Configuración del backend

1. **Clonar el repositorio** y navegar al directorio `TaskManager.API`:

   ```bash
   git clone <url-del-repo>
   cd task_manager_dotnet/TaskManager.API
   ```

2. **Configurar la conexión a la base de datos**: Abra el archivo `appsettings.json` y modifique la cadena de conexión `DefaultConnection` con los datos de su entorno Oracle (usuario, contraseña, host y servicio). Ajuste la clave secreta del JWT (`SecretKey`) por una cadena alfanumérica segura.

3. **Restaurar paquetes y compilar**:

   ```bash
   dotnet restore
   dotnet build
   ```

4. **Crear el esquema de base de datos**: Ejecute el script `database/oracle_schema.sql` en su instancia de Oracle. Por ejemplo, utilizando la herramienta `sqlplus`:

   ```bash
   sqlplus task_user/task_password@localhost:1521/ORCLPDB1 @../database/oracle_schema.sql
   ```

5. **Ejecutar la API**:

   ```bash
   dotnet run
   ```

   La API estará disponible por defecto en `https://localhost:5001` (o `http://localhost:5000` si deshabilita HTTPS). Navegue a `/swagger` para acceder a la documentación interactiva y probar los endpoints.

## Principales endpoints

Los endpoints se agrupan por recurso. Todos los endpoints bajo `/api/tasks` y `/api/users` requieren un token JWT en el encabezado `Authorization`.

| Método | Endpoint               | Descripción                                       |
|-------|------------------------|---------------------------------------------------|
| POST  | `/api/auth/register`   | Registro de nuevo usuario                         |
| POST  | `/api/auth/login`      | Inicio de sesión y obtención de token JWT         |
| GET   | `/api/users`           | Obtiene todos los usuarios (requiere token)       |
| GET   | `/api/tasks`           | Lista de tareas del usuario autenticado           |
| GET   | `/api/tasks/{id}`      | Detalle de tarea por ID                           |
| POST  | `/api/tasks`           | Crea una nueva tarea                              |
| PUT   | `/api/tasks/{id}`      | Actualiza una tarea existente                     |
| DELETE| `/api/tasks/{id}`      | Elimina una tarea                                 |

Para realizar peticiones autenticadas, incluya el token obtenido en `/api/auth/login` en el encabezado:

```http
Authorization: Bearer <su_token_jwt>
```

## Desarrollo del frontend (opcional)

El frontend debe construirse con Angular 17 y puede alojarse en un proyecto separado. Se recomienda seguir la estructura propuesta en la prueba técnica (`core`, `shared`, `features/tasks`, `features/auth`, `layouts`). Los componentes deben consumir la API a través de servicios Angular (`HttpClient`) y manejar el token JWT con un interceptor.

## Licencia y créditos

Este proyecto se ha desarrollado como parte de una **prueba técnica**. El código se proporciona con fines educativos y puede ser adaptado para proyectos reales. Para más información, consulte los documentos en la carpeta `docs`.