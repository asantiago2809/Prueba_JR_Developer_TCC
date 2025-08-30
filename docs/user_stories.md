# Historias de Usuario

Este documento presenta las historias de usuario que guían el desarrollo del **Sistema de Gestión de Tareas con Inteligencia Artificial**. Cada historia está redactada en español siguiendo el formato propuesto en la prueba técnica y describe los criterios de aceptación, la prioridad y el tiempo estimado de implementación.

## HU01 – Inicio de sesión y registro de usuarios

**Como** usuario nuevo o existente  
**Quiero** registrarme con un nombre de usuario, correo electrónico y contraseña, e iniciar sesión con mis credenciales  
**Para** acceder de forma segura al sistema y gestionar mis tareas personales

### Criterios de aceptación
- ✅ El registro debe validar que el nombre de usuario y el correo no estén en uso.  
- ✅ Tras un registro exitoso, el sistema genera un token JWT y devuelve los datos básicos del usuario.  
- ✅ El inicio de sesión debe aceptar nombre de usuario o correo indistintamente y validar la contraseña.  
- ✅ Si las credenciales son inválidas, se devuelve un mensaje de error claro.

### Prioridad
Alta

### Tiempo estimado
3 horas

## HU02 – CRUD básico de tareas

**Como** usuario autenticado  
**Quiero** poder crear, leer, actualizar y eliminar mis tareas  
**Para** organizar y gestionar eficientemente mis responsabilidades diarias

### Criterios de aceptación
- ✅ Puedo crear una tarea especificando título, descripción, estado, prioridad y fecha límite.  
- ✅ Al consultar mis tareas veo sólo aquellas asociadas a mi usuario en orden cronológico.  
- ✅ Puedo modificar el contenido de una tarea existente y el sistema actualiza la fecha de modificación.  
- ✅ Puedo eliminar una tarea y esta deja de aparecer en mis consultas.  
- ✅ Si intento acceder a una tarea que no me pertenece recibo un error 404.

### Prioridad
Alta

### Tiempo estimado
5 horas

## HU03 – Búsqueda y filtrado de tareas

**Como** usuario autenticado  
**Quiero** filtrar mis tareas por estado, prioridad o fecha  
**Para** encontrar rápidamente las tareas que requieren mi atención inmediata

### Criterios de aceptación
- ✅ Puedo aplicar filtros por estado (pendiente, en curso, completada) y prioridad (alta, media, baja).  
- ✅ Puedo ordenar las tareas por fecha de creación o fecha límite.  
- ✅ Los filtros se combinan y se aplican simultáneamente sin afectar el rendimiento.  
- ✅ Si no hay tareas que cumplan el filtro, el sistema indica que no se encontraron resultados.

### Prioridad
Media

### Tiempo estimado
3 horas

## HU04 – Dashboard con estadísticas básicas

**Como** usuario autenticado  
**Quiero** ver un panel con estadísticas de mis tareas (totales, completadas, pendientes, próximas a vencer)  
**Para** tener una visión general de mi productividad y priorizar actividades

### Criterios de aceptación
- ✅ El panel muestra el número total de tareas, el número de tareas completadas y pendientes.  
- ✅ Se visualizan las tareas con fecha de vencimiento en los próximos 3 días.  
- ✅ El panel se actualiza en tiempo real cuando creo, modifico o elimino tareas.  
- ✅ La interfaz es responsive y se visualiza correctamente en dispositivos móviles.

### Prioridad
Media

### Tiempo estimado
4 horas

## HU05 – Diseño responsivo

**Como** usuario  
**Quiero** acceder al sistema desde cualquier dispositivo (escritorio, tablet, móvil)  
**Para** gestionar mis tareas sin importar dónde me encuentre

### Criterios de aceptación
- ✅ La aplicación se adapta a distintos tamaños de pantalla sin perder funcionalidad.  
- ✅ Los formularios y botones son fácilmente utilizables en pantallas táctiles.  
- ✅ Las tablas y listas de tareas son legibles en formatos pequeños mediante tarjetas o layouts adaptativos.  
- ✅ Se realizan pruebas de usabilidad en los principales navegadores (Chrome, Firefox, Edge).

### Prioridad
Media

### Tiempo estimado
3 horas

## HU06 – Experiencia de usuario y accesibilidad

**Como** usuario  
**Quiero** que la interfaz sea intuitiva, con mensajes claros y accesible para personas con discapacidades  
**Para** utilizar el sistema de forma cómoda e inclusiva

### Criterios de aceptación
- ✅ Se utilizan componentes UI consistentes (Angular Material o PrimeNG).  
- ✅ Los mensajes de error y validación son claros y aparecen junto al campo correspondiente.  
- ✅ Se cumplen criterios de accesibilidad (contraste de colores, etiquetas ARIA, navegación por teclado).  
- ✅ Existe un modo oscuro/claro opcional si el tiempo lo permite.

### Prioridad
Baja

### Tiempo estimado
4 horas