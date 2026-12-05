// Cursos de demostración para el catálogo.
const courses = [
  { id: "comunicacion", title: "Comunicación efectiva en el trabajo", category: "Habilidades blandas", level: "Principiante", hours: 4, progress: 65, emoji: "💬", cover: "cover-green", description: "Desarrolla habilidades para expresar tus ideas con claridad, escuchar activamente y colaborar mejor con tu equipo.", lessons: ["Fundamentos de la comunicación", "Escucha activa y empatía", "Comunicación en equipo", "Conversaciones difíciles"] },
  { id: "excel", title: "Excel práctico para el día a día", category: "Herramientas digitales", level: "Intermedio", hours: 6, progress: 38, emoji: "📊", cover: "cover-sand", description: "Organiza información, analiza datos y automatiza tareas cotidianas con hojas de cálculo.", lessons: ["Conoce la interfaz", "Fórmulas esenciales", "Ordena y filtra datos", "Tablas y gráficos"] },
  { id: "liderazgo", title: "Liderazgo de equipos", category: "Gestión", level: "Intermedio", hours: 5, progress: 20, emoji: "🌱", cover: "cover-blue", description: "Herramientas prácticas para acompañar equipos, dar feedback y avanzar hacia objetivos compartidos.", lessons: ["El rol de quien lidera", "Motivación y confianza", "Feedback que impulsa", "Objetivos compartidos"] },
  { id: "tiempo", title: "Gestión del tiempo y productividad", category: "Habilidades blandas", level: "Principiante", hours: 3, progress: 0, emoji: "⏱️", cover: "cover-rose", description: "Planifica mejor tu semana y enfoca tu energía en las tareas que generan mayor impacto.", lessons: ["Prioriza lo importante", "Planificación semanal", "Enfoque y concentración", "Crea hábitos sostenibles"] },
  { id: "digital", title: "Herramientas digitales colaborativas", category: "Herramientas digitales", level: "Principiante", hours: 4, progress: 0, emoji: "🧩", cover: "cover-teal", description: "Colabora con tu equipo usando herramientas digitales de organización y comunicación.", lessons: ["Trabajo en la nube", "Documentos compartidos", "Reuniones productivas", "Buenas prácticas digitales"] },
  { id: "proyectos", title: "Fundamentos de gestión de proyectos", category: "Gestión", level: "Intermedio", hours: 7, progress: 0, emoji: "🗂️", cover: "cover-olive", description: "Aprende a organizar tareas, tiempos y recursos para llevar proyectos a buen término.", lessons: ["Alcance y objetivos", "Planificación", "Seguimiento de tareas", "Cierre y aprendizajes"] }
];

let activeFilter = "Todos";
let searchText = "";
let pageMode = "catalogo";

const grid = document.querySelector("#course-grid");
const detail = document.querySelector("#course-detail");

// Dibuja las tarjetas según la búsqueda y el filtro seleccionados.
function renderCourses() {
  const visibleCourses = courses.filter((course) => {
    const matchesCategory = activeFilter === "Todos" || course.category === activeFilter;
    const matchesSearch = `${course.title} ${course.category} ${course.level}`.toLowerCase().includes(searchText);
    const matchesPage = pageMode !== "mis-cursos" || course.progress > 0;
    return matchesCategory && matchesSearch && matchesPage;
  });

  grid.innerHTML = visibleCourses.length
    ? visibleCourses.map(courseCard).join("")
    : '<div class="empty-state">No encontramos cursos. Prueba otra búsqueda o categoría.</div>';

  document.querySelector("#progress-count").textContent = `${courses.filter((course) => course.progress > 0).length} cursos`;
  document.querySelector("#certificate-panel").hidden = pageMode !== "certificados";
  document.querySelector("#course-grid").hidden = pageMode === "certificados";
  document.querySelector(".toolbar").hidden = pageMode === "certificados";
  const title = document.querySelector("#page-title");
  const copy = document.querySelector(".intro-copy");
  const headings = {
    inicio: ["¡Hola! Tu aprendizaje continúa", "Retoma un curso o explora nuevas habilidades."],
    catalogo: ["Cursos para avanzar", "Explora, elige un curso y continúa aprendiendo a tu ritmo."],
    "mis-cursos": ["Mis cursos", "Continúa con los cursos que ya empezaste."],
    certificados: ["Tus logros", "Aquí podrás consultar tus certificados de capacitación."]
  };
  title.textContent = headings[pageMode][0];
  copy.textContent = headings[pageMode][1];
}

