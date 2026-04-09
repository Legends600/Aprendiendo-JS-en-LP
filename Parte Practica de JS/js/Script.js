const nombres = [];
const input = document.getElementById('nombreInput');
const mensaje = document.getElementById('mensaje');
const lista = document.getElementById('listaRegistrados');
const valido = /^[a-zA-Z\s]{4,}$/;

function renderLista() {
    lista.innerHTML = nombres.length
        ? nombres.map((n, i) => `<li>${i + 1}. ${n}</li>`).join('')
        : '<li>No hay nombres registrados aun</li>';
}

document.getElementById('btnAgregar').addEventListener('click', () => {
    const nombre = input.value.trim();

    if (!valido.test(nombre)) {
        mensaje.textContent = 'Ingresa solo letras (sin numeros ni signos) y mas de 3 letras.';
        mensaje.style.color = 'red';
        return;
    }

    nombres.push(nombre);
    mensaje.textContent = `Nombre agregado: ${nombre}`;
    mensaje.style.color = 'green';
    input.value = '';
    renderLista();
});

renderLista();