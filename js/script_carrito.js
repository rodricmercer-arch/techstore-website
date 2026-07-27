// ======================================================
// CARRITO DE COMPRAS - Integrado con productos-datos.js
// ======================================================

// Inicializar carrito desde localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

const codigos_descuento = {
    "TECH100": 100,
    "LSIHR":   200,
    "GAMER50": 50
};

let descuento_aplicado = 0; // Descuento por cupón manual (monto fijo en S/)

// ==================== CONFIGURACIÓN DE DESCUENTOS AUTOMÁTICOS ====================

// TIPO 2: Oferta por Fiestas Patrias (Perú) — % automático por temporada
const FIESTAS_PATRIAS_ACTIVO = true; // Se activa/desactiva manualmente según campaña
const FIESTAS_PATRIAS_PORCENTAJE = 0.15; // 15%

// TIPO 3: Descuento por volumen de compra — % automático según cantidad
function calcularPorcentajeVolumen(cantidadTotal) {
    if (cantidadTotal >= 6) return 0.10; // 10% si compras 6+ unidades
    if (cantidadTotal >= 3) return 0.05; // 5% si compras 3-5 unidades
    return 0;
}

// TIPO 4: Descuento por método de pago (Yape/Plin) — % adicional
const DESCUENTO_METODO_PAGO_PORCENTAJE = 0.05; // 5%

// ==================== FUNCIONES DE CÁLCULO ====================

function calcularSubtotal() {
    let subtotal = 0;
    for (let i = 0; i < carrito.length; i++) {
        subtotal = subtotal + (carrito[i].precio * carrito[i].cantidad);
    }
    return subtotal;
}

function calcularCantidadTotal() {
    let cantidad_total = 0;
    for (let i = 0; i < carrito.length; i++) {
        cantidad_total = cantidad_total + carrito[i].cantidad;
    }
    return cantidad_total;
}

function actualizarResumen() {
    const subtotal = calcularSubtotal();
    const cantidadTotal = calcularCantidadTotal();

    // ---- Descuento Fiestas Patrias (sobre el subtotal) ----
    let montoFiestasPatrias = 0;
    const filaFP = document.getElementById("fila-fiestas-patrias");
    const bannerFP = document.getElementById("banner-fiestas-patrias");
    if (FIESTAS_PATRIAS_ACTIVO && subtotal > 0) {
        montoFiestasPatrias = subtotal * FIESTAS_PATRIAS_PORCENTAJE;
        if (filaFP) {
            filaFP.style.display = "flex";
            document.getElementById("valor-fiestas-patrias").textContent = "-S/ " + montoFiestasPatrias.toFixed(2);
        }
        if (bannerFP) bannerFP.style.display = "flex";
    } else {
        if (filaFP) filaFP.style.display = "none";
        if (bannerFP) bannerFP.style.display = "none";
    }

    // ---- Descuento por volumen de compra (sobre el subtotal) ----
    let montoVolumen = 0;
    const porcentajeVolumen = calcularPorcentajeVolumen(cantidadTotal);
    const filaVolumen = document.getElementById("fila-volumen");
    if (porcentajeVolumen > 0 && subtotal > 0) {
        montoVolumen = subtotal * porcentajeVolumen;
        if (filaVolumen) {
            filaVolumen.style.display = "flex";
            document.getElementById("label-volumen").textContent =
                `${(porcentajeVolumen * 100).toFixed(0)}% por comprar ${cantidadTotal} unidades`;
            document.getElementById("valor-volumen").textContent = "-S/ " + montoVolumen.toFixed(2);
        }
    } else {
        if (filaVolumen) filaVolumen.style.display = "none";
    }

    // ---- Descuento por método de pago (Yape/Plin) ----
    let montoMetodoPago = 0;
    const selectMetodo = document.getElementById("select-metodo-pago");
    const filaMetodoPago = document.getElementById("fila-metodo-pago");
    const mensajeMetodoPago = document.getElementById("mensaje-metodo-pago");
    if (selectMetodo && selectMetodo.value === "yape_plin" && subtotal > 0) {
        montoMetodoPago = subtotal * DESCUENTO_METODO_PAGO_PORCENTAJE;
        if (filaMetodoPago) {
            filaMetodoPago.style.display = "flex";
            document.getElementById("valor-metodo-pago").textContent = "-S/ " + montoMetodoPago.toFixed(2);
        }
        if (mensajeMetodoPago) {
            mensajeMetodoPago.textContent = "✅ 5% adicional aplicado por pagar con Yape/Plin";
            mensajeMetodoPago.style.color = "#2ecc71";
        }
    } else {
        if (filaMetodoPago) filaMetodoPago.style.display = "none";
        if (mensajeMetodoPago) mensajeMetodoPago.textContent = "";
    }

    // ---- Total final: subtotal - cupón - fiestas patrias - volumen - método de pago ----
    const total = Math.max(
        0,
        subtotal - descuento_aplicado - montoFiestasPatrias - montoVolumen - montoMetodoPago
    );

    if (document.getElementById("subtotal-resumen")) {
        document.getElementById("subtotal-resumen").textContent = "S/ " + subtotal.toFixed(2);
    }
    if (document.getElementById("total-resumen")) {
        document.getElementById("total-resumen").textContent    = "S/ " + total.toFixed(2);
    }

    const contadorNav = document.getElementById("contador-nav");
    if (contadorNav) {
        contadorNav.textContent = cantidadTotal;
    }

    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// ==================== FUNCIONES DE CANTIDAD ====================

function aumentar(id) {
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id === id) {
            carrito[i].cantidad = carrito[i].cantidad + 1;
        }
    }
    renderCarrito();
}

