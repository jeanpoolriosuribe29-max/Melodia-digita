// ===== 1. EFECTO DE APARICIÓN SUAVE EN SECCIONES =====
window.addEventListener('scroll', () => {
    const secciones = document.querySelectorAll('section');
    secciones.forEach(section => {
        const posicion = section.getBoundingClientRect().top;
        const altoVentana = window.innerHeight;

        if (posicion < altoVentana - 100) {
            section.classList.add('visible');
        }
    });
});

// ===== 2. CAMBIO AUTOMÁTICO DE COLOR DE FONDO =====
const coloresPastel = [
    '#fdf6f0', // rosa claro
    '#f0f7f4', // verde menta muy suave
    '#f7f0fa', // lila pastel
    '#fff9e6', // crema suave
    '#e8f6ff'  // azul cielo pálido
];

let indiceColor = 0;

function cambiarColorFondo() {
    document.body.style.backgroundColor = coloresPastel[indiceColor];
    indiceColor = (indiceColor + 1) % coloresPastel.length;
}

setInterval(cambiarColorFondo, 8000); // cambia cada 8 segundos

// ===== 3. BOTÓN "SUBIR" =====
const botonSubir = document.createElement('button');
botonSubir.textContent = '⬆ Subir';
botonSubir.id = 'btnSubir';
document.body.appendChild(botonSubir);

botonSubir.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        botonSubir.style.display = 'block';
    } else {
        botonSubir.style.display = 'none';
    }
});
