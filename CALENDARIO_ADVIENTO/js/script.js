
/* =====================================
   MÚSICA DE INTRODUCCIÓN, MENÚ Y REGALOS
===================================== */

const musicaIntro = new Audio("musica/intro.mp4");
const musicaMenu = new Audio("musica/menu.mp4");
const musicaRegalo2 = new Audio("musica/audio2.mpeg");
const musicaRegalo15 = new Audio("musica/audio15.mpeg");
const musicaRegalo20 = new Audio("musica/audio20.mp4");
const musicaRegalo23 = new Audio("musica/audio23.mp4");

musicaIntro.loop = true;
musicaMenu.loop = true;

musicaRegalo2.loop = false;
musicaRegalo15.loop = false;
musicaRegalo20.loop = false;
musicaRegalo23.loop = false;

musicaIntro.volume = 0.5;
musicaMenu.volume = 0.5;

musicaRegalo2.volume = 0.7;
musicaRegalo15.volume = 1.0;
musicaRegalo20.volume = 1.0;
musicaRegalo23.volume = 1.0;

let regalo2Activo = false;
let regalo15Activo = false;
let regalo20Activo = false;
let regalo23Activo = false;

// Modo de prueba exclusivo para la cajita 24
const modoPruebaDia24 =
    new URLSearchParams(window.location.search).get("prueba24") === "1";


/* =====================================
   MÚSICA DEL MENÚ
===================================== */

function detenerTodosLosRegalos() {
    musicaRegalo2.pause();
    musicaRegalo2.currentTime = 0;
    regalo2Activo = false;

    musicaRegalo15.pause();
    musicaRegalo15.currentTime = 0;
    regalo15Activo = false;

    musicaRegalo20.pause();
    musicaRegalo20.currentTime = 0;
    regalo20Activo = false;

    musicaRegalo23.pause();
    musicaRegalo23.currentTime = 0;
    regalo23Activo = false;
}

function reproducirMusicaIntro() {
    musicaMenu.pause();
    musicaMenu.currentTime = 0;

    musicaIntro.play().catch(error => {
        console.log("El navegador bloqueó la reproducción automática:", error);
    });
}

function reproducirMusicaMenu() {
    musicaIntro.pause();
    musicaIntro.currentTime = 0;

    detenerTodosLosRegalos();

    musicaMenu.play().catch(error => {
        console.log("No se pudo reproducir la música del menú:", error);
    });
}


/* =====================================
   MÚSICA DE LA CAJITA 2
===================================== */

function reproducirMusicaRegalo2() {
    musicaIntro.pause();
    musicaMenu.pause();

    detenerTodosLosRegalos();

    musicaRegalo2.currentTime = 0;
    regalo2Activo = true;

    musicaRegalo2.play().catch(error => {
        console.log("No se pudo reproducir la canción de la cajita 2:", error);
    });
}

function detenerMusicaRegalo2() {
    musicaRegalo2.pause();
    musicaRegalo2.currentTime = 0;
    regalo2Activo = false;

    musicaMenu.play().catch(error => {
        console.log("No se pudo regresar a la música del menú:", error);
    });
}


/* =====================================
   MÚSICA DE LA CAJITA 15
===================================== */

function reproducirMusicaRegalo15() {
    musicaIntro.pause();
    musicaMenu.pause();

    detenerTodosLosRegalos();

    musicaRegalo15.currentTime = 0;
    regalo15Activo = true;

    musicaRegalo15.play().catch(error => {
        console.log("No se pudo reproducir el audio de la cajita 15:", error);
    });
}

function detenerMusicaRegalo15() {
    musicaRegalo15.pause();
    musicaRegalo15.currentTime = 0;
    regalo15Activo = false;

    musicaMenu.play().catch(error => {
        console.log("No se pudo regresar a la música del menú:", error);
    });
}


/* =====================================
   MÚSICA DE LA CAJITA 20
===================================== */

function reproducirMusicaRegalo20() {
    musicaIntro.pause();
    musicaMenu.pause();

    detenerTodosLosRegalos();

    musicaRegalo20.currentTime = 0;
    regalo20Activo = true;

    musicaRegalo20.play().catch(error => {
        console.log("No se pudo reproducir la canción de la cajita 20:", error);
    });
}

function detenerMusicaRegalo20() {
    musicaRegalo20.pause();
    musicaRegalo20.currentTime = 0;
    regalo20Activo = false;

    musicaMenu.play().catch(error => {
        console.log("No se pudo regresar a la música del menú:", error);
    });
}


/* =====================================
   MÚSICA DE LA CAJITA 23
===================================== */

