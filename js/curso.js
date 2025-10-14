const courses = [
    {
      id: 1,
      title: "Biología Celular",
      description: "Descubre la estructura y funciones básicas de las células.",
      duration: "1 semestre",
      grado: "1",
      materia: "biologia",
      image: "https://i.pinimg.com/736x/29/68/07/29680734a53b7c6f8d5b40bf90078bf2.jpg",
    },
    {
      id: 2,
      title: "Genética Básica",
      description: "Aprende sobre el ADN, herencia y características genéticas.",
      duration: "1 semestre",
      grado: "1",
      materia: "biologia",
      image: "https://i.pinimg.com/736x/02/c0/95/02c0952f937a18d596dd7b4ce25c2e90.jpg",
    },
    {
      id: 3,
      title: "Reinos de la Vida",
      description: "Clasificación de los seres vivos en distintos reinos biológicos.",
      duration: "1 semestre",
      grado: "1",
      materia: "biologia",
      image: "https://i.pinimg.com/736x/09/dc/d6/09dcd673314f3b89f8578a6242ba12ec.jpg",
    },
    {
      id: 4,
      title: "Sistema Digestivo",
      description: "Funcionamiento y órganos principales del sistema digestivo.",
      duration: "1 semestre",
      grado: "1",
      materia: "biologia",
      image: "https://i.pinimg.com/736x/cd/c3/f9/cdc3f9bb2ccd4e0f90f2cc1b578d6d70.jpg",
    },
    {
      id: 5,
      title: "Sistema Respiratorio",
      description: "Análisis del proceso de respiración y sus componentes.",
      duration: "1 semestre",
      grado: "1",
      materia: "biologia",
      image: "https://i.pinimg.com/736x/49/cc/11/49cc1178a17b2c277ac1308fe69b9a98.jpg",
    },
    {
      id: 6,
      title: "Ecología y Medio Ambiente",
      description: "Relaciones entre los seres vivos y su entorno natural.",
      duration: "1 semestre",
      grado: "1",
      materia: "biologia",
      image: "https://i.pinimg.com/736x/ba/45/91/ba4591317a057d7b3aac0365c472101c.jpg",
    }
  ];
  
  let gradoSeleccionado = "1";
  let materiaSeleccionada = "todos";
  
  function renderCourses() {
    const container = document.getElementById("coursesContainer");
    const count = document.getElementById("curso-count");
    container.innerHTML = "";
  
    const cursosFiltrados = courses.filter((c) => {
      const coincideGrado = gradoSeleccionado === "todos" || c.grado === gradoSeleccionado;
      const coincideMateria = materiaSeleccionada === "todos" || c.materia === materiaSeleccionada;
      return coincideGrado && coincideMateria;
    });
  
    count.textContent = `${cursosFiltrados.length} cursos disponibles`;
  
    cursosFiltrados.forEach((c) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${c.image}" alt="${c.title}" />
        <div class="card-content">
          <h3>${c.title}</h3>
          <p>${c.description}</p>
          <p><small>Duración: ${c.duration}</small></p>
        </div>
        <div class="card-footer">
          <button onclick="alert('Detalles del curso: ${c.title}')">Ver Detalles</button>
          <i class="fas fa-cart-plus add-to-cart" onclick="addToCart(${c.id})"></i>
        </div>
      `;
      container.appendChild(card);
    });
  }
  
  function filtrarPorGrado(grado) {
    gradoSeleccionado = grado;
    renderCourses();
  }
  
  function filtrarPorMateria() {
    // Si tienes un filtro de materia en el HTML, descomenta y úsalo
    // materiaSeleccionada = document.getElementById("materiaFilter").value;
    renderCourses();
  }
  
  function buscarCursos() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const filtered = courses.filter((c) =>
      c.title.toLowerCase().includes(searchTerm)
    );
  
    const container = document.getElementById("coursesContainer");
    const count = document.getElementById("curso-count");
    container.innerHTML = "";
  
    count.textContent = `${filtered.length} cursos encontrados`;
  
    filtered.forEach((c) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${c.image}" alt="${c.title}" />
        <div class="card-content">
          <h3>${c.title}</h3>
          <p>${c.description}</p>
          <p><small>Duración: ${c.duration}</small></p>
        </div>
        <div class="card-footer">
          <button onclick="alert('Detalles del curso: ${c.title}')">Ver Detalles</button>
          <i class="fas fa-cart-plus add-to-cart" onclick="addToCart(${c.id})"></i>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Función de ejemplo para añadir al carrito
  function addToCart(courseId) {
      const course = courses.find(c => c.id === courseId);
      if (course) {
          alert(`Curso '${course.title}' añadido al carrito.`);
          // Aquí iría la lógica real para añadir al carrito,
          // por ejemplo, guardar en localStorage o enviar a un backend.
      }
  }
  
  // Menú responsive
  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
  });
  
  window.onload = renderCourses;