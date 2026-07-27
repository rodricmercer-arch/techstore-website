// =========================================================
// SCRIPT: SINCRONIZACIÓN ADMIN <-> SITIO PÚBLICO — TechStore
// =========================================================
// Los 30 productos originales viven "hardcodeados" en productos.html
// y en productosDB (productos_datos.js). Como no hay backend real,
// este script guarda los cambios del admin (nuevos productos,
// ediciones, bajas y eliminaciones) en localStorage bajo la clave
// TECHSTORE_OVERRIDES, y lo aplica tanto en productos.html como en
// detalles.html para que todo el sitio quede sincronizado.
// =========================================================

const CLAVE_OVERRIDES = "techstore_overrides";

// Estructura guardada:
// {
//   nuevos: [ {id, nombre, marca, pais, uso, componente, precio, imagen, especificaciones, descripcion, garantia, disponibilidad} ],
//   editados: { "ID_PRODUCTO": { ...campos modificados... } },
//   eliminados: [ "ID_PRODUCTO", ... ],
//   agotados: [ "ID_PRODUCTO", ... ]   // productos marcados sin stock (no eliminados)
// }

function obtenerOverrides() {
    const data = JSON.parse(localStorage.getItem(CLAVE_OVERRIDES));
    return data || { nuevos: [], editados: {}, eliminados: [], agotados: [] };
}

function guardarOverrides(overrides) {
    localStorage.setItem(CLAVE_OVERRIDES, JSON.stringify(overrides));
}

// Guardamos una copia INMUTABLE de los productos originales (los 30 de
// productos_datos.js) apenas se carga este script, ANTES de que
// aplicarOverridesAProductosDB() pueda mutar productosDB. Así evitamos que
// obtenerCatalogoCompleto() combine dos veces los productos nuevos
// (una desde productosDB ya mutado, y otra desde overrides.nuevos).
const PRODUCTOS_ORIGINALES = (typeof productosDB !== "undefined") ? [...productosDB] : [];

// Devuelve la lista completa de productos (originales + nuevos - eliminados,
// con ediciones y estado de agotado aplicado). Usa PRODUCTOS_ORIGINALES como
// base fija, nunca productosDB (que puede haber sido mutado).
function obtenerCatalogoCompleto() {
    const overrides = obtenerOverrides();
    const base = PRODUCTOS_ORIGINALES;

    // Combinar originales + nuevos
    let catalogo = [...base, ...overrides.nuevos];

    // Quitar eliminados
    catalogo = catalogo.filter(p => !overrides.eliminados.includes(p.id));

    // Aplicar ediciones y estado agotado
    catalogo = catalogo.map(p => {
        let producto = { ...p };
        if (overrides.editados[p.id]) {
            producto = { ...producto, ...overrides.editados[p.id] };
        }
        if (overrides.agotados.includes(p.id)) {
            producto.disponibilidad = false;
        }
        return producto;
    });

    return catalogo;
}

// =========================================================
// APLICAR EN productos.html: oculta eliminados/agotados de las
// tarjetas hardcodeadas, actualiza precio/nombre editados y
// agrega tarjetas nuevas creadas desde el admin.
// =========================================================
function sincronizarPaginaProductos() {
    const grilla = document.querySelector(".grilla-articulos");
    if (!grilla) return;

    const overrides = obtenerOverrides();

    // 1) Recorrer tarjetas existentes en el HTML
    const tarjetas = grilla.querySelectorAll(".tarjeta");
    tarjetas.forEach(tarjeta => {
        const codigoEl = tarjeta.querySelector(".producto-codigo");
        if (!codigoEl) return;
        const id = codigoEl.textContent.replace("Cód:", "").trim();

        // Eliminado -> quitar del DOM
        if (overrides.eliminados.includes(id)) {
            tarjeta.remove();
            return;
        }

        // Editado -> actualizar nombre/precio visibles
        if (overrides.editados[id]) {
            const cambios = overrides.editados[id];
            if (cambios.nombre) {
                const nombreEl = tarjeta.querySelector(".producto-nombre");
                if (nombreEl) nombreEl.textContent = cambios.nombre;
            }
            if (cambios.precio) {
                const precioEl = tarjeta.querySelector(".producto-precio");
                if (precioEl) precioEl.textContent = `S/ ${Number(cambios.precio).toLocaleString("es-PE")}`;
            }
        }

        // Agotado -> marcar visualmente y bloquear "ver detalles"
        if (overrides.agotados.includes(id)) {
            marcarTarjetaAgotada(tarjeta);
        }
    });

    // 2) Agregar tarjetas de productos nuevos creados desde el admin
    //    (usamos obtenerCatalogoCompleto() en vez de overrides.nuevos "crudo"
    //    para que las ediciones posteriores del admin también se reflejen aquí)
    const catalogoCompleto = obtenerCatalogoCompleto();
    const idsOriginales = new Set(PRODUCTOS_ORIGINALES.map(p => p.id));

    catalogoCompleto
        .filter(p => !idsOriginales.has(p.id)) // solo productos nuevos (no los 30 originales)
        .forEach(producto => {
            const agotado = producto.disponibilidad === false;
            const tarjetaHTML = crearTarjetaHTML(producto, agotado);
            grilla.insertAdjacentHTML("beforeend", tarjetaHTML);
        });

    // 3) Re-enganchar el evento "Ver detalles" para las tarjetas nuevas
    grilla.querySelectorAll(".btn-detalles").forEach(boton => {
        if (boton.dataset.enlazado) return;
        boton.dataset.enlazado = "true";
        boton.addEventListener("click", function () {
            if (boton.disabled) return;
            const tarjeta = this.closest(".tarjeta");
            const codigoProducto = tarjeta.querySelector(".producto-codigo").textContent.replace("Cód:", "").trim();
            window.location.href = `detalles.html?id=${codigoProducto}`;
        });
    });
}

