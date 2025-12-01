// Funciones para cálculos matemáticos
function calcular() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operacion = document.getElementById('operacion').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(num1) || isNaN(num2)) {
        resultado.innerHTML = '<p class="error">Por favor, ingresa números válidos</p>';
        return;
    }

    let res;
    switch(operacion) {
        case 'suma':
            res = num1 + num2;
            break;
        case 'resta':
            res = num1 - num2;
            break;
        case 'multiplicacion':
            res = num1 * num2;
            break;
        case 'division':
            if (num2 === 0) {
                resultado.innerHTML = '<p class="error">No se puede dividir por cero</p>';
                return;
            }
            res = num1 / num2;
            break;
        default:
            resultado.innerHTML = '<p class="error">Operación no válida</p>';
            return;
    }

    resultado.innerHTML = `
        <div class="resultado-box">
            <h3>Resultado</h3>
            <p>${num1} ${getSymbol(operacion)} ${num2} = <strong>${res.toFixed(2)}</strong></p>
        </div>
    `;
}

function getSymbol(operacion) {
    const symbols = {
        'suma': '+',
        'resta': '-',
        'multiplicacion': '×',
        'division': '÷'
    };
    return symbols[operacion] || '';
}

function limpiar() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('resultado').innerHTML = '';
}