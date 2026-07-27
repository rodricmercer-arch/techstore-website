// ======================================================
// SCRIPT PARA MOSTRAR DETALLES DEL PRODUCTO
// ======================================================



document.addEventListener('DOMContentLoaded', function () {
    const params = new URLSearchParams(window.location.search);
    const productoId = params.get('id');

    if (!productosDB) {
        console.error("ProductosDB no está definido");
        return;
    }

    const producto = productosDB.find(p => p.id === productoId);
    const contenido = document.getElementById('contenido-detalles');

    if (!producto) {
        contenido.innerHTML = `
            <div class="no-encontrado">
                <h2>Producto no encontrado</h2>
                <p>Lo sentimos, el producto que buscas no existe.</p>
                <a href="productos.html" class="btn-volver">
                    <i class="fa-solid fa-arrow-left"></i> Volver a productos
                </a>
            </div>
        `;
        return;
    }

    // Producto agotado -> bloquear acceso a su detalle
    if (producto.disponibilidad === false) {
        contenido.innerHTML = `
            <div class="no-encontrado">
                <h2>Producto agotado</h2>
                <p>Este producto no está disponible por el momento.</p>
                <a href="productos.html" class="btn-volver">
                    <i class="fa-solid fa-arrow-left"></i> Volver a productos
                </a>
            </div>
        `;
        return;
    }

    // Actualizar breadcrumb
    document.getElementById('breadcrumb-producto').textContent = producto.nombre;

    // Generar especificaciones
    let especificacionesHTML = '';

    // Primero las especificaciones técnicas
    for (const [clave, valor] of Object.entries(producto.especificaciones)) {
        const etiqueta = clave
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .trim();

        especificacionesHTML += `
            <div class="especificacion-item">
                <div class="especificacion-label">${etiqueta}</div>
                <div class="especificacion-valor">${valor}</div>
            </div>
        `;
    }

    // Luego la garantía
    especificacionesHTML += `
        <div class="especificacion-item">
            <div class="especificacion-label">Garantía</div>
            <div class="especificacion-valor">${producto.garantia}</div>
        </div>
    `;

    // Generar HTML principal
    const html = `
        <div class="detalles-container">
            <div class="detalles-imagen">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>

            <div class="detalles-info">
                <h1>${producto.nombre}</h1>
                
                <div class="detalles-marca">
                    <div><span>Marca:</span> ${producto.marca}</div>
                    <div><span>Código:</span> ${producto.id}</div>
                    <div><span>País:</span> ${producto.pais}</div>
                </div>

                <div class="detalles-precio">
                    S/ ${producto.precio.toLocaleString("es-PE")}
                </div>

                <p class="detalles-descripcion">
                    ${producto.descripcion}
                </p>
                
                <div class="detalles-badges">
                    <span class="badge badge-componente">${producto.componente.toUpperCase()}</span>
                    <span class="badge badge-uso">${producto.uso.toUpperCase()}</span>
                    <span class="badge badge-garantia">
                        <i class="fa-solid fa-shield"></i> ${producto.garantia}
                    </span>
                </div>

                <div class="detalles-especificaciones">
                    <h3>Especificaciones Técnicas</h3>
                    ${especificacionesHTML}
                </div>

                <div class="botones-accion">
                    <button class="btn-comprar" onclick="agregarAlCarrito('${producto.id}')">
                        <i class="fa-solid fa-shopping-cart"></i> Agregar al carrito
                </button>
                </div>
            </div>
        </div>
    `;

    contenido.innerHTML = html;

    // ===== PRODUCTOS RELACIONADOS =====
    // Buscar productos del mismo componente o uso (máximo 8)
    const productosRelacionados = productosDB
        .filter(p => p.id !== productoId &&
            (p.componente === producto.componente || p.uso === producto.uso))
        .slice(0, 4);

    if (productosRelacionados.length === 0) {
        document.getElementById('seccion-relacionados').style.display = 'none';
    } else {
        let grillaHTML = '';
        productosRelacionados.forEach(prod => {
            grillaHTML += `
                <div class="tarjeta-relacionada">
                    <div class="tarjeta-relacionada-img">
                        <img src="${prod.imagen}" alt="${prod.nombre}">
                    </div>
                    <h3 class="tarjeta-relacionada-nombre">${prod.nombre}</h3>
                    <p class="tarjeta-relacionada-precio">S/ ${prod.precio.toLocaleString('es-PE')}</p>
                    <button class="tarjeta-relacionada-btn" onclick="irADetalles('${prod.id}')">
                        Ver detalles
                    </button>
                </div>
            `;
        });
        document.getElementById('grilla-relacionados').innerHTML = grillaHTML;
    }
});

// ======================================================
// SCRIPT PARA EL BREADCRUMB
// ======================================================


// Función para ir al inicio
function irAlInicio() {
    window.location.href = 'index.html';
}

// Función para ir a detalles del producto
function irADetalles(productoId) {
    window.location.href = `detalles.html?id=${productoId}`;
}