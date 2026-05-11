# Documento de Especificación de Requisitos de Software (SRS)
## Proyecto: Aplicación Web de Rutinas de Ejercicios
### Basado en el Estándar ISO/IEC/IEEE 29148:2018

---

## 1. Introducción

### 1.1 Propósito
El propósito de este documento es definir las especificaciones de los requisitos de software para la aplicación web de "Rutinas de Ejercicios". Este documento está dirigido a los desarrolladores, evaluadores del proyecto y a los usuarios finales para que comprendan de manera detallada las funcionalidades y restricciones del sistema.

### 1.2 Alcance
El software desarrollado es una Aplicación Web interactiva de tipo SPA (Single Page Application) que permite generar rutinas personalizadas, gestionar entrenamientos en tiempo real y realizar un seguimiento histórico de la actividad física. El sistema cuenta con un generador dinámico basado en intensidad y equipo, temporizador inteligente, perfiles de usuario y un dashboard de estadísticas. La aplicación funciona enteramente en el navegador mediante HTML, CSS y JavaScript modernos, utilizando Local Storage para la persistencia sin servidores externos.

### 1.3 Perspectiva del Producto
La aplicación es un software independiente que se ejecutará en navegadores web modernos (Chrome, Firefox, Safari, Edge). Está diseñada siguiendo las mejores prácticas de desarrollo web responsive, de modo que podrá utilizarse tanto en computadoras de escritorio como en dispositivos móviles (smartphones).

### 1.4 Funciones del Producto
Las principales funciones del sistema son:
1. **Generador de Rutinas Inteligente:** Creación de rutinas basadas en intensidad, duración, grupo muscular y equipo.
2. **Entrenamiento Interactivo:** Temporizador con fases de Preparación, Trabajo y Descanso con feedback visual vibrante.
3. **Dashboard de Historial:** Registro persistente de cada sesión (fecha, duración, ejercicios y calorías).
4. **Perfil de Usuario:** Personalización de nombre y visualización de progreso acumulado.
5. **Estadísticas Totales:** Monitorización de minutos totales y sesiones completadas.

### 1.5 Características de los Usuarios
- **Usuario Final (Deportistas / Principiantes):** Personas con conocimientos básicos en tecnología y que buscan una herramienta sencilla, intuitiva y rápida para medir su entrenamiento sin distracciones. Requiere una interfaz rica visualmente y fácil de usar (botones grandes en móviles).

### 1.6 Limitaciones y Restricciones
- Al no tener un sistema de backend, los datos no se sincronizarán entre diferentes dispositivos del usuario. Los datos viven exclusivamente en el navegador actual.
- La aplicación necesita habilitar JavaScript para funcionar.

---

## 2. Referencias
- *ISO/IEC/IEEE 29148:2018 - Systems and software engineering — Life cycle processes — Requirements engineering*.
- *W3C Web Standards (HTML5, CSS3).*
- *ECMAScript 2021+ Specification (JavaScript).*

---

## 3. Requisitos Específicos

### 3.1 Interfaces Externas
- **Interfaz de Usuario (UI):** La interfaz seguirá principios de diseño moderno (Aesthetic, Dark Mode, animaciones de microinteracción). Los elementos deben adaptarse a pantallas menores de 768px (Mobile First approach).
- **Interfaces de Hardware:** Se utilizará la pantalla u opcionalmente el sistema de retroalimentación de vibración en dispositivos móviles soportados vía API de navegador.
- **Interfaces de Software:** Uso exclusivo del API del navegador (`window.localStorage`).

### 3.2 Requisitos Funcionales
- **RF01 - Generación Dinámica:** Generar listas de ejercicios aleatorias que cumplan filtros de nivel y equipo.
- **RF02 - Temporizador Multivigente:** Alternar fases de Preparación (10s), Trabajo (40s) y Descanso (20s).
- **RF03 - Navegación SPA:** Permitir cambio de pantallas (Config, Historial, Perfil) mediante navegación inferior.
- **RF04 - Persistencia Histórica:** Almacenar sesiones finalizadas en una lista cronológica en el Local Storage.
- **RF05 - Gestión de Perfil:** Permitir edición y guardado persistente del nombre de usuario.
- **RF06 - Estadísticas Agregadas:** Sumar minutos totales y contar sesiones en el Dashboard.

### 3.3 Requisitos de Rendimiento
- **Tiempos de Respuesta:** Las transiciones y respuestas al hacer clic, como marcar un ejercicio completado, deben responder en menos de 100 milisegundos.
- **Carga de aplicación:** El First Contentful Paint (FCP) de la aplicación no debe superar los 1.5 segundos en redes móviles estándar.

### 3.4 Requisitos Lógicos de Base de Datos
- Estructura de `localStorage`:
  - `fittrack_history`: `[{ date, duration, exercises, calories }]`.
  - `fittrack_user`: `string` (Nombre del usuario).

### 3.5 Atributos del Sistema de Software
- **Seguridad:** No existen requisitos críticos puesto que no se manejan datos personales. Cero riesgos de inyección SQL (Sin backend).
- **Mantenibilidad:** El código debe estar modularizado. CSS separado, lógica separada, estructurado utilizando clases (ES6+) para facilitar mantenibilidad futura por el equipo.
- **Usabilidad:** Interfaz limpia que ofrezca indicaciones claras (Toasts interactivos al terminar rutina o al iniciar descanso).

---

## 4. Verificación
Se deberán ejecutar pruebas manuales de aceptación del usuario bajo los siguientes criterios:
1. El usuario debe poder completar el flujo completo desde que abre la App hasta que marca completa el 100% de la rutina, sin experimentar errores de consola.
2. Comprobar en un entorno simulado de móvil que los botones sean accesibles o fácilmente clicleables.
  
