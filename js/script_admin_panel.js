// =========================================================
// SCRIPT: PANEL DE ADMINISTRACIÓN (CRUD) — TechStore
// Requiere que productos_datos.js y script_admin_sync.js
// se hayan cargado antes que este archivo.
// =========================================================

const CLAVE_SESION_ADMIN = "techstore_admin_sesion";

// ---------------------------------------------------
// 0) PROTECCIÓN DE RUTA: solo accesible si hay sesión activa
// ---------------------------------------------------
if (sessionStorage.getItem(CLAVE_SESION_ADMIN) !== "activa") {
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {

    // Cerrar sesión
    const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            sessionStorage.removeItem(CLAVE_SESION_ADMIN);
            window.location.href = "index.html";
        });
    }

    // ---------------------------------------------------
    // 1) NAVEGACIÓN ENTRE PANELES (Agregar / Gestionar / Reportes)
    // ---------------------------------------------------
    const tabs = document.querySelectorAll(".admin-tab-btn");
    const paneles = document.querySelectorAll(".admin-panel");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("activo"));
            paneles.forEach(p => p.classList.remove("activo"));

            tab.classList.add("activo");
            document.getElementById(tab.dataset.panel).classList.add("activo");

            if (tab.dataset.panel === "panel-gestionar") {
                renderizarTablaProductos();
            }
        });
    });

    // ---------------------------------------------------
    // 2) AGREGAR PRODUCTO
    // ---------------------------------------------------
    const formAgregar = document.getElementById("form-agregar-producto");
    const confirmacionAgregar = document.getElementById("confirmacion-agregar");

    // --- Validación en tiempo real del código/ID (evita IDs duplicados que
    //     hacen que un producto "nuevo" se confunda con una edición de uno
    //     ya existente, y por lo tanto nunca aparezca como tarjeta nueva
    //     en el grid de productos.html) ---
    const inputId = document.getElementById("ap-id");
    const errorId = document.getElementById("ap-id-error");
    const btnGenerarId = document.getElementById("btn-generar-id");

    function idYaExiste(id) {
        if (!id) return false;
        const catalogoActual = obtenerCatalogoCompleto();
        return catalogoActual.some(p => p.id.toLowerCase() === id.toLowerCase());
    }

    function validarCampoId() {
        if (!inputId) return true;
        const valor = inputId.value.trim();

        inputId.classList.remove("campo-invalido", "campo-valido");

        if (!valor) {
            errorId.textContent = "";
            return false;
        }

        if (idYaExiste(valor)) {
            inputId.classList.add("campo-invalido");
            errorId.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Este código ya existe. Elige uno distinto o usa "Generar".';
            return false;
        }

        inputId.classList.add("campo-valido");
        errorId.textContent = "";
        return true;
    }

    function generarIdUnico() {
        const prefijoPorCategoria = {
            "tarjeta gráfica": "GPU",
            "procesador": "CPU",
            "memoria ram": "RAM",
            "almacenamiento": "SSD"
        };
        const categoria = document.getElementById("ap-componente")?.value || "tarjeta gráfica";
        const prefijo = prefijoPorCategoria[categoria] || "PROD";

        let intento;
        let contador = 0;
        do {
            const sufijo = Math.floor(1000 + Math.random() * 9000);
            intento = `${prefijo}-${sufijo}`;
            contador++;
        } while (idYaExiste(intento) && contador < 50);

        return intento;
    }

    if (inputId) {
        inputId.addEventListener("input", validarCampoId);
        inputId.addEventListener("blur", validarCampoId);
    }

    if (btnGenerarId) {
        btnGenerarId.addEventListener("click", () => {
            inputId.value = generarIdUnico();
            validarCampoId();
            inputId.focus();
        });
    }

    // Especificaciones técnicas según la categoría (mismos campos que usan
    // los 30 productos originales del catálogo, para mantener consistencia)
    const ESPECIFICACIONES_POR_CATEGORIA = {
        "tarjeta gráfica": [
            { clave: "arquitectura", etiqueta: "Arquitectura", placeholder: "Ej: Ada Lovelace" },
            { clave: "memoriaVRAM", etiqueta: "Memoria VRAM", placeholder: "Ej: 16 GB GDDR7" },
            { clave: "interfaz", etiqueta: "Interfaz", placeholder: "Ej: PCIe 5.0" }
        ],
        "procesador": [
            { clave: "nucleos", etiqueta: "Núcleos", placeholder: "Ej: 16" },
            { clave: "hilos", etiqueta: "Hilos", placeholder: "Ej: 32" },
            { clave: "frecuenciaMaxima", etiqueta: "Frecuencia máxima", placeholder: "Ej: 5.7 GHz" }
        ],
        "memoria ram": [
            { clave: "capacidad", etiqueta: "Capacidad", placeholder: "Ej: 32 GB" },
            { clave: "tipo", etiqueta: "Tipo", placeholder: "Ej: DDR5" },
            { clave: "velocidad", etiqueta: "Velocidad", placeholder: "Ej: 6000 MHz" }
        ],
        "almacenamiento": [
            { clave: "capacidad", etiqueta: "Capacidad", placeholder: "Ej: 2 TB" },
            { clave: "interfaz", etiqueta: "Interfaz", placeholder: "Ej: NVMe PCIe 4.0" },
            { clave: "velocidadLectura", etiqueta: "Velocidad de lectura", placeholder: "Ej: 7000 MB/s" }
        ]
    };

    const selectComponente = document.getElementById("ap-componente");
    const contenedorEspecs = document.getElementById("ap-especificaciones-dinamicas");

    function renderizarCamposEspecificaciones() {
        if (!selectComponente || !contenedorEspecs) return;

        const categoria = selectComponente.value;
        const campos = ESPECIFICACIONES_POR_CATEGORIA[categoria] || [];

        if (campos.length === 0) {
            contenedorEspecs.innerHTML = `<p class="sin-especificaciones">Esta categoría no tiene especificaciones predefinidas.</p>`;
            return;
        }

        contenedorEspecs.innerHTML = campos.map(campo => `
            <div class="campo-espec">
                <label for="espec-${campo.clave}">${campo.etiqueta}</label>
                <input type="text" id="espec-${campo.clave}" data-clave="${campo.clave}" placeholder="${campo.placeholder}">
            </div>
        `).join("");
    }

    if (selectComponente) {
        selectComponente.addEventListener("change", renderizarCamposEspecificaciones);
        renderizarCamposEspecificaciones(); // Render inicial con la categoría por defecto
    }

    function recolectarEspecificaciones() {
        const especificaciones = {};
        if (!contenedorEspecs) return especificaciones;

        contenedorEspecs.querySelectorAll("input[data-clave]").forEach(input => {
            const valor = input.value.trim();
            if (valor) {
                especificaciones[input.dataset.clave] = valor;
            }
        });
        return especificaciones;
    }

    // Vista previa en vivo de la imagen mientras se escribe el link
    const inputImagen = document.getElementById("ap-imagen");
    const previewImagen = document.getElementById("ap-imagen-preview");
    if (inputImagen && previewImagen) {
        inputImagen.addEventListener("input", () => {
            const valor = inputImagen.value.trim();
            if (!valor) {
                previewImagen.style.display = "none";
                return;
            }
            previewImagen.src = valor;
            previewImagen.style.display = "block";
            previewImagen.onerror = () => {
                previewImagen.style.display = "none";
            };
        });
    }

    if (formAgregar) {
        formAgregar.addEventListener("submit", (e) => {
            e.preventDefault();

            const id = document.getElementById("ap-id").value.trim();
            const overrides = obtenerOverrides();

            // Validar que el ID no exista ya (bloqueo fuerte: alert + foco,
            // para que sea imposible pasar por alto un ID duplicado y que el
            // producto termine guardado como "edición" de uno existente en
            // vez de como producto nuevo)
            if (!validarCampoId()) {
                if (idYaExiste(id)) {
                    alert(`El código "${id}" ya pertenece a otro producto. Por favor usa un código distinto (puedes usar el botón "Generar" para crear uno automáticamente).`);
                } else {
                    alert("Ingresa un código / ID para el producto antes de guardar.");
                }
                inputId.focus();
                return;
            }

            const nuevoProducto = {
                id: id,
                nombre: document.getElementById("ap-nombre").value.trim(),
                marca: document.getElementById("ap-marca").value.trim(),
                pais: document.getElementById("ap-pais").value.trim() || "N/D",
                uso: document.getElementById("ap-uso").value,
                componente: document.getElementById("ap-componente").value,
                precio: Number(document.getElementById("ap-precio").value),
                imagen: document.getElementById("ap-imagen").value.trim() || "assets/img/logo.png",
                especificaciones: recolectarEspecificaciones(),
                descripcion: document.getElementById("ap-descripcion").value.trim() || "Sin descripción disponible.",
                garantia: document.getElementById("ap-garantia").value.trim() || "1 año",
                disponibilidad: true
            };

            overrides.nuevos.push(nuevoProducto);
            guardarOverrides(overrides);

            confirmacionAgregar.style.color = "#6fd88a";
            confirmacionAgregar.textContent = `Producto "${nuevoProducto.nombre}" agregado correctamente.`;
            formAgregar.reset();
            if (previewImagen) previewImagen.style.display = "none";
            if (inputId) inputId.classList.remove("campo-invalido", "campo-valido");
            if (errorId) errorId.textContent = "";
            renderizarCamposEspecificaciones(); // Regenerar campos vacíos de la categoría por defecto

            setTimeout(() => { confirmacionAgregar.textContent = ""; }, 5000);
        });
    }

    // ---------------------------------------------------
    // 3) GESTIONAR PRODUCTOS (tabla: editar / agotar / eliminar)
    // ---------------------------------------------------
    const buscadorAdmin = document.getElementById("buscador-admin");
    if (buscadorAdmin) {
        buscadorAdmin.addEventListener("input", () => renderizarTablaProductos());
    }

    renderizarTablaProductos();

    // ---------------------------------------------------
    // 4) MODAL DE EDICIÓN
    // ---------------------------------------------------
    const modalEditar = document.getElementById("modal-editar");
    const cerrarModalEditar = document.getElementById("cerrar-modal-editar");
    const formEditar = document.getElementById("form-editar-producto");

    if (cerrarModalEditar) {
        cerrarModalEditar.addEventListener("click", () => modalEditar.classList.remove("activo"));
    }
    if (modalEditar) {
        modalEditar.addEventListener("click", (e) => {
            if (e.target === modalEditar) modalEditar.classList.remove("activo");
        });
    }

    if (formEditar) {
        formEditar.addEventListener("submit", (e) => {
            e.preventDefault();

            const id = document.getElementById("ed-id").value;
            const overrides = obtenerOverrides();

            const cambios = {
                nombre: document.getElementById("ed-nombre").value.trim(),
                marca: document.getElementById("ed-marca").value.trim(),
                precio: Number(document.getElementById("ed-precio").value)
            };

            overrides.editados[id] = { ...(overrides.editados[id] || {}), ...cambios };
            guardarOverrides(overrides);

            modalEditar.classList.remove("activo");
            renderizarTablaProductos();
        });
    }
});