function reproducirMusicaRegalo23() {
    musicaIntro.pause();
    musicaMenu.pause();

    detenerTodosLosRegalos();

    musicaRegalo23.currentTime = 0;
    regalo23Activo = true;

    musicaRegalo23.play().catch(error => {
        console.log("No se pudo reproducir la canción de la cajita 23:", error);
    });
}

function detenerMusicaRegalo23() {
    musicaRegalo23.pause();
    musicaRegalo23.currentTime = 0;
    regalo23Activo = false;

    musicaMenu.play().catch(error => {
        console.log("No se pudo regresar a la música del menú:", error);
    });
}


// Intentar reproducir automáticamente al abrir
window.addEventListener("load", () => {
    reproducirMusicaIntro();
});


/* =====================================
   NIEVE
===================================== */

function crearNieve() {
    const nieve = document.getElementById("nieve");
    const copo = document.createElement("span");

    copo.classList.add("copo");
    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "vw";
    copo.style.fontSize = (Math.random() * 12 + 8) + "px";
    copo.style.animationDuration = (Math.random() * 5 + 5) + "s";

    nieve.appendChild(copo);

    setTimeout(() => copo.remove(), 10000);
}

setInterval(crearNieve, 300);


/* =====================================
   TEXTO ANIMADO
===================================== */

const titulo = document.getElementById("titulo");
const mensajeInicio = "Una pequeña sorpresa te espera...";

titulo.textContent = "";

let letra = 0;

function escribirTexto() {
    if (letra < mensajeInicio.length) {
        titulo.textContent += mensajeInicio.charAt(letra);
        letra++;
        setTimeout(escribirTexto, 75);
    }
}

escribirTexto();


/* =====================================
   FECHA REAL DE PERÚ
===================================== */

function obtenerDiaDePeru() {
    const partes = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Lima",
        day: "numeric",
        month: "numeric"
    }).formatToParts(new Date());

    const dia = Number(partes.find(p => p.type === "day").value);
    const mes = Number(partes.find(p => p.type === "month").value);

    if (mes < 12) return 0;
    if (mes > 12) return 24;

    return Math.min(dia, 24);
}


/* =====================================
   MENSAJES DE LOS REGALOS
===================================== */

const regalos = {
    1: {
        titulo: "Tú y yo 💜",
        mensaje: "Amo tus llamadas, verte sonreír y quedarme hablando contigo sin importar cuánto tiempo pase. Porque hasta los momentos más sencillos se vuelven especiales cuando los comparto contigo. 💜"
    },

    2: {
        mensaje: "Estas palabras que menciona Gonzalo Genek nos representan como somos. 💜"
    },

    3: {
        mensaje: "Gracias por formar parte de mis días y hacerlos más bonitos. 💜"
    },

    4: {
        mensaje: "Eres una personita muy especial para mí. 🌷"
    },

    5: {
        mensaje: "Quiero seguir creando muchos recuerdos bonitos contigo. ♡"
    },

    6: {
        mensaje: "Nunca, pero nunca olvides lo mucho que significas para mí. 💜"
    },

    7: {
        mensaje: "Todavía quiero seguir descubriendo muchísimas cosas sobre ti, conocer cada pequeño detalle y aprender algo nuevo de ti cada día. 🌷💜"
    },

    8: {
        titulo: "Contigo todo es diferente 💜",
        mensaje: "Tal vez los días no sean perfectos, pero contigo se me olvida todo lo malo y hasta los días más difíciles se sienten un poquito más bonitos. 🌷"
    },

    9: {
        mensaje: "Quiero seguir viviendo momentos contigo, compartiendo risas, llamadas, aventuras y muchas historias. Ojalá podamos seguir eligiéndonos y acompañándonos por muchísimo tiempo. 💜"
    },

    10: {
        titulo: "Aunque no lo demuestre <3",
        mensaje: "Yo te quiero mucho aunque no lo demuestre. <3"
    },

    11: {
        titulo: "Así como eres",
        mensaje: "Me encanta tu forma de ser, tus ocurrencias, tus pequeñas locuras y hasta esos detalles que quizás tú no notas. No necesitas cambiar nada para hacerme feliz, porque me encantas tal y como eres. 💜🌷"
    },

    12: {
        titulo: "Mi hermosa distraída 🌷",
        mensaje: "En cada llamada te tomo fotos cuando estás distraída, y no sabes lo hermosa que te ves en cada una de ellas. Son pequeños momentos que me encanta guardar porque hasta sin darte cuenta logras sacarme una sonrisa. 💜"
    },

    13: {
        titulo: "Mi morena ❤️",
        mensaje: "Eres una chica bien bonita, especialmente cuando posas para que yo te tome una foto. Me encanta verte sonreír y guardar esos pequeños momentos en los que te ves tan hermosa. 📸💜"
    },

    14: {
        titulo: "Tus días y los míos 🌷",
        mensaje: "\n\nMe encanta cuando me cuentas cómo te va en la universidad, cómo estuvo tu día, lo que hiciste y todo lo que te pasó. Me gusta escucharte y ser parte de esos pequeños momentos de tu vida, incluso cuando estamos lejos. 💜"
    },

    16: {
        titulo: "Una fotito tuya 📸",
        mensaje: "Cada foto tuya tiene algo especial, pero esta me encanta. Me gusta poder guardar esos pequeños momentos en los que puedo admirar lo bonita que eres. Ojalá nunca te canses de regalarme esas sonrisas y fotitos que tanto me encantan. 💜"
    },

    17: {
        titulo: "El equipo favorito ⚽",
        mensaje: "Este es el escudo de tu equipo favorito, aunque su padre siempre será el Real Madrid, nada más. 🤍😂"
    },

    18: {
        titulo: "Otra llamada juntos 📞",
        mensaje: "Un recuerdo más de esas llamadas que, aunque parezcan sencillas, terminan convirtiéndose en momentos especiales para mí. Ojalá nos queden muchísimas más por compartir. ❤️"
    },

    19: {
        titulo: "Una gran maestra 🍎",
        mensaje: "Yo confío en que serás una gran maestra y harás muy felices a los niños. ❤️"
    },

    20: {
        titulo: "Una canción para ti 🎶",
        mensaje: "Una canción de Morat, espero te guste. 💜"
    },

    21: {
        titulo: "Ahora me toca a mí 🤣",
        mensaje: "Una foto para que veas lo feo que soy JAJAJA. ❤️"
    },

    23: {
        titulo: "Para ti ❤️🎶",
        mensaje: "Te dedico esta canción. ❤️"
    }
};


