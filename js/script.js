const cuadrado = document.getElementById('cuadrado');
let x = 150;
let y = 150;
const paso = 20;

function mover(direccion) {
    if (direccion === "izquierda") {
        x -= paso;
    }
    if (direccion === "derecha") {
        x += paso;
    }
    if (direccion === "arriba") {
        y -= paso;
    }
    if (direccion === "abajo") {
        y += paso;
    }
    cuadrado.style.top = y + "px";
    cuadrado.style.left = x + "px";
}

function izquierda() {
    mover("izquierda");
}

function derecha() {
    mover("derecha");
}

function arriba() {
    mover("arriba");
}

function abajo() {
    mover("abajo");
}