function courseCard(course) {
  const progressText = course.progress ? "Tu avance" : "A tu ritmo";
  const progressValue = course.progress ? `${course.progress}%` : "Sin iniciar";
  return `
    <article class="course-card" tabindex="0" role="button" aria-label="Ver ${course.title}" data-course="${course.id}">
      <div class="course-cover ${course.cover}"><span class="category-label">${course.category}</span><span class="course-emoji" aria-hidden="true">${course.emoji}</span></div>
      <div class="course-content">
        <div class="course-meta"><span>${course.level}</span><span>◷ ${course.hours} h</span></div>
        <h2>${course.title}</h2><p>${course.description}</p>
        <div class="progress-label"><span>${progressText}</span><span>${progressValue}</span></div>
        <div class="progress-track" aria-label="Progreso: ${course.progress}%"><span style="width:${course.progress}%"></span></div>
      </div>
    </article>`;
}

// Muestra descripción, lecciones y avance de un curso.
function openCourse(courseId) {
  const course = courses.find((item) => item.id === courseId);
  if (!course) return;
  const lessons = course.lessons.map((lesson, index) => {
    const completed = course.progress >= (index + 1) * 25;
    return `<div class="lesson"><span class="lesson-check">${completed ? "✓" : "○"}</span><div>${lesson}<small>Lección ${index + 1} · ${15 + index * 3} min</small></div></div>`;
  }).join("");

  detail.innerHTML = `
    <div class="detail-layout">
      <div class="detail-art course-cover ${course.cover}"><span class="category-label">${course.category}</span><h2>${course.title}</h2><span class="course-emoji" aria-hidden="true">${course.emoji}</span></div>
      <div class="detail-copy">
        <button class="back-button" type="button" data-action="close">←　Volver al catálogo</button>
        <div class="course-meta" style="margin-top:20px"><span>${course.level}</span><span>◷ ${course.hours} horas</span></div>
        <p>${course.description}</p><h3>Contenido del curso</h3>${lessons}
        <div class="detail-progress"><div class="progress-label"><span>Avance de demostración</span><span>${course.progress}%</span></div><div class="progress-track"><span style="width:${course.progress}%"></span></div></div>
        <button class="primary-button" type="button" data-action="advance" data-course="${course.id}">${course.progress ? "Continuar curso" : "Comenzar curso"}　→</button>
        <p class="demo-caption">Este botón actualiza un avance de ejemplo en esta sesión.</p>
      </div>
    </div>`;
  detail.hidden = false;
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeCourse() {
  detail.hidden = true;
  detail.innerHTML = "";
}

// Actualiza el progreso de demostración sin enviarlo a ningún servidor.
function advanceCourse(courseId) {
  const course = courses.find((item) => item.id === courseId);
  if (!course) return;
  course.progress = course.progress ? Math.min(100, course.progress + 5) : 5;
  renderCourses();
  openCourse(courseId);
}

document.querySelector("#course-search").addEventListener("input", (event) => {
  searchText = event.target.value.trim().toLowerCase();
  renderCourses();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderCourses();
  });
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-course]");
  if (card) openCourse(card.dataset.course);
});
grid.addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-course]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openCourse(card.dataset.course);
  }
});
detail.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "close") closeCourse();
  if (button.dataset.action === "advance") advanceCourse(button.dataset.course);
});

// Navegación principal del aula.
document.querySelectorAll(".nav-button").forEach((button) => {
  button.addEventListener("click", () => {
    pageMode = button.dataset.page === "inicio" ? "inicio" : button.dataset.page;
    if (pageMode === "inicio" || pageMode === "catalogo") {
      activeFilter = "Todos";
      document.querySelectorAll(".filter-button").forEach((filterButton) => {
        const selected = filterButton.dataset.filter === "Todos";
        filterButton.classList.toggle("is-active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });
      document.querySelector("#course-search").value = "";
      searchText = "";
    }
    document.querySelectorAll(".nav-button").forEach((item) => item.classList.toggle("is-active", item === button));
    document.querySelector("#breadcrumb").textContent = button.textContent.trim();
    closeCourse();
    renderCourses();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

renderCourses();
