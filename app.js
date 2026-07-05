let numeroSecreto;
let intentos;
const numeroMaximo = 10;

// Elementos del DOM
const titulo = document.querySelector('h1');
const parrafo = document.querySelector('.texto__parrafo');
const input = document.querySelector('.container__input');
const botones = document.querySelectorAll('.container__boton');
const botonIntentar = botones[0];
const botonReiniciar = document.querySelector('#reiniciar');

function asignarTexto(elemento, texto) {
    elemento.textContent = texto;
}

function generarNumeroSecreto() {
    return Math.floor(Math.random() * numeroMaximo) + 1;
}

function condicionesIniciales() {
    asignarTexto(titulo, 'Adivina el número');
    asignarTexto(parrafo, `Escribe un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    input.value = '';
    input.focus();
}

function verificarIntento() {
    const numeroUsuario = parseInt(input.value);

    if (isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > numeroMaximo) {
        asignarTexto(parrafo, `Escribe un número válido del 1 al ${numeroMaximo}`);
        input.value = '';
        input.focus();
        return;
    }

    if (numeroUsuario === numeroSecreto) {
        asignarTexto(titulo, '¡Acertaste!');
        const vecesPalabra = intentos === 1 ? 'intento' : 'intentos';
        asignarTexto(parrafo, `Lo lograste en ${intentos} ${vecesPalabra}.`);
        botonIntentar.disabled = true;
        botonReiniciar.disabled = false;
    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTexto(parrafo, 'El número secreto es menor');
        } else {
            asignarTexto(parrafo, 'El número secreto es mayor');
        }
        intentos++;
        input.value = '';
        input.focus();
    }
}

function reiniciarJuego() {
    condicionesIniciales();
    botonIntentar.disabled = false;
    botonReiniciar.disabled = true;
}

// Eventos
botonIntentar.addEventListener('click', verificarIntento);
botonReiniciar.addEventListener('click', reiniciarJuego);

// Permitir jugar presionando Enter
input.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' && !botonIntentar.disabled) {
        verificarIntento();
    }
});

// Iniciar
condicionesIniciales();
