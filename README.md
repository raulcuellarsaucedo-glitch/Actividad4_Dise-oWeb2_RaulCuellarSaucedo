# Gestor de Tareas (To-Do List) — Localización y Modernización

Proyecto adaptado y modernizado para la asignatura **Diseño Web II (Actividad 4)**.

## 1. Proyecto Base y Repositorio Original

- **Nombre del proyecto base:** `simple-todolist`
- **Autor original:** Ahmed Nouira (`ahmnouira`)
- **Enlace al repositorio original:** [https://github.com/ahmnouira/simple-todolist](https://github.com/ahmnouira/simple-todolist)

---

## 2. Tecnologías Utilizadas

- **HTML5:** Estructura semántica accesible (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **CSS3:** Variables CSS (`:root`), Flexbox, diseño *responsive* con *media queries*, modo claro/oscuro y animaciones suaves (`@keyframes` y `transition`).
- **Bootstrap 3.4.0:** Sistema de rejilla (*grid*) base para la disposición en columnas.
- **JavaScript (ES6+) y jQuery 3.4.1:** Manipulación dinámica del DOM, delegación de eventos, validación de formularios, filtrado en tiempo real y persistencia con `localStorage`.
- **Herramientas de desarrollo:** Visual Studio Code, Git y GitHub, DevTools del navegador.

---

## 3. Descripción de las Modificaciones Realizadas

### Premisa 1: Traducción al español
Se localizó completamente la interfaz al español adaptando la terminología al contexto de gestión de tareas:
- Título del documento (`<title>`) cambiado de *"To-Do-List"* a *"Gestor de Tareas - Diseño Web II"*, y atributo `lang="es"`.
- Encabezado principal cambiado de *"My To-Do-List"* a *"Mi Lista de Tareas"* junto con un subtítulo descriptivo.
- Etiqueta y *placeholder* del formulario traducidos de *"Add New Task:"* y *"New task..."* a *"Descripción de la tarea:"* y *"Ej. Entregar práctica de Diseño Web II..."*.
- Botones traducidos: *"Add"* → *"+ Agregar Tarea"*, *"Clear All !"* → *"Vaciar Todo"*, *"X"* → *"Eliminar"*.
- Mensajes dinámicos de validación, confirmación y estado vacío redactados íntegramente en español.

### Premisa 2: Modificación visual (HTML semántico y CSS)
- **HTML5 Semántico:** Se reemplazaron los contenedores genéricos `<div>` del proyecto original por etiquetas semánticas: `<header>` para la cabecera, `<main>` para el área principal, `<section>` y `<article>` para los paneles de creación y listado de tareas, `<form>` para la entrada de datos y `<footer>` para el pie de página.
- **Esquema de colores con variables CSS y Modo Oscuro:** Se creó la hoja de estilos `css/styles.css` definiendo variables en `:root` y una variante `body.dark-mode` con botón de alternancia persistente.
- **Tipografía y diseño *responsive*:** Se integró la fuente `Inter` de Google Fonts, tarjetas con sombras suaves, transiciones al interactuar con botones/tareas y *media queries* para dispositivos móviles.

### Premisa 3: Modificación funcional (jQuery / JavaScript)
Se reescribió y amplió `js/script.js` incorporando las siguientes funcionalidades operativas:
- **Persistencia con `localStorage`:** Las tareas (texto y estado completado) y la preferencia de tema se guardan automáticamente en el navegador y se recuperan al recargar la página.
- **Validación de formulario y soporte para tecla `Enter`:** Al usar el evento `submit` del formulario, se valida que el campo no esté vacío ni contenga tareas duplicadas, mostrando mensajes claros en pantalla.
- **Marcar tareas como completadas y contadores en vivo:** Cada tarea incluye una casilla de verificación que actualiza dinámicamente los contadores de *Total*, *Pendientes* y *Completadas*.
- **Búsqueda y filtrado dinámico:** Permite buscar tareas por palabra clave en tiempo real y filtrar entre *Todas*, *Pendientes* y *Completadas*.
- **Confirmación antes de acciones destructivas:** Se solicita confirmación mediante `confirm()` antes de eliminar una tarea individual o vaciar toda la lista.

---

## 4. Dificultades Encontradas y Soluciones Aplicadas

1. **Eventos duplicados en el código original:** En el archivo `script.js` original, los manejadores `on("click")` para eliminar tareas individuales y vaciar la lista estaban anidados dentro del evento de agregar tarea, lo que provocaba que se registraran múltiples veces y restaran mal el contador al borrar. **Solución:** Se refactorizó la lógica utilizando delegación de eventos (`$("#mylist").on(...)`) fuera del evento de creación y manteniendo un arreglo centralizado de objetos como única fuente de verdad.
2. **Falta de persistencia y sincronización de estado:** El proyecto original manipulaba únicamente nodos HTML sin almacenar estado, por lo que al recargar la página se perdían los datos. **Solución:** Se implementó una estructura de datos en JavaScript sincronizada con `localStorage` y una función `renderTasks()` que reconstruye la vista de manera consistente sin errores en consola.
