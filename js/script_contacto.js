// =========================================================
// SCRIPT: PÁGINA DE CONTACTO — TechStore
// Maneja: formulario de contacto, sistema de opiniones/reseñas
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // ---------------------------------------------------
    // 1) FORMULARIO DE CONTACTO
    // ---------------------------------------------------
    const formContacto = document.getElementById("form-contacto");
    const mensajeEnvio = document.getElementById("mensaje-envio");

    if (formContacto) {
        formContacto.addEventListener("submit", (e) => {
            e.preventDefault();

            // Simulación de envío (no hay backend real)
            const nombre = document.getElementById("nombre").value.trim();

            mensajeEnvio.textContent = `¡Gracias ${nombre || ""}! Tu mensaje fue enviado. Te responderemos pronto.`;
            mensajeEnvio.style.color = "#6fd88a";

            formContacto.reset();

            setTimeout(() => {
                mensajeEnvio.textContent = "";
            }, 6000);
        });
    }

    // ---------------------------------------------------
    // 2) SISTEMA DE OPINIONES DE CLIENTES
    // ---------------------------------------------------
    const CLAVE_OPINIONES = "techstore_opiniones";

    // Opiniones iniciales (demo) — solo se cargan si no hay nada guardado aún
    const opinionesIniciales = [
        {
            nombre: "Rodrigo Alvarado",
            estrellas: 5,
            texto: "Excelente atención, me asesoraron bien para armar mi PC de gama alta. Los precios son competitivos y la entrega fue rápida.",
            fecha: "2026-05-12"
        },
        {
            nombre: "Fiorella Quispe",
            estrellas: 4,
            texto: "Buena variedad de productos. El único detalle es que el envío a provincia demoró un par de días más de lo esperado.",
            fecha: "2026-05-28"
        },
        {
            nombre: "Marco Sánchez",
            estrellas: 5,
            texto: "Compré una tarjeta gráfica y todo llegó perfecto, bien empaquetado. Definitivamente vuelvo a comprar aquí.",
            fecha: "2026-06-10"
        },
        {
            nombre: "Daniela Torres",
            estrellas: 4,
            texto: "El equipo de soporte me ayudó a resolver una duda técnica antes de comprar. Muy buena disposición.",
            fecha: "2026-06-20"
        }
    ];

    function obtenerOpiniones() {
        const guardadas = JSON.parse(localStorage.getItem(CLAVE_OPINIONES));
        if (guardadas && guardadas.length > 0) return guardadas;
        // Primera vez: sembrar con datos demo
        localStorage.setItem(CLAVE_OPINIONES, JSON.stringify(opinionesIniciales));
        return opinionesIniciales;
    }

    function guardarOpiniones(lista) {
        localStorage.setItem(CLAVE_OPINIONES, JSON.stringify(lista));
    }

    function crearEstrellasHTML(cantidad) {
        let html = "";
        for (let i = 1; i <= 5; i++) {
            html += i <= cantidad
                ? '<i class="fa-solid fa-star"></i>'
                : '<i class="fa-regular fa-star"></i>';
        }
        return html;
    }

    function formatearFecha(fechaStr) {
        const opciones = { year: "numeric", month: "long", day: "numeric" };
        try {
            return new Date(fechaStr).toLocaleDateString("es-PE", opciones);
        } catch {
            return fechaStr;
        }
    }

    function renderizarOpiniones() {
        const lista = obtenerOpiniones();
        const contenedor = document.getElementById("lista-opiniones");
        if (!contenedor) return;

        // Ordenar de más reciente a más antigua
        const ordenadas = [...lista].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

        contenedor.innerHTML = ordenadas.map(op => `
            <div class="tarjeta-opinion">
                <div class="opinion-cabecera">
                    <span class="opinion-nombre">${op.nombre}</span>
                    <span class="opinion-fecha">${formatearFecha(op.fecha)}</span>
                </div>
                <div class="opinion-estrellas">${crearEstrellasHTML(op.estrellas)}</div>
                <p class="opinion-texto">${op.texto}</p>
            </div>
        `).join("");

        // Actualizar resumen (promedio + total)
        const total = lista.length;
        const promedio = total > 0
            ? (lista.reduce((suma, o) => suma + o.estrellas, 0) / total)
            : 0;

        const promedioValor = document.getElementById("promedio-valor");
        const estrellasResumen = document.getElementById("estrellas-resumen");
        const totalOpiniones = document.getElementById("total-opiniones");

        if (promedioValor) promedioValor.textContent = promedio.toFixed(1);
        if (estrellasResumen) estrellasResumen.innerHTML = crearEstrellasHTML(Math.round(promedio));
        if (totalOpiniones) totalOpiniones.textContent = `Basado en ${total} opinion${total === 1 ? "" : "es"}`;
    }

    renderizarOpiniones();

    // ---------------------------------------------------
    // 3) MODAL: DEJAR UNA OPINIÓN
    // ---------------------------------------------------
    const modal = document.getElementById("modal-opinion");
    const btnAbrir = document.getElementById("btn-abrir-opinion");
    const btnCerrar = document.getElementById("cerrar-modal-opinion");
    const formOpinion = document.getElementById("form-opinion");
    const selectorEstrellas = document.getElementById("selector-estrellas");

    let calificacionSeleccionada = 0;

    function pintarSelector(valor) {
        const iconos = selectorEstrellas.querySelectorAll("i");
        iconos.forEach(icono => {
            const v = parseInt(icono.dataset.valor, 10);
            icono.className = v <= valor ? "fa-solid fa-star" : "fa-regular fa-star";
        });
    }

    if (btnAbrir) {
        btnAbrir.addEventListener("click", () => {
            modal.classList.add("activo");
        });
    }

    if (btnCerrar) {
        btnCerrar.addEventListener("click", () => {
            modal.classList.remove("activo");
        });
    }

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("activo");
        });
    }

    if (selectorEstrellas) {
        selectorEstrellas.querySelectorAll("i").forEach(icono => {
            icono.addEventListener("click", () => {
                calificacionSeleccionada = parseInt(icono.dataset.valor, 10);
                pintarSelector(calificacionSeleccionada);
            });
            icono.addEventListener("mouseenter", () => {
                pintarSelector(parseInt(icono.dataset.valor, 10));
            });
        });

        selectorEstrellas.addEventListener("mouseleave", () => {
            pintarSelector(calificacionSeleccionada);
        });
    }

    if (formOpinion) {
        formOpinion.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = document.getElementById("opinion-nombre").value.trim();
            const texto = document.getElementById("opinion-texto").value.trim();

            if (!nombre || !texto || calificacionSeleccionada === 0) {
                alert("Por favor completa tu nombre, reseña y selecciona una calificación.");
                return;
            }

            const lista = obtenerOpiniones();
            lista.push({
                nombre,
                estrellas: calificacionSeleccionada,
                texto,
                fecha: new Date().toISOString().slice(0, 10)
            });
            guardarOpiniones(lista);
            renderizarOpiniones();

            // Reset
            formOpinion.reset();
            calificacionSeleccionada = 0;
            pintarSelector(0);
            modal.classList.remove("activo");
        });
    }

});