function marcarTarjetaAgotada(tarjeta) {
    if (tarjeta.classList.contains("tarjeta-agotada")) return;
    tarjeta.classList.add("tarjeta-agotada");

    const img = tarjeta.querySelector(".tarjeta-superior");
    if (img && !img.querySelector(".etiqueta-agotado")) {
        img.insertAdjacentHTML("beforeend", '<span class="etiqueta-agotado">Agotado</span>');
    }

    const boton = tarjeta.querySelector(".btn-detalles");
    if (boton) {
        boton.disabled = true;
        boton.textContent = "Sin stock";
    }
}

function escaparHTML(texto) {
    if (texto === null || texto === undefined) return "";
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function crearTarjetaHTML(producto, agotado) {
    const usoClase = (producto.uso || "").toLowerCase().replace(/\s+/g, "-");
    const nombre = escaparHTML(producto.nombre);
    const marca = escaparHTML(producto.marca);
    const pais = escaparHTML(producto.pais || "");
    const id = escaparHTML(producto.id);
    const imagen = escaparHTML(producto.imagen || "assets/img/logo.png");

    return `
        <article class="tarjeta${agotado ? " tarjeta-agotada" : ""}">
          <div class="tarjeta-superior">
            <img src="${imagen}" alt="${nombre}" class="producto-img" onerror="this.src='assets/img/logo.png'" />
            <span class="badge-tipo-componente"> ${capitalizar(producto.componente)} </span>
            ${agotado ? '<span class="etiqueta-agotado">Agotado</span>' : ""}
          </div>
          <div class="badge-uso ${usoClase}">${capitalizar(producto.uso)}</div>
          <div class="tarjeta-info">
            <div class="meta-datos">
              <span class="marca-nombre">${marca}</span>
              <span class="pais-origen">${pais}</span>
            </div>
            <h3 class="producto-nombre">${nombre}</h3>
            <p class="producto-codigo">Cód: ${id}</p>
            <div class="tarjeta-inferior">
              <p class="producto-precio">S/ ${Number(producto.precio).toLocaleString("es-PE")}</p>
              <button class="btn-detalles"${agotado ? " disabled" : ""}>${agotado ? "Sin stock" : "Ver detalles"}</button>
            </div>
          </div>
        </article>
    `;
}

function capitalizar(texto) {
    if (!texto) return "";
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// =========================================================
// APLICAR EN detalles.html: combina productosDB con overrides
// antes de que script_detalles.js busque el producto por id.
// =========================================================
function aplicarOverridesAProductosDB() {
    if (typeof productosDB === "undefined") return;
    const catalogoCompleto = obtenerCatalogoCompleto();
    // Reemplazar el contenido del array global (mismo objeto, mismo scope)
    productosDB.length = 0;
    catalogoCompleto.forEach(p => productosDB.push(p));
}

// =========================================================
// INICIALIZACIÓN AUTOMÁTICA SEGÚN LA PÁGINA
// =========================================================
// IMPORTANTE: este script se ejecuta de forma SÍNCRONA (no espera
// DOMContentLoaded) porque script_producto.js (en productos.html) y
// script_detalles.js (en detalles.html) capturan el estado del DOM /
// de productosDB apenas se cargan, antes de que el DOM esté "completo".
// Como <script> se coloca al final del <body>, el HTML ya existe en
// este punto, así que podemos manipular el DOM de inmediato.

// 1) Actualizar productosDB en memoria (para detalles.html)
if (typeof productosDB !== "undefined") {
    aplicarOverridesAProductosDB();
}

// 2) Sincronizar tarjetas visibles en productos.html
if (document.querySelector(".grilla-articulos")) {
    sincronizarPaginaProductos();
}
