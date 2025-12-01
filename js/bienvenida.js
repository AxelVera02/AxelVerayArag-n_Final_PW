// Bienvenida interactiva
document.addEventListener('DOMContentLoaded', function() {
    // Solicitar nombre, apellido y edad
    const nombre = prompt('¡Bienvenido! Por favor, ingresa tu nombre:');
    const apellido = prompt('Ahora ingresa tu apellido:');
    const edad = parseInt(prompt('¿Cuál es tu edad?'));

    // Contenedor para el saludo
    const saludoDiv = document.getElementById('saludoPersonalizado');

    if (nombre && apellido && !isNaN(edad)) {
        // Determinar si es mayor o menor
        let mensaje = '';
        if (edad > 20) {
            mensaje = 'Es mayor de 20 años';
        } else if (edad < 20) {
            mensaje = 'Es menor de 20 años';
        } else {
            mensaje = 'Tiene exactamente 20 años';
        }

        // Crear saludo personalizado
        saludoDiv.innerHTML = `
            <div class="saludo-box">
                <h2>¡Hola, ${nombre} ${apellido}!</h2>
                <p><strong>Edad:</strong> ${edad} años</p>
                <p><strong>Clasificación:</strong> ${mensaje}</p>
                <p>Esperamos que disfrutes navegando por nuestro sitio web.</p>
            </div>
        `;

        // Agregar estilos al saludo
        const style = document.createElement('style');
        style.textContent = `
            .saludo-box {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 2rem;
                border-radius: 10px;
                margin-top: 1rem;
            }
            .saludo-box h2 {
                margin-bottom: 1rem;
                color: white;
            }
            .saludo-box p {
                margin: 0.5rem 0;
                font-size: 1.1rem;
            }
        `;
        document.head.appendChild(style);
    } else {
        saludoDiv.innerHTML = `
            <p>¡Bienvenido! Explora nuestro sitio web.</p>
        `;
    }

    // Menú responsive
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Manejo de dropdowns en móvil
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
    });
});