function disminuir(id) {
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id === id) {
            if (carrito[i].cantidad > 1) {
                carrito[i].cantidad = carrito[i].cantidad - 1;
            }
        }
    }
    renderCarrito();
}

function eliminar(id) {
    carrito = carrito.filter(function(producto) {
        return producto.id !== id;
    });
    renderCarrito();
}

// ==================== FUNCIÓN PARA AGREGAR AL CARRITO ====================

function agregarAlCarrito(productoId) {
    console.log("Intentando agregar:", productoId);
    console.log("productosDB existe:", typeof productosDB !== 'undefined');
    
    // Validar que productosDB exista
    if (typeof productosDB === 'undefined') {
        alert("❌ Error: Base de datos de productos no cargada");
        console.error("productosDB no está definido");
        return;
    }

    // Buscar el producto en productosDB
    const producto = productosDB.find(p => p.id === productoId);

    if (!producto) {
        alert("❌ Producto no encontrado: " + productoId);
        console.error("Producto no encontrado con ID:", productoId);
        return;
    }

    console.log("Producto encontrado:", producto.nombre);

    // Buscar si ya existe en el carrito
    const productoEnCarrito = carrito.find(p => p.id === producto.id);

    if (productoEnCarrito) {
        // Si ya existe, aumentar cantidad
        productoEnCarrito.cantidad++;
        console.log("Cantidad aumentada de:", producto.nombre);
    } else {
        // Si no existe, agregarlo
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            codigo: producto.id,
            marca: producto.marca,
            precio: producto.precio,
            cantidad: 1,
            imagen: producto.imagen
        });
        console.log("Producto agregado:", producto.nombre);
    }

    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar el contador del nav
    actualizarResumen();
    
    // Mostrar confirmación
    alert(`✅ ${producto.nombre} agregado al carrito`);
}

// ==================== FUNCIÓN PARA APLICAR DESCUENTO ====================

function aplicarDescuento() {
    const codigo  = document.getElementById("input-codigo").value.toUpperCase().trim();
    const mensaje = document.getElementById("mensaje-descuento");

    if (codigos_descuento[codigo]) {
        descuento_aplicado = codigos_descuento[codigo];

        document.getElementById("fila-descuento").style.display      = "flex";
        document.getElementById("label-codigo-aplicado").textContent = "(Código: " + codigo + ")";
        document.getElementById("valor-descuento").textContent        = "-S/ " + descuento_aplicado.toFixed(2);

        mensaje.textContent = "✅ Código aplicado.";
        mensaje.style.color = "#2ecc71";
    } else {
        descuento_aplicado = 0;
        document.getElementById("fila-descuento").style.display = "none";

        mensaje.textContent = "❌ Código inválido";
        mensaje.style.color = "#e74c3c";
    }

    actualizarResumen();
}

// ==================== RENDERIZAR CARRITO ====================

function renderCarrito() {
    const contenedor = document.getElementById("lista-productos");

    if (!contenedor) return; // Si no estamos en carrito.html, salir

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="carrito-vacio">
                <i class="fa-solid fa-cart-shopping"></i>
                <p>Tu carrito está vacío.</p>
            </div>
        `;
        actualizarResumen();
        return;
    }

    let html = "";

    for (let i = 0; i < carrito.length; i++) {
        const producto = carrito[i];
        const subtotal = producto.precio * producto.cantidad;

        html += `
            <div class="fila-producto">
                <div class="fila-contenido">

                    <div class="info-producto">
                        <img src="${producto.imagen}" alt="${producto.nombre}">
                        <div>
                            <p class="nombre">${producto.nombre}</p>
                            <p class="codigo">${producto.codigo}</p>
                            <p class="marca">Marca: ${producto.marca}</p>
                        </div>
                    </div>

                    <div class="control-cantidad">
                        <button class="btn-cantidad" onclick="aumentar('${producto.id}')">+</button>
                        <span class="numero-cantidad">${producto.cantidad}</span>
                        <button class="btn-cantidad" onclick="disminuir('${producto.id}')">−</button>
                    </div>

                    <div class="precio-unitario">S/ ${producto.precio.toFixed(2)}</div>

                    <div class="subtotal-producto">S/ ${subtotal.toFixed(2)}</div>

                </div>

                <div class="fila-acciones">
                    <button class="btn-remover" onclick="eliminar('${producto.id}')">
                        <i class="fa-solid fa-trash"></i> Remover
                    </button>
                </div>
            </div>
        `;
    }

    contenedor.innerHTML = html;
    actualizarResumen();
}

// ==================== INICIALIZAR ====================

// Cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Si estamos en carrito.html, renderizar la lista
    if (document.getElementById("lista-productos")) {
        renderCarrito();
    }

    // Recalcular al cambiar el método de pago (descuento Yape/Plin)
    const selectMetodo = document.getElementById("select-metodo-pago");
    if (selectMetodo) {
        selectMetodo.addEventListener("change", actualizarResumen);
    }
    
    // Actualizar contador en el navbar
    actualizarResumen();
});

// Actualizar contador incluso antes de que DOMContentLoaded se ejecute
if (document.getElementById("contador-nav")) {
    let cantidad_total = 0;
    for (let i = 0; i < carrito.length; i++) {
        cantidad_total = cantidad_total + carrito[i].cantidad;
    }
    document.getElementById("contador-nav").textContent = cantidad_total;
}