for (let i = 0; i < 70; i++) {
    let gota = document.createElement('div');
    gota.className = 'gota';
    gota.style.left = Math.random() * 100 + 'vw';
    gota.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
    document.body.appendChild(gota);
}

let paso = 0, pag = 0, musicaOn = false;

// --- CONFIGURACIÓN DE LAS HOJAS INTERIORES ---
const contenido = [
    { 
        texto: "un dia como hoy, pero de hace 19 años nacio una persona increible...", 
        foto: " "
    },
    { 
        texto: "karol, quien es capaz de alegrar el dia...", 
        foto: "imagen2.jpeg" 
    },
    { 
        texto: "me alegra haber compartido...", 
        foto: "imagen3.jpeg" 
    },
    { 
        texto: "nuestros picnics...", 
        foto: "imagen4.jpeg" 
    },
    { 
        texto: "las noches con llamadas...", 
        foto: "imagen5.jpeg" 
    },
    { 
        texto: "gracias por tu linda presencia, por acompañarme en momentos buenos y malos...", 
        foto: "video6.mp4"
    },
    { 
        texto: "todos los momentos que hemos pasado juntas siempre estan en mi corazon...", 
        foto: "imagen6.jpeg" 
    },
    { 
        texto: "gracias por ser tu conmigo, te amo con todo mi corazon. (Pícale al hongo de al lado)", 
        foto: "HONGO" 
    }
];

function manejarClicks() {
    if (paso === 0) {
        document.getElementById('conos-luz').style.display = 'block';
        document.getElementById('texto-dorado').style.opacity = '1';
        paso++;
    } else if (paso === 1) {
        document.body.className = "rosa-encaje";
        document.getElementById('escena-lluvia').style.display = 'none';
        document.getElementById('escena-libro').style.display = 'block';
        document.querySelectorAll('.gota').forEach(g => g.remove());
        paso++;
    }
}

function abrirLibro(e) {
    e.stopPropagation();
    document.getElementById('portada').style.display = 'none';
    document.getElementById('paginas-abiertas').style.display = 'flex';
    actualizarHoja();
}

function siguientePagina(e) {
    e.stopPropagation();
    if (pag < contenido.length - 1) {
        pag++;
        actualizarHoja();
    } else {
        document.getElementById('footer-libro').style.display = 'block';
    }
}

function actualizarHoja() {
    const txtCont = document.getElementById('contenido-libro');
    const imgCont = document.getElementById('contenedor-foto');
    
    txtCont.innerText = contenido[pag].texto;
    imgCont.innerHTML = ""; 

    let archivo = contenido[pag].foto;

    if (archivo === "HONGO") {
        imgCont.innerHTML = `<div id="honguito-final" onclick="abrirCarta(event)">🍄</div>`;
    } 
    else if (archivo.toLowerCase().endsWith(".mp4") || archivo.toLowerCase().endsWith(".mov")) {
        // Genera el video sin estilos manuales (el CSS se encarga)
        imgCont.innerHTML = `
            <video autoplay loop muted playsinline>
                <source src="${archivo}" type="video/mp4">
            </video>`;
    } 
    else if (archivo !== "") {
        // Genera la imagen sin estilos manuales
        imgCont.innerHTML = `<img src="${archivo}" alt="Recuerdo">`;
    } else {
        imgCont.innerHTML = "<span style='font-size: 50px;'>✨</span>";
    }
}

function toggleMusica(e) {
    e.stopPropagation();
    const audio = document.getElementById('musica-libro');
    if (!musicaOn) { audio.play(); musicaOn = true; document.getElementById('txt-musica').innerText = "On"; }
    else { audio.pause(); musicaOn = false; document.getElementById('txt-musica').innerText = "Off"; }
}

function abrirCarta(e) {
    e.stopPropagation();
    document.getElementById('modal-hongo').style.display = 'flex';
}

function cerrarCarta() {
    document.getElementById('modal-hongo').style.display = 'none';
    document.getElementById('btn-reiniciar').style.display = 'block';
}

function reiniciarTodo(e) {
    e.stopPropagation();
    location.reload();
}
let musicaSonando = false;

function toggleMusica(e) {
    if (e) e.stopPropagation(); // Evita que el clic cierre el libro o haga otra cosa
    
    const miMusica = document.getElementById('musica-libro');
    const textoBoton = document.getElementById('txt-musica');

    if (!musicaSonando) {
        miMusica.play();
        musicaSonando = true;
        textoBoton.innerText = "ON";
        textoBoton.style.color = "#2ecc71"; // Cambia a verde cuando suena
    } else {
        miMusica.pause();
        musicaSonando = false;
        textoBoton.innerText = "OFF";
        textoBoton.style.color = "#ff69b4"; // Regresa a rosa
    }
}