// Script para el formulario de examen con EmailJS

// ============================================
// CONFIGURACIÓN DE EMAILJS
// ============================================
// Reemplaza estos valores con los tuyos de EmailJS
const EMAILJS_CONFIG = {
    PUBLIC_KEY: '_Sx5z1s2bCEI5TAfD',           // Ej: 'user_abc123xyz'
    SERVICE_ID: 'service_gsokp2k',           // Ej: 'service_gmail'
    TEMPLATE_ID_EXAMEN: 'template_fq8qcfu'  // Ej: 'template_examen'
};

// Respuestas correctas del examen
const RESPUESTAS_CORRECTAS = {
    pregunta1: 'Python',
    pregunta2: 'Verdadero',
    pregunta3: 'lenguaje de marcado de hipertexto', // Se validará de forma flexible
    pregunta4: 'Central Processing Unit',
    pregunta5: 'Verdadero'
};

// Inicializar EmailJS
(function() {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
})();

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formExamen');
    const mensajeResultado = document.getElementById('mensaje-resultado-examen');
    
    // Manejar el envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validarFormularioExamen()) {
            enviarFormularioExamenEmailJS();
        }
    });
});

function validarFormularioExamen() {
    const pregunta1 = document.querySelector('input[name="pregunta1"]:checked');
    const pregunta2 = document.querySelector('input[name="pregunta2"]:checked');
    const pregunta3 = document.getElementById('pregunta3').value.trim();
    const pregunta4 = document.querySelector('input[name="pregunta4"]:checked');
    const pregunta5 = document.querySelector('input[name="pregunta5"]:checked');
    
    // Validar que todas las preguntas estén respondidas
    if (!pregunta1 || !pregunta2 || !pregunta3 || !pregunta4 || !pregunta5) {
        mostrarMensaje('Por favor, responda todas las preguntas antes de enviar el examen.', 'error');
        return false;
    }
    
    // Validar que la pregunta 3 tenga al menos 3 caracteres
    if (pregunta3.length < 3) {
        mostrarMensaje('Por favor, proporcione una respuesta más completa para la pregunta 3.', 'error');
        return false;
    }
    
    return true;
}

function calcularCalificacion() {
    let puntaje = 0;
    const totalPreguntas = 5;
    
    // Validar pregunta 1
    const respuesta1 = document.querySelector('input[name="pregunta1"]:checked');
    if (respuesta1 && respuesta1.value === RESPUESTAS_CORRECTAS.pregunta1) {
        puntaje++;
    }
    
    // Validar pregunta 2
    const respuesta2 = document.querySelector('input[name="pregunta2"]:checked');
    if (respuesta2 && respuesta2.value === RESPUESTAS_CORRECTAS.pregunta2) {
        puntaje++;
    }
    
    // Validar pregunta 3 (respuesta abierta - validación flexible)
    const respuesta3 = document.getElementById('pregunta3').value.toLowerCase().trim();
    if (respuesta3.includes('html') || 
        respuesta3.includes('hipertexto') || 
        respuesta3.includes('marcado') ||
        respuesta3.includes('lenguaje')) {
        puntaje++;
    }
    
    // Validar pregunta 4
    const respuesta4 = document.querySelector('input[name="pregunta4"]:checked');
    if (respuesta4 && respuesta4.value === RESPUESTAS_CORRECTAS.pregunta4) {
        puntaje++;
    }
    
    // Validar pregunta 5
    const respuesta5 = document.querySelector('input[name="pregunta5"]:checked');
    if (respuesta5 && respuesta5.value === RESPUESTAS_CORRECTAS.pregunta5) {
        puntaje++;
    }
    
    const porcentaje = (puntaje / totalPreguntas) * 100;
    
    return {
        puntaje: puntaje,
        total: totalPreguntas,
        porcentaje: porcentaje.toFixed(2),
        aprobado: puntaje >= 3 // Aprueba con 3 o más respuestas correctas
    };
}