/* =====================================
   ELEMENTOS DE LAS VENTANAS
===================================== */

const modalRegalo = document.getElementById("modalRegalo");
const fotoRegalo = document.getElementById("fotoRegalo");
const fotoError = document.getElementById("fotoError");
const tituloRegalo = document.getElementById("tituloRegalo");
const mensajeRegalo = document.getElementById("mensajeRegalo");
const cerrarRegalo = document.getElementById("cerrarRegalo");
const continuarRegalo = document.getElementById("continuarRegalo");

// Elementos de la sorpresa del día 24
const sorpresa24 = document.getElementById("sorpresa24");
const entrada24 = document.getElementById("entrada24");
const contenido24 = document.getElementById("contenido24");
const continuar24 = document.getElementById("continuar24");
const cerrar24 = document.getElementById("cerrar24");
const audio24 = document.getElementById("audio24");
const musicaFondo24 = document.getElementById("musicaFondo24");

// Volúmenes de la música y la voz
const volumenNormal24 = 0.35;
const volumenBajito24 = 0.08;

if (musicaFondo24) {
    musicaFondo24.volume = volumenNormal24;
    musicaFondo24.loop = true;
}

if (audio24) {
    audio24.volume = 1.0;

    audio24.addEventListener("play", () => {
        if (musicaFondo24) {
            musicaFondo24.volume = volumenBajito24;
        }
    });

    audio24.addEventListener("pause", () => {
        if (musicaFondo24) {
            musicaFondo24.volume = volumenNormal24;
        }
    });

    audio24.addEventListener("ended", () => {
        if (musicaFondo24) {
            musicaFondo24.volume = volumenNormal24;
        }
    });
}


/* =====================================
   BUSCAR FOTOGRAFÍA AUTOMÁTICAMENTE
===================================== */

function cargarFotografia(dia) {
    const extensiones = ["jpg", "jpeg", "png"];
    let intento = 0;

    fotoRegalo.onerror = null;
    fotoRegalo.onload = null;

    fotoRegalo.style.display = "block";
    fotoError.classList.add("oculto");

    function probarExtension() {
        if (intento >= extensiones.length) {
            fotoRegalo.style.display = "none";
            fotoError.classList.remove("oculto");
            return;
        }

        const extension = extensiones[intento];
        intento++;

        fotoRegalo.src = `fotos/img${dia}.${extension}`;
    }

    fotoRegalo.onerror = probarExtension;

    fotoRegalo.onload = () => {
        fotoRegalo.style.display = "block";
        fotoError.classList.add("oculto");
    };

    probarExtension();
}


/* =====================================
   ABRIR SORPRESA ESPECIAL DEL DÍA 24
===================================== */

