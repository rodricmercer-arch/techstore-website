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



// ── servicios.js ──
// Controla el modal de solicitud de servicio en la página de servicios de TechStore

// Abre el modal y muestra el nombre del servicio seleccionado
function abrirModal(nombreServicio) {
    // Mostrar formulario y ocultar mensaje de éxito
    document.getElementById('form-section').style.display = 'block';
    document.getElementById('success-section').style.display = 'none';

    // Colocar el nombre del servicio en el modal
    document.getElementById('nombre-servicio').textContent = nombreServicio;

    // Limpiar el input de teléfono
    document.getElementById('telefono').value = '';

    // Activar el overlay (hacerlo visible)
    document.getElementById('modal-overlay').classList.add('activo');
}

// Cierra el modal
function cerrarModal() {
    document.getElementById('modal-overlay').classList.remove('activo');
}

// Confirma la solicitud: valida el número y muestra el mensaje de éxito
function confirmarSolicitud() {
    const telefono = document.getElementById('telefono').value.trim();

    // Validación: el campo no puede estar vacío
    if (telefono === '') {
        document.getElementById('telefono').focus();
        document.getElementById('telefono').style.borderColor = '#e11d48';
        return;
    }

    // Si hay número, mostrar mensaje de éxito
    document.getElementById('form-section').style.display = 'none';
    document.getElementById('success-section').style.display = 'block';

    // Cerrar automáticamente después de 3 segundos
    setTimeout(cerrarModal, 3000);
}

// Cerrar el modal al hacer clic fuera de la caja
document.getElementById('modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) {
        cerrarModal();
    }
});

// Cerrar el modal con la tecla Escape
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        cerrarModal();
    }
});

// Restablecer borde del input al escribir
document.getElementById('telefono').addEventListener('input', function () {
    this.style.borderColor = '#334155';
});

