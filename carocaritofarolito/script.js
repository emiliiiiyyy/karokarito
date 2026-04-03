let paso = 0;
let escalaNo = 1;

function avanzarEscena() {
    const titulo = document.getElementById('titulo');
    const subtitulo = document.getElementById('subtitulo');
    const zonaGif = document.getElementById('zona-gif');
    const botones = document.getElementById('contenedor-botones');

    paso++;

    if (paso === 1) {
        titulo.innerText = "feliz cumpleaños, espero que te la pases mas que inkreible";
    } 
    else if (paso === 2) {
        zonaGif.style.display = "block";
    } 
    else if (paso === 3) {
        subtitulo.innerText = "te kireo muxo carito";
    } 
    else if (paso === 4) {
        // Cambio total a la pregunta
        titulo.innerText = "te gusto la pagina?";
        subtitulo.style.display = "none";
        zonaGif.style.display = "none";
        botones.style.display = "flex";
        // Quitamos el click del body para que no estorbe
        document.body.onclick = null;
    }
}

function huirBoton() {
    const btnSi = document.getElementById('btn-si');
    const btnNo = document.getElementById('btn-no');

    // Mover el botón SI a un lugar aleatorio
    const x = Math.random() * (window.innerWidth - 250);
    const y = Math.random() * (window.innerHeight - 100);
    btnSi.style.left = x + "px";
    btnSi.style.top = y + "px";

    // Hacer crecer el botón NO
    escalaNo += 0.2;
    btnNo.style.transform = `scale(${escalaNo})`;

    // Crear pequeños errores discretos
    crearError(true);
}

function detonarErrorTotal() {
    // Inundar pantalla de errores rojos
    for (let i = 0; i < 100; i++) {
        setTimeout(() => crearError(false), i * 20);
    }

    // Pantalla negra tras el caos
    setTimeout(() => {
        document.body.style.backgroundColor = "black";
        document.getElementById('contenedor-textos').style.display = "none";
        document.getElementById('contenedor-botones').style.display = "none";
        
        // Mostrar ventana de error gris clásica
        document.getElementById('ventana-sistema').style.display = "block";
    }, 2000);
}

function crearError(esChico) {
    const err = document.createElement('div');
    err.className = 'error-flotante';
    const msgs = ["FATAL ERROR", "0x000192", "CRITICAL", "REJECTED", "FAILURE"];
    err.innerText = msgs[Math.floor(Math.random() * msgs.length)];

    if (esChico) {
        err.style.fontSize = "10px";
        err.style.opacity = "0.5";
    }

    err.style.left = Math.random() * 90 + "vw";
    err.style.top = Math.random() * 90 + "vh";
    document.body.appendChild(err);
}