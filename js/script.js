$(document).ready(() => {
  const STORAGE_KEY = "todolist_disenoweb2_tareas";
  const THEME_KEY = "todolist_disenoweb2_tema";

  let tasks = [];
  let currentFilter = "all";
  let searchQuery = "";

  // Cargar tema guardado
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-icon").text("☀️");
    $("#theme-text").text("Modo Claro");
  }

  // Alternar modo claro / oscuro
  $("#toggle-theme").on("click", () => {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    $("#theme-icon").text(isDark ? "☀️" : "🌙");
    $("#theme-text").text(isDark ? "Modo Claro" : "Modo Oscuro");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  });

  // Cargar tareas desde localStorage
  function loadTasks() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      tasks = stored ? JSON.parse(stored) : [];
    } catch (error) {
      tasks = [];
    }
  }

  // Guardar tareas en localStorage
  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  // Mostrar mensaje de retroalimentación al usuario
  function showFeedback(message, isSuccess = false) {
    const $feedback = $("#form-feedback");
    $feedback
      .text(message)
      .toggleClass("success", isSuccess);

    if (message) {
      clearTimeout($feedback.data("timer"));
      const timer = setTimeout(() => {
        $feedback.text("").removeClass("success");
      }, 3000);
      $feedback.data("timer", timer);
    }
  }

  // Actualizar contadores y visibilidad de botones
  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;

    $("#total-count").text(total);
    $("#pending-count").text(pending);
    $("#completed-count").text(completed);

    if (total > 0) {
      $("#removeAll").fadeIn(150);
    } else {
      $("#removeAll").hide();
    }
  }

  // Renderizar la lista filtrada en el DOM
  function renderTasks() {
    const $list = $("#mylist");
    $list.empty();

    const filteredTasks = tasks.filter((task) => {
      const matchesFilter =
        currentFilter === "all" ||
        (currentFilter === "pending" && !task.completed) ||
        (currentFilter === "completed" && task.completed);

      const matchesSearch = task.text
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesFilter && matchesSearch;
    });

    if (filteredTasks.length === 0) {
      if (tasks.length === 0) {
        $("#empty-state")
          .text("No hay tareas registradas por el momento. ¡Agrega tu primera tarea!")
          .show();
      } else {
        $("#empty-state")
          .text("No se encontraron tareas que coincidan con el filtro o búsqueda actual.")
          .show();
      }
    } else {
      $("#empty-state").hide();
    }

    filteredTasks.forEach((task) => {
      const $li = $("<li>")
        .addClass("list-group-item task-item")
        .attr("data-id", task.id);

      if (task.completed) {
        $li.addClass("completed");
      }

      const $left = $("<label>").addClass("task-left");
      const $checkbox = $("<input>")
        .attr("type", "checkbox")
        .addClass("task-checkbox")
        .prop("checked", task.completed);

      const $span = $("<span>")
        .addClass("task-text")
        .text(task.text);

      $left.append($checkbox, $span);

      const $deleteBtn = $("<button>")
        .attr("type", "button")
        .addClass("btn-delete-task")
        .attr("aria-label", `Eliminar tarea: ${task.text}`)
        .text("Eliminar");

      $li.append($left, $deleteBtn);
      $list.append($li);
    });

    updateStats();
  }

  // Agregar nueva tarea (soporta clic en botón y tecla Enter)
  $("#task-form").on("submit", (event) => {
    event.preventDefault();
    const rawValue = $("#new-item").val().trim();

    if (rawValue === "") {
      showFeedback("Por favor, escribe una descripción antes de agregar la tarea.");
      $("#new-item").focus();
      return;
    }

    const isDuplicate = tasks.some(
      (t) => t.text.toLowerCase() === rawValue.toLowerCase()
    );
    if (isDuplicate) {
      showFeedback("Esa tarea ya existe en tu lista.");
      $("#new-item").focus();
      return;
    }

    const newTask = {
      id: Date.now(),
      text: rawValue,
      completed: false
    };

    tasks.unshift(newTask);
    saveTasks();
    renderTasks();

    $("#new-item").val("").focus();
    showFeedback("Tarea agregada correctamente.", true);
  });

  // Marcar o desmarcar tarea como completada (delegación de eventos)
  $("#mylist").on("change", ".task-checkbox", function () {
    const id = Number($(this).closest(".task-item").data("id"));
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.completed = $(this).is(":checked");
      saveTasks();
      renderTasks();
    }
  });

  // Eliminar tarea individual con confirmación
  $("#mylist").on("click", ".btn-delete-task", function (event) {
    event.preventDefault();
    const $item = $(this).closest(".task-item");
    const id = Number($item.data("id"));
    const task = tasks.find((t) => t.id === id);

    if (task && confirm(`¿Deseas eliminar la tarea "${task.text}"?`)) {
      tasks = tasks.filter((t) => t.id !== id);
      saveTasks();
      renderTasks();
      showFeedback("Tarea eliminada.", true);
    }
  });

  // Vaciar todas las tareas con confirmación
  $("#removeAll").on("click", (event) => {
    event.preventDefault();
    if (tasks.length === 0) return;

    if (confirm("¿Estás seguro de que deseas eliminar todas las tareas de la lista?")) {
      tasks = [];
      saveTasks();
      renderTasks();
      showFeedback("Se han eliminado todas las tareas.", true);
    }
  });

  // Búsqueda dinámica en tiempo real
  $("#search-task").on("input", function () {
    searchQuery = $(this).val().trim();
    renderTasks();
  });

  // Filtros por estado (Todas / Pendientes / Completadas)
  $(".btn-filter").on("click", function () {
    $(".btn-filter").removeClass("active");
    $(this).addClass("active");
    currentFilter = $(this).data("filter");
    renderTasks();
  });

  // Inicialización de la aplicación
  loadTasks();
  renderTasks();
});
