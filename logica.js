// Esperamos a que el navegador termine de leer todo el HTML
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. EL "SENSOR" DE SCROLL (Efecto Fade-In)
    // ==========================================
    const elementosARevelar = document.querySelectorAll('.revelar');

    const opciones = {
        root: null, 
        threshold: 0.15, 
    };

    const observador = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('activo');
                observador.unobserve(entrada.target); 
            }
        });
    }, opciones);

    elementosARevelar.forEach(elemento => {
        observador.observe(elemento);
    });

    // ==========================================
    // 2. LÓGICA DEL MENÚ HAMBURGUESA (¡Lo nuevo!)
    // ==========================================
    // Identificamos los elementos en el HTML
    const btnMenu = document.getElementById('btn-menu');
    const menuDesplegable = document.getElementById('menu-desplegable');
    const enlacesMenu = document.querySelectorAll('.link-menu');

    // Escuchamos el clic en el botón de hamburguesa
    if (btnMenu && menuDesplegable) {
        btnMenu.addEventListener('click', () => {
            // Toggle: Si la clase no está, la pone. Si ya está, la quita.
            btnMenu.classList.toggle('activo'); // Transforma rayitas en X
            menuDesplegable.classList.toggle('abierto'); // Muestra/Oculta el menú
        });

        // Hacemos que el menú se cierre automáticamente cuando el usuario elige una opción
        enlacesMenu.forEach(enlace => {
            enlace.addEventListener('click', () => {
                btnMenu.classList.remove('activo');
                menuDesplegable.classList.remove('abierto');
            });
        });
    }

    // ==========================================
    // 3. SIMULACIÓN DEL FORMULARIO DE CONTACTO
    // ==========================================
    const formulario = document.getElementById('formulario-contacto');
    
    if(formulario) {
        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault();
            alert("¡Mensaje de prueba recibido! Esta es la parte que conectaremos al backend.");
            formulario.reset(); 
        });
    }

});