function abrirSorpresa24() {
    musicaIntro.pause();

    detenerTodosLosRegalos();

    musicaMenu.pause();

    if (musicaFondo24) {
        musicaFondo24.currentTime = 0;
        musicaFondo24.volume = volumenNormal24;

        musicaFondo24.play().catch(error => {
            console.log("No se pudo reproducir la música del día 24:", error);
        });
    }

    sorpresa24.classList.remove("oculto");

    entrada24.classList.remove("oculto");
    contenido24.classList.add("oculto");

    if (audio24) {
        audio24.pause();
        audio24.currentTime = 0;
    }
}


// Botón CONTINUAR: revelar flores y dedicatoria
continuar24.addEventListener("click", () => {
    entrada24.classList.add("oculto");

    contenido24.classList.remove("oculto");
    contenido24.classList.remove("revelar-24");

    void contenido24.offsetWidth;
    contenido24.classList.add("revelar-24");
});


/* =====================================
   CERRAR SORPRESA DEL DÍA 24
===================================== */

function cerrarSorpresa24() {
    if (audio24) {
        audio24.pause();
        audio24.currentTime = 0;
    }

    if (musicaFondo24) {
        musicaFondo24.pause();
        musicaFondo24.currentTime = 0;
    }

    sorpresa24.classList.add("oculto");
    contenido24.classList.add("oculto");
    entrada24.classList.remove("oculto");

    musicaMenu.play().catch(error => {
        console.log("No se pudo reanudar la música del menú:", error);
    });
}

cerrar24.addEventListener("click", cerrarSorpresa24);


/* =====================================
   ABRIR REGALO
===================================== */

function abrirRegalo(dia) {

    if (dia === 24) {
        abrirSorpresa24();

        document.getElementById("mensajeMenu").textContent =
            "¡Llegaste a la sorpresa final! 🌷💜";

        return;
    }

    const datos = regalos[dia];

    tituloRegalo.textContent = datos && datos.titulo
        ? datos.titulo
        : `¡Feliz Día ${dia}! 💜`;

    mensajeRegalo.textContent = datos
        ? datos.mensaje
        : "Una sorpresa más preparada especialmente para ti. 💜";

    cargarFotografia(dia);

    modalRegalo.classList.remove("oculto");

    document.getElementById("mensajeMenu").textContent =
        `¡Descubriste la sorpresa del día ${dia}! 💜`;

    if (dia === 2) {
        reproducirMusicaRegalo2();

    } else if (dia === 15) {
        reproducirMusicaRegalo15();

    } else if (dia === 20) {
        reproducirMusicaRegalo20();

    } else if (dia === 23) {
        reproducirMusicaRegalo23();

    } else {
        detenerTodosLosRegalos();

        musicaMenu.play().catch(error => {
            console.log("No se pudo reproducir la música del menú:", error);
        });
    }
}


/* =====================================
   CERRAR VENTANA DE REGALO
===================================== */

function cerrarVentanaRegalo() {
    modalRegalo.classList.add("oculto");

    if (regalo2Activo) {
        detenerMusicaRegalo2();

    } else if (regalo15Activo) {
        detenerMusicaRegalo15();

    } else if (regalo20Activo) {
        detenerMusicaRegalo20();

    } else if (regalo23Activo) {
        detenerMusicaRegalo23();
    }
}

cerrarRegalo.addEventListener("click", cerrarVentanaRegalo);
continuarRegalo.addEventListener("click", cerrarVentanaRegalo);

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        if (!sorpresa24.classList.contains("oculto")) {
            cerrarSorpresa24();
        } else {
            cerrarVentanaRegalo();
        }
    }
});


/* =====================================
   CREAR LAS 24 CAJITAS
===================================== */

function crearCalendario() {
    const calendario = document.getElementById("calendario");
    const diaActual = obtenerDiaDePeru();

    calendario.innerHTML = "";

    for (let dia = 1; dia <= 24; dia++) {
        const cajita = document.createElement("button");

        cajita.classList.add("cajita");

        const disponible = dia <= diaActual;

        if (disponible) {
            cajita.classList.add("disponible");
            cajita.innerHTML = `🎁<small>DÍA ${dia}</small>`;

            cajita.addEventListener("click", () => {
                abrirRegalo(dia);
            });
        } else {
            cajita.classList.add("bloqueada");
            cajita.disabled = true;
            cajita.innerHTML = `🔒<small>DÍA ${dia}</small>`;
        }

        calendario.appendChild(cajita);
    }
}


/* =====================================
   ABRIR LA PUERTA Y ENTRAR AL MENÚ
===================================== */

const puerta = document.getElementById("puerta");

puerta.addEventListener("click", () => {
    puerta.classList.add("abierta");

    document.getElementById("indicacion").textContent =
        "La magia está por comenzar... 💜";

    setTimeout(() => {
        document.getElementById("inicio").classList.add("oculto");
        document.getElementById("menu").classList.remove("oculto");

        crearCalendario();

        reproducirMusicaMenu();
    }, 1000);
});
