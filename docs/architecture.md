# Arquitectura de la solución

Este documento describe la arquitectura propuesta para el **Sistema de Gestión de Tareas** basado en Angular y .NET, siguiendo las especificaciones de la prueba técnica. La arquitectura se divide en capas bien definidas para promover la separación de responsabilidades y facilitar el mantenimiento.

## Visión general

La aplicación se construye sobre una arquitectura cliente‑servidor clásica con tres componentes principales:

1. **Frontend (SPA)** – Implementado con Angular 17 y TypeScript. Consume la API y presenta la interfaz al usuario. Utiliza un gestor de estado para almacenar el token JWT y la información de usuario. Implementa enrutamiento dinámico, formularios reactivos y diseño responsivo con un framework UI (Angular Material o PrimeNG).
2. **API REST** – Desarrollada en .NET 8 con ASP.NET Core Web API. Expone endpoints para autenticación y gestión de tareas. Implementa validación, inyección de dependencias, manejo de excepciones y autenticación JWT. Utiliza Entity Framework Core con el proveedor de Oracle para la persistencia.
3. **Base de Datos** – Oracle Database 19c/Oracle XE. Almacena las tablas **USERS** y **TASKS** con relaciones y restricciones de integridad. Se utiliza un script SQL para crear el esquema inicial (ver `database/oracle_schema.sql`).

## Frontend Angular

El cliente está implementado en Angular 17 como una *Single Page Application*. Se organiza en carpetas siguiendo las mejores prácticas propuestas en la prueba【295796470646873†L145-L165】:

- `core`: contiene servicios y modelos reutilizables, incluyendo `AuthService`, `TaskService` y un interceptor para anexar tokens JWT a cada petición.
- `features`: agrupa los módulos funcionales `auth`, `tasks` y `dashboard`. Cada módulo se compone de componentes *stand‑alone* para simplificar las dependencias y mejorar la capacidad de carga perezosa.
- `layouts`: define componentes de diseño como `MainLayoutComponent`, que incluye una barra de navegación y un *router outlet* para las vistas protegidas.
- `app.routes.ts`: centraliza la configuración de enrutamiento, separando rutas públicas (login, registro) de rutas protegidas (tareas y dashboard).

### Diseño responsive

La interfaz se adapta a diferentes tamaños de pantalla utilizando CSS flexbox y *grid*. Se incluye un archivo `styles.css` que define variables de color, contenedores con anchos máximos y *media queries* para dispositivos móviles. Los componentes utilizan las capacidades responsive de Angular Material (tablas autoajustables, tarjetas adaptables y formularios con campos de ancho completo). El dashboard emplea una cuadrícula que se reorganiza automáticamente según el ancho de la pantalla para mostrar estadísticas【295796470646873†L62-L64】.

### Flujo de autenticación

El proceso de autenticación se gestiona en el cliente a través de `AuthService`, que almacena el token JWT en `localStorage` y expone un `BehaviorSubject` con el usuario activo. Un interceptor (`jwt-interceptor`) inserta el encabezado `Authorization` en todas las solicitudes HTTP salientes. Los componentes de login y registro son formularios reactivos que muestran mensajes de error cuando la validación falla. Tras iniciar sesión, el usuario es redirigido a la lista de tareas.

### Gestión de tareas y dashboard

La sección de tareas (`TaskListComponent`) muestra una tabla con operaciones CRUD básicas: creación, edición y eliminación. La información se obtiene mediante `TaskService`, que encapsula las llamadas a la API de .NET. El formulario de tareas (`TaskFormComponent`) sirve tanto para crear como para editar registros, según la presencia del parámetro `id` en la ruta. La vista de dashboard (`DashboardComponent`) calcula métricas como el número total de tareas, completadas, pendientes y próximas a vencer, actualizándose en tiempo real al obtener los datos del servidor.

La siguiente figura resume la interacción entre los componentes:

![Diagrama de arquitectura]({{file:file-8YdksvyktYYUq7LYHMTwCn}})

## Componentes del backend

### Controllers

Los controladores implementan los puntos de entrada de la API (`AuthController`, `UsersController`, `TasksController`). Cada controlador es responsable de validar la entrada, llamar a los servicios adecuados y devolver respuestas HTTP consistentes. Se utiliza el atributo `[Authorize]` para proteger los endpoints que requieren autenticación.

### Services

Las clases de servicio (`UserService`, `TaskService`) encapsulan la lógica de negocio y el acceso a los datos. Esta capa realiza tareas como:
- Registrar usuarios y calcular el hash de contraseñas.
- Generar tokens JWT a través de `JwtTokenGenerator`.
- Ejecutar operaciones CRUD sobre las tareas respetando la propiedad de cada usuario.
- Transformar entidades a DTOs para exponer únicamente los datos necesarios.

### Data y Models

La clase `TaskManagerContext` hereda de `DbContext` y define las entidades `User` y `TaskItem`. Define además las restricciones de validación y la relación uno‑a‑muchos entre usuarios y tareas. Los modelos de dominio se complementan con objetos de transferencia de datos (DTOs) para separar las entidades internas de las estructuras expuestas a la API.

### Middleware

`ExceptionMiddleware` captura excepciones no controladas y devuelve respuestas en formato JSON con códigos de estado apropiados. Esto evita fugas de detalles de implementación y simplifica la gestión de errores en el frontend.

### Seguridad

La autenticación se implementa mediante JWT (JSON Web Tokens). Al registrarse o iniciar sesión, el usuario recibe un token que debe incluir en el encabezado `Authorization: Bearer` para acceder a los recursos protegidos. El token incluye reclamaciones (`claims`) con el ID, nombre de usuario, correo electrónico y rol del usuario. En el backend se valida la firma y la expiración del token antes de procesar la solicitud. La clave secreta y la duración del token se configuran en `appsettings.json`.

### Persistencia

La base de datos Oracle se utiliza para almacenar usuarios y tareas. La integración con Entity Framework Core facilita la creación de migraciones y el acceso a datos. El script `oracle_schema.sql` proporciona el esquema base con tablas e índices. Para entornos de pruebas se puede reemplazar Oracle por SQLite simplemente cambiando el proveedor en `TaskManagerContext`.

### Documentación de API

Swagger (a través de Swashbuckle) genera automáticamente la documentación OpenAPI. Se configura un esquema de seguridad que permite probar los endpoints protegidos introduciendo un token JWT en la interfaz interactiva. La documentación se genera en el endpoint `/swagger/v1/swagger.json` y se visualiza mediante `/swagger`.

## Decisiones técnicas

- **.NET 8**: Se seleccionó la última versión LTS para aprovechar mejoras de rendimiento, seguridad y compatibilidad con contenedores.
- **JWT** para autenticación: Ofrece un mecanismo ligero y sin estado, ideal para APIs REST. Permite escalar horizontalmente el backend sin sincronización de sesiones.
- **Entity Framework Core**: Simplifica la capa de acceso a datos y permite migraciones controladas. El proveedor de Oracle se ajusta a los requisitos del ejercicio.
- **Validación declarativa**: Se utilizan atributos de DataAnnotations en los DTOs para validar la entrada del usuario en el modelo de enlace (model binding).
- **Separación de capas**: Los controladores no contienen lógica de negocio. Esto favorece la mantenibilidad y el testeo unitario de los servicios.