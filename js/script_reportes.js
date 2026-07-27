// =========================================================
// SCRIPT: PÁGINA DE REPORTES — TechStore
// Protegida por sesión de administrador. Datos inventados
// con fines académicos (no hay backend real de ventas).
// =========================================================

const CLAVE_SESION_ADMIN_REPORTES = "techstore_admin_sesion";

// Protección de ruta
if (sessionStorage.getItem(CLAVE_SESION_ADMIN_REPORTES) !== "activa") {
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {

    const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            sessionStorage.removeItem(CLAVE_SESION_ADMIN_REPORTES);
            window.location.href = "index.html";
        });
    }

    // ---------------------------------------------------
    // DATOS INVENTADOS: ganancia por producto (top 6)
    // ---------------------------------------------------
    const datosGanancia = [
        { nombre: "RTX 5080", ganancia: 38600 },
        { nombre: "RTX 5070 Ti", ganancia: 27200 },
        { nombre: "Ryzen 9 9950X", ganancia: 21150 },
        { nombre: "Core i9-14900K", ganancia: 18900 },
        { nombre: "Samsung 990 PRO 2TB", ganancia: 15400 },
        { nombre: "Corsair Dominator 64GB", ganancia: 12300 }
    ];

    document.getElementById("producto-top").textContent = datosGanancia[0].nombre;

    const ctxBarras = document.getElementById("grafico-barras");
    if (ctxBarras) {
        new Chart(ctxBarras, {
            type: "bar",
            data: {
                labels: datosGanancia.map(d => d.nombre),
                datasets: [{
                    label: "Ganancia (S/)",
                    data: datosGanancia.map(d => d.ganancia),
                    backgroundColor: "#5ed4ff",
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        ticks: { color: "#a1a6ac", maxRotation: 30, minRotation: 0 },
                        grid: { color: "rgba(255,255,255,0.05)" }
                    },
                    y: {
                        ticks: { color: "#a1a6ac", callback: v => `S/ ${v.toLocaleString("es-PE")}` },
                        grid: { color: "rgba(255,255,255,0.05)" }
                    }
                }
            }
        });
    }

    // ---------------------------------------------------
    // DATOS INVENTADOS: distribución de ventas por categoría
    // (tema del gráfico circular: % de unidades vendidas por
    // categoría de componente)
    // ---------------------------------------------------
    const datosCategorias = [
        { categoria: "Tarjetas gráficas", porcentaje: 38 },
        { categoria: "Procesadores", porcentaje: 27 },
        { categoria: "Memoria RAM", porcentaje: 20 },
        { categoria: "Almacenamiento", porcentaje: 15 }
    ];

    const ctxCircular = document.getElementById("grafico-circular");
    if (ctxCircular) {
        new Chart(ctxCircular, {
            type: "doughnut",
            data: {
                labels: datosCategorias.map(d => d.categoria),
                datasets: [{
                    data: datosCategorias.map(d => d.porcentaje),
                    backgroundColor: ["#5ed4ff", "#6fd88a", "#ffc94a", "#ff8a80"],
                    borderColor: "#141c25",
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { color: "#a1a6ac", padding: 16 }
                    },
                    tooltip: {
                        callbacks: {
                            label: ctx => `${ctx.label}: ${ctx.parsed}%`
                        }
                    }
                }
            }
        });
    }

});
