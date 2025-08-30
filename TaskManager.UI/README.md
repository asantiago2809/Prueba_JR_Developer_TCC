# Task Manager UI

Este subdirectorio contiene la interfaz de usuario implementada con Angular 17 para el Sistema de Gestión de Tareas. El objetivo es proporcionar una SPA intuitiva y responsive que se comunique con la API .NET a través de servicios HTTP.

## Prerrequisitos

- **Node.js 18 o superior**. Descárguelo desde [nodejs.org](https://nodejs.org/).
- **Angular CLI 17**. Instálelo globalmente con:

  ```bash
  npm install -g @angular/cli@17
  ```

## Instalación

1. Navegue al directorio `TaskManager.UI`:

   ```bash
   cd task_manager_dotnet/TaskManager.UI
   ```

2. Instale las dependencias del proyecto:

   ```bash
   npm install
   ```

3. Si es necesario, actualice las URL base de los servicios (`AuthService` y `TaskService`) para que coincidan con la dirección de su API. Por defecto apuntan a `https://localhost:5001`.

## Ejecución en desarrollo

Para iniciar la aplicación en modo de desarrollo con recarga en caliente:

```bash
ng serve --open
```

Angular compilará el proyecto y abrirá automáticamente un navegador en `http://localhost:4200`. Puede iniciar sesión o registrarse utilizando la API .NET configurada previamente.

## Estructura del proyecto

```
TaskManager.UI/
├── package.json          # Dependencias y scripts npm
├── angular.json          # Configuración de Angular CLI
├── tsconfig.json         # Configuración de TypeScript
├── src/
│   ├── main.ts           # Punto de entrada de la aplicación
│   ├── index.html        # Archivo HTML principal
│   ├── styles.css        # Estilos globales (responsive)
│   └── app/
│       ├── app.component.ts    # Componente raíz
│       ├── app.routes.ts       # Definición de rutas
│       ├── core/               # Servicios y modelos base
│       │   ├── models/
│       │   └── services/
│       ├── features/           # Módulos funcionales
│       │   ├── auth/
│       │   ├── tasks/
│       │   └── dashboard/
│       └── layouts/            # Componentes de diseño
└── README.md              # Este archivo
```

## Diseño responsive

El diseño se adapta a distintos tamaños de pantalla utilizando un enfoque *mobile first* y las utilidades de Angular Material. Las tablas y formularios se comportan de manera fluida gracias a los componentes `mat-table` y `mat-card`. Se utilizan *media queries* en `styles.css` para ajustar márgenes y anchos en dispositivos pequeños.

## Seguridad y autenticación

El token JWT se almacena localmente y se agrega automáticamente a cada solicitud HTTP mediante un interceptor. En caso de expiración del token o error de autenticación, se muestra un mensaje y se redirige al usuario a la pantalla de inicio de sesión.

## Próximos pasos

- Implementar paginación, ordenamiento y filtrado avanzado de tareas.
- Añadir tests unitarios y de integración con Jasmine/Karma.
- Internazionalización (i18n) para soportar múltiples idiomas.