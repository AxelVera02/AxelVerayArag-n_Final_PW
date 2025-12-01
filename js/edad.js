// Funciones para verificación de edad
function verificarEdad() {
    const edad = parseInt(document.getElementById('edadInput').value);
    const resultado = document.getElementById('resultadoEdad');

    if (isNaN(edad) || edad < 0) {
        resultado.innerHTML = '<p class="error">Por favor, ingresa una edad válida</p>';
        return;
    }

    let mensaje = '';
    let clase = '';

    if (edad > 20) {
        mensaje = 'Es mayor de 20 años';
        clase = 'mayor';
    } else if (edad < 20) {
        mensaje = 'Es menor de 20 años';
        clase = 'menor';
    } else {
        mensaje = 'Tiene exactamente 20 años';
        clase = 'exacto';
    }

    resultado.innerHTML = `
        <div class="edad-resultado ${clase}">
            <h3>Resultado</h3>
            <p>Edad ingresada: <strong>${edad} años</strong></p>
            <p>${mensaje}</p>
        </div>
    `;

    // Agregar estilos dinámicos
    const style = document.createElement('style');
    style.textContent = `
        .edad-resultado {
            padding: 1.5rem;
            border-radius: 10px;
            margin-top: 1rem;
            text-align: center;
        }
        .edad-resultado.mayor {
            background: #2ed573;
            color: white;
        }
        .edad-resultado.menor {
            background: #ff6b81;
            color: white;
        }
        .edad-resultado.exacto {
            background: #ffa502;
            color: white;
        }
    `;
    if (!document.getElementById('edad-styles')) {
        style.id = 'edad-styles';
        document.head.appendChild(style);
    }
}