// Slider (Carrusel) Lógica (Reutilizado de la página principal)
const slides = document.getElementById('slides');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

if (slides && btnPrev && btnNext) {
    let index = 0;
    const totalSlides = slides.children.length;

    function updateSlider() {
        slides.style.transform = `translateX(${-index * 100}%)`;
    }

    btnNext.addEventListener('click', () => {
        index = (index + 1) % totalSlides;
        updateSlider();
    });

    btnPrev.addEventListener('click', () => {
        index = (index - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    // Auto play
    setInterval(() => {
        index = (index + 1) % totalSlides;
        updateSlider();
    }, 5000);
}

// ==========================================
// BASE DE DATOS INTERNA DEL EQUIPO (NOSOTROS)
// ==========================================
const datosEquipo = [
    {
        nombre: "Cesar Ivan Canicani",
        foto: "assets/img/fotos/foto_cesar.jpeg",
        rol: "Scrum Master / Lógica Frontend",
        descripcion: "Coordinador del grupo encargado de dirigir las ceremonias Scrum. Desarrollo enfocado en la lógica JS, persistencia de datos y estructuración dinámica.",
        aportes: [
            "Fase 1: Creación de los 3 productos principales destacados.",
            "Fase 2: Lógica dinámica de detalles de productos y base de datos (Array de 30 productos).",
            "Fase 3: Coordinación general y estructura principal."
        ],
        cvUrl: "assets/cv/cv_cesar.pdf" 
    },
    {
        nombre: "Anthony Luis Ramirez",
        foto: "assets/img/fotos/foto_anthony.png",
        rol: "Desarrollador Frontend",
        descripcion: "Especialista en la creación de interfaces interactivas y sistemas de filtrado dinámico para optimizar la búsqueda de componentes.",
        aportes: [
            "Fase 1: Desarrollo del Encabezado (Menú/Íconos) y el Slider interactivo.",
            "Fase 2: Construcción de la página del catálogo (30 productos), sistema de Búsqueda y Filtros.",
            "Fase 3: Integración y revisión de interfaces visuales."
        ],
        cvUrl: "assets/cv/cv_anthony.pdf"
    },
    {
        nombre: "Alessandro Huaracc",
        foto: "assets/img/fotos/foto_alesandro.jpeg",
        rol: "Desarrollador Frontend",
        descripcion: "Encargado de la maquetación multimedia, integración de servicios y diseño responsivo enfocado en la experiencia corporativa.",
        aportes: [
            "Fase 1: Maquetación de la Información de la Empresa y la Sección de Video.",
            "Fase 2: Desarrollo completo de la página de Servicios y modales interactivos.",
            "Fase 3: Soporte en estructuración HTML/CSS global."
        ],
        cvUrl: "assets/cv/cv_alessandro.pdf"
    },
    {
        nombre: "Marco David Palomino",
        foto: "assets/img/fotos/foto_marco.jpeg",
        rol: "Desarrollador Frontend",
        descripcion: "Especializado en la estructuración de componentes clave de E-commerce y diseño de pie de página (footers).",
        aportes: [
            "Fase 1: Desarrollo e implementación de la estructura global del Footer.",
            "Fase 2: Programación lógica y visual de la página interactiva del Carrito de Compras.",
            "Fase 3: Consolidación de interacciones en el proyecto final."
        ],
        cvUrl: "assets/cv/cv_marco.pdf"
    }
];

// ==========================================
// FUNCIONES DE CONTROL DEL MODAL INTERACTIVO
// ==========================================
const modalOverlay = document.getElementById("modal-miembro-overlay");
const modalNombre  = document.getElementById("modal-nombre");
const modalRol     = document.getElementById("modal-rol");
const modalDesc    = document.getElementById("modal-descripcion");
const modalAportes = document.getElementById("modal-aportes");
const modalPdfLink = document.getElementById("modal-enlace-pdf");
const modalFoto = document.getElementById("modal-foto");

function abrirModalMiembro(indice) {
    const miembro = datosEquipo[indice];
    
    if (!miembro) return;

    modalNombre.textContent = miembro.nombre;
    modalRol.textContent    = miembro.rol;
    modalDesc.textContent   = miembro.descripcion;
    modalFoto.src = miembro.foto;
    
    modalPdfLink.setAttribute("href", miembro.cvUrl);

    modalAportes.innerHTML = "";
    miembro.aportes.forEach(aporte => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="fa-solid fa-check" style="color: #22c55e; margin-right: 8px;"></i> ${aporte}`;
        modalAportes.appendChild(li);
    });

    modalOverlay.classList.add("activo");
}

function cerrarModalMiembro() {
    modalOverlay.classList.remove("activo");
}

modalOverlay.addEventListener("click", function(e) {
    if (e.target === modalOverlay) {
        cerrarModalMiembro();
    }
});

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && modalOverlay.classList.contains("activo")) {
        cerrarModalMiembro();
    }
});