// ---------------------------------------------------
// FUNCIONES DE RENDER DE TABLA
// ---------------------------------------------------
function renderizarTablaProductos() {
    const tbody = document.getElementById("tabla-productos-body");
    if (!tbody) return;

    const overrides = obtenerOverrides();
    const catalogo = obtenerCatalogoCompleto();
    const filtro = (document.getElementById("buscador-admin")?.value || "").toLowerCase().trim();

    const filtrado = catalogo.filter(p =>
        p.nombre.toLowerCase().includes(filtro) ||
        p.id.toLowerCase().includes(filtro) ||
        p.marca.toLowerCase().includes(filtro)
    );

    if (filtrado.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:24px;">No se encontraron productos.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtrado.map(p => {
        const agotado = p.disponibilidad === false;
        return `
            <tr data-id="${p.id}">
                <td><img src="${p.imagen || 'assets/img/logo.png'}" class="miniatura-producto" alt="${p.nombre}" onerror="this.src='assets/img/logo.png'"></td>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>${p.marca}</td>
                <td>S/ ${Number(p.precio).toLocaleString("es-PE")}</td>
                <td><span class="estado-badge ${agotado ? "agotado" : "disponible"}">${agotado ? "Agotado" : "Disponible"}</span></td>
                <td>
                    <div class="acciones-fila">
                        <button class="btn-accion btn-editar" data-accion="editar" title="Editar">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="btn-accion btn-agotar" data-accion="agotar" title="${agotado ? "Marcar disponible" : "Marcar agotado"}">
                            <i class="fa-solid fa-${agotado ? "rotate-left" : "ban"}"></i>
                        </button>
                        <button class="btn-accion btn-eliminar" data-accion="eliminar" title="Eliminar">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");

    // Enlazar acciones de cada fila
    tbody.querySelectorAll("tr[data-id]").forEach(fila => {
        const id = fila.dataset.id;

        fila.querySelector('[data-accion="editar"]').addEventListener("click", () => abrirModalEdicion(id));
        fila.querySelector('[data-accion="agotar"]').addEventListener("click", () => toggleAgotado(id));
        fila.querySelector('[data-accion="eliminar"]').addEventListener("click", () => eliminarProducto(id));
    });
}

function abrirModalEdicion(id) {
    const catalogo = obtenerCatalogoCompleto();
    const producto = catalogo.find(p => p.id === id);
    if (!producto) return;

    document.getElementById("ed-id").value = producto.id;
    document.getElementById("ed-nombre").value = producto.nombre;
    document.getElementById("ed-marca").value = producto.marca;
    document.getElementById("ed-precio").value = producto.precio;

    document.getElementById("modal-editar").classList.add("activo");
}

function toggleAgotado(id) {
    const overrides = obtenerOverrides();
    const catalogo = obtenerCatalogoCompleto();
    const producto = catalogo.find(p => p.id === id);
    if (!producto) return;

    const estaAgotado = producto.disponibilidad === false;

    if (estaAgotado) {
        // Reactivar disponibilidad
        overrides.agotados = overrides.agotados.filter(pid => pid !== id);
        if (overrides.editados[id]) {
            overrides.editados[id].disponibilidad = true;
        } else {
            overrides.editados[id] = { disponibilidad: true };
        }
    } else {
        // Marcar como agotado
        if (!overrides.agotados.includes(id)) overrides.agotados.push(id);
    }

    guardarOverrides(overrides);
    renderizarTablaProductos();
}

function eliminarProducto(id) {
    const confirmado = confirm("¿Seguro que deseas eliminar este producto? Esta acción no se puede deshacer.");
    if (!confirmado) return;

    const overrides = obtenerOverrides();
    if (!overrides.eliminados.includes(id)) overrides.eliminados.push(id);

    // Si era un producto "nuevo" (creado desde el admin), lo quitamos directamente de esa lista también
    overrides.nuevos = overrides.nuevos.filter(p => p.id !== id);

    guardarOverrides(overrides);
    renderizarTablaProductos();
}
