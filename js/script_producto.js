// ==================== BUSCADOR ====================

const inputBusqueda = document.getElementById("inputBusqueda");
const inputPrecioMin = document.getElementById("precio-min");
const inputPrecioMax = document.getElementById("precio-max");
const botonPrecio = document.getElementById("botonPrecio");
// ==================== LIMPIAR BÚSQUEDA ====================

const botonLimpiar = document.querySelector('.boton-limpiar');

botonLimpiar.addEventListener('click', () => {

    inputBusqueda.value = '';
    actualizarFiltros();
    inputBusqueda.focus();
});

// ==================== FILTROS ====================

const checkboxesMarca = document.querySelectorAll(
    '.grupo-marca input[type="checkbox"]'
);

const checkboxesUso = document.querySelectorAll(
    '.grupo-uso input[type="checkbox"]'
);

const checkboxesComponentes = document.querySelectorAll(
    '.grupo-componentes input[type="checkbox"]'
);

const checkboxesPais = document.querySelectorAll(
    '.grupo-pais input[type="checkbox"]'
);

// ==================== TARJETAS ====================

const tarjetas = document.querySelectorAll(".tarjeta");

// ==================== EVENTO BOTÓN "VER DETALLES" ====================

const botonesDetalles = document.querySelectorAll(".btn-detalles");

botonesDetalles.forEach(function (boton) {
    boton.addEventListener('click', function () {
        // Obtener el código del producto (ID)
        const tarjeta = this.closest('.tarjeta');
        const codigoProducto = tarjeta.querySelector('.producto-codigo').textContent.replace('Cód: ', '').trim();

        // Redirigir a la página de detalles con el ID
        window.location.href = `detalles.html?id=${codigoProducto}`;
    });
});


// ==================== FUNCIÓN GENERAL ====================

function actualizarFiltros() {

    // TEXTO BUSCADOR
    const textoBusqueda = inputBusqueda.value.toLowerCase();
    const precioMinimo = inputPrecioMin.value;
    const precioMaximo = inputPrecioMax.value;

    // ARRAYS ACTIVOS
    const marcasActivas = [];
    const usosActivos = [];
    const componentesActivos = [];
    const paisesActivos = [];



    // MARCAS
    checkboxesMarca.forEach(function (checkbox) {

        if (checkbox.checked) {
            marcasActivas.push(checkbox.value);
        }

    });


    // USOS
    checkboxesUso.forEach(function (checkbox) {

        if (checkbox.checked) {
            usosActivos.push(checkbox.value);
        }

    });


    // COMPONENTES
    checkboxesComponentes.forEach(function (checkbox) {

        if (checkbox.checked) {
            componentesActivos.push(checkbox.value);
        }

    });


    // PAÍSES
    checkboxesPais.forEach(function (checkbox) {

        if (checkbox.checked) {
            paisesActivos.push(checkbox.value);
        }

    });


    console.log("BUSCADOR:", textoBusqueda);
    console.log("MARCAS:", marcasActivas);
    console.log("USOS:", usosActivos);
    console.log("COMPONENTES:", componentesActivos);
    console.log("PRECIO MIN:", precioMinimo);
    console.log("PRECIO MAX:", precioMaximo);



    // RECORRER TARJETAS
    tarjetas.forEach(function (tarjeta) {

        const nombreProducto = tarjeta
            .querySelector(".producto-nombre")
            .textContent
            .toLowerCase();

        const marcaProducto = tarjeta
            .querySelector(".marca-nombre")
            .textContent
            .toLowerCase();

        const usoProducto = tarjeta
            .querySelector(".badge-uso")
            .textContent
            .toLowerCase()
            .trim();

        const componenteProducto = tarjeta
            .querySelector(".badge-tipo-componente")
            .textContent
            .toLowerCase()
            .trim();

        const paisProducto = tarjeta
            .querySelector(".pais-origen")
            .textContent
            .toLowerCase()
            .trim();

        const precioProducto = parseInt(
            tarjeta
                .querySelector(".producto-precio")
                .textContent
                .replace("S/", "")
                .replace(",", "")
                .trim()
        );


        // VALIDACIONES
        const coincideBusqueda =
            nombreProducto.includes(textoBusqueda);

        const coincideMarca =
            marcasActivas.length === 0 ||
            marcasActivas.includes(marcaProducto);

        const coincideUso =
            usosActivos.length === 0 ||
            usosActivos.includes(usoProducto);

        const coincideComponente =
            componentesActivos.length === 0 ||
            componentesActivos.includes(componenteProducto);

        const coincidePais =
            paisesActivos.length === 0 ||
            paisesActivos.includes(paisProducto);

        const coincidePrecio =
            (precioMinimo === "" || precioProducto >= parseInt(precioMinimo)) &&
            (precioMaximo === "" || precioProducto <= parseInt(precioMaximo));


        // RESULTADO FINAL
        if (
            coincideBusqueda &&
            coincideMarca &&
            coincideUso &&
            coincideComponente &&
            coincidePais &&
            coincidePrecio
        ) {

            tarjeta.style.display = "flex";

        } else {

            tarjeta.style.display = "none";

        }

        console.log("PRECIO TARJETA:", precioProducto);

    });

}


// ==================== EVENTOS ====================

// BUSCADOR
inputBusqueda.addEventListener("input", actualizarFiltros);
inputPrecioMin.addEventListener("input", actualizarFiltros);
inputPrecioMax.addEventListener("input", actualizarFiltros);

// FILTROS MARCA
checkboxesMarca.forEach(function (checkbox) {

    checkbox.addEventListener("change", actualizarFiltros);

});


// FILTROS USO
checkboxesUso.forEach(function (checkbox) {

    checkbox.addEventListener("change", actualizarFiltros);

});


// FILTROS COMPONENTES
checkboxesComponentes.forEach(function (checkbox) {

    checkbox.addEventListener("change", actualizarFiltros);

});


// FILTROS PAÍS
checkboxesPais.forEach(function (checkbox) {

    checkbox.addEventListener("change", actualizarFiltros);

});


botonPrecio.addEventListener("click", function () {

    console.log(inputPrecioMin.value);

    console.log(inputPrecioMax.value);

});