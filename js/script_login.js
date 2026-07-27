// =========================================================
// SCRIPT: LOGIN ADMINISTRADOR — TechStore
// Valida credenciales (admin/admin) y crea sesión en localStorage
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    const CLAVE_SESION = "techstore_admin_sesion";
    const USUARIO_VALIDO = "admin";
    const CONTRASENA_VALIDA = "admin";

    const formLogin = document.getElementById("form-login");
    const errorLogin = document.getElementById("error-login");
    const togglePassword = document.getElementById("toggle-password");
    const inputContrasena = document.getElementById("contrasena");

    // Si ya hay sesión activa, redirigir directo al panel
    if (sessionStorage.getItem(CLAVE_SESION) === "activa") {
        window.location.href = "admin.html";
        return;
    }

    // Mostrar / ocultar contraseña
    if (togglePassword) {
        togglePassword.addEventListener("click", () => {
            const esPassword = inputContrasena.type === "password";
            inputContrasena.type = esPassword ? "text" : "password";
            togglePassword.innerHTML = esPassword
                ? '<i class="fa-solid fa-eye-slash"></i>'
                : '<i class="fa-solid fa-eye"></i>';
        });
    }

    if (formLogin) {
        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();

            const usuario = document.getElementById("usuario").value.trim();
            const contrasena = document.getElementById("contrasena").value;

            if (usuario === USUARIO_VALIDO && contrasena === CONTRASENA_VALIDA) {
                // Sesión válida solo durante esta pestaña/navegación
                sessionStorage.setItem(CLAVE_SESION, "activa");
                window.location.href = "admin.html";
            } else {
                errorLogin.textContent = "Usuario o contraseña incorrectos. Inténtalo de nuevo.";
                formLogin.classList.add("shake");
                setTimeout(() => formLogin.classList.remove("shake"), 400);
            }
        });
    }

});