function enviarFormularioExamenEmailJS() {
    const btnEnviar = document.getElementById('btnEnviarExamen');
    const textoBoton = document.getElementById('textoBotonExamen');
    const spinner = document.getElementById('spinnerExamen');
    
    // Deshabilitar botón y mostrar spinner
    btnEnviar.disabled = true;
    textoBoton.style.display = 'none';
    spinner.style.display = 'inline';
    
    // Calcular calificación
    const resultado = calcularCalificacion();
    
    // Obtener respuestas del formulario
    const respuesta1 = document.querySelector('input[name="pregunta1"]:checked');
    const respuesta2 = document.querySelector('input[name="pregunta2"]:checked');
    const respuesta3 = document.getElementById('pregunta3').value.trim();
    const respuesta4 = document.querySelector('input[name="pregunta4"]:checked');
    const respuesta5 = document.querySelector('input[name="pregunta5"]:checked');
    
    const templateParams = {
        // Respuestas del estudiante
        respuesta1: respuesta1 ? respuesta1.value : 'No respondida',
        respuesta2: respuesta2 ? respuesta2.value : 'No respondida',
        respuesta3: respuesta3,
        respuesta4: respuesta4 ? respuesta4.value : 'No respondida',
        respuesta5: respuesta5 ? respuesta5.value : 'No respondida',
        
        // Calificación
        puntaje: resultado.puntaje,
        total: resultado.total,
        porcentaje: resultado.porcentaje,
        estado: resultado.aprobado ? 'APROBADO' : 'REPROBADO',
        
        // Información adicional
        fecha_examen: new Date().toLocaleString('es-ES'),
        tipo_formulario: 'Examen de Informática'
    };
    
    // Enviar email usando EmailJS
    emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID_EXAMEN,
        templateParams
    )
    .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        
        // Mostrar mensaje de éxito con resultados
        const mensaje = `
            <strong>¡Examen enviado exitosamente!</strong><br><br>
            <div style="font-size: 1.2em; padding: 15px; background: ${resultado.aprobado ? '#d4edda' : '#f8d7da'}; 
                 border-radius: 8px; margin: 15px 0;">
                <strong>Calificación: ${resultado.puntaje}/${resultado.total}</strong><br>
                <strong>Porcentaje: ${resultado.porcentaje}%</strong><br>
                <strong style="color: ${resultado.aprobado ? '#155724' : '#721c24'};">
                    Estado: ${resultado.aprobado ? '✅ APROBADO' : '❌ REPROBADO'}
                </strong>
            </div>
            <em>Los resultados detallados han sido enviados por correo electrónico.</em>
        `;
        
        mostrarMensaje(mensaje, resultado.aprobado ? 'exito' : 'error');
        
        // Preguntar si desea realizar otro examen
        setTimeout(() => {
            if (confirm('¿Desea realizar otro examen?')) {
                document.getElementById('formExamen').reset();
                ocultarMensaje();
            } else {
                // Opción de volver al inicio
                if (confirm('¿Desea volver a la página principal?')) {
                    window.location.href = '../index.html';
                }
            }
        }, 5000);
        
    }, function(error) {
        console.error('FAILED...', error);
        
        // Mostrar mensaje de error
        mostrarMensaje(
            `<strong>Error al enviar el examen</strong><br>
            Por favor, intente nuevamente. Si el problema persiste, contacte al administrador.<br>
            <small>Error: ${error.text || 'Desconocido'}</small>`,
            'error'
        );
    })
    .finally(function() {
        // Rehabilitar botón y ocultar spinner
        btnEnviar.disabled = false;
        textoBoton.style.display = 'inline';
        spinner.style.display = 'none';
    });
}

function mostrarMensaje(mensaje, tipo) {
    const mensajeResultado = document.getElementById('mensaje-resultado-examen');
    mensajeResultado.innerHTML = mensaje;
    mensajeResultado.className = `mensaje-resultado ${tipo}`;
    mensajeResultado.style.display = 'block';
    
    // Scroll suave hacia el mensaje
    mensajeResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function ocultarMensaje() {
    const mensajeResultado = document.getElementById('mensaje-resultado-examen');
    mensajeResultado.style.display = 'none';
    mensajeResultado.className = 'mensaje-resultado';
}