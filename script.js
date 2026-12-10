// =====================================
// PATO.exe - SISTEMA DE CONTROL V6
// =====================================


// =====================================
// CONFIGURACIÓ
// =====================================

const dataInici = new Date(2026, 11, 1, 0, 0, 0);

// Canviar a false abans de publicar
const modeProva = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) && new URLSearchParams(location.search).has("prova");

// Dates d'activació de les missions especials
const dataMissio04 = new Date(2026, 11, 4, 0, 0, 0);
const dataMissio10 = new Date(2026, 11, 10, 0, 0, 0);


// =====================================
// BASE DE DADES D'INTRUSOS
// =====================================

const intrusos = {

    // DAY_01
    "865": { dia: 1, nivell: 1 },
    "939": { dia: 1, nivell: 2 },
    "010": { dia: 1, nivell: 3 },
    "323": { dia: 1, nivell: 0 },

    // DAY_02
    "464": { dia: 2, nivell: 1 },
    "575": { dia: 2, nivell: 2 },
    "251": { dia: 2, nivell: 1 },
    "965": { dia: 2, nivell: 3 },
    "038": { dia: 2, nivell: 0 },
    "534": { dia: 2, nivell: 2 },

    // DAY_03
    "407": { dia: 3, nivell: 0 },
    "186": { dia: 3, nivell: 3 },
    "685": { dia: 3, nivell: 1 },

    // DAY_04
    "492": { dia: 4, nivell: 2 },
    "784": { dia: 4, nivell: 0 },
    "999": { dia: 4, nivell: 3 },
    "127": { dia: 4, nivell: 1 },

    // DAY_05
    "305": { dia: 5, nivell: 1 },
    "640": { dia: 5, nivell: 2 },
    "863": { dia: 5, nivell: 0 },

    // DAY_06
    "770": { dia: 6, nivell: 3 },
    "056": { dia: 6, nivell: 1 },
    "892": { dia: 6, nivell: 2 },
    "627": { dia: 6, nivell: 0 },
    "924": { dia: 6, nivell: 1 },

    // DAY_07
    "872": { dia: 7, nivell: 2 },
    "650": { dia: 7, nivell: 3 },

    // DAY_08
    "775": { dia: 8, nivell: 0 },
    "319": { dia: 8, nivell: 1 },

    // DAY_09
    "885": { dia: 9, nivell: 2 },
    "655": { dia: 9, nivell: 3 },
    "875": { dia: 9, nivell: 0 },
    "761": { dia: 9, nivell: 1 },

    // DAY_10
    "583": { dia: 10, nivell: 1 },
    "214": { dia: 10, nivell: 3 },
    "907": { dia: 10, nivell: 2 },
    "368": { dia: 10, nivell: 0 },
    "721": { dia: 10, nivell: 2 },

    // DAY_11
    "045": { dia: 11, nivell: 1 },
    "026": { dia: 11, nivell: 3 },
    "633": { dia: 11, nivell: 2 },
    "292": { dia: 11, nivell: 0 },
    "937": { dia: 11, nivell: 3 },
    "743": { dia: 11, nivell: 1 },
    "672": { dia: 11, nivell: 0 }

};


// =====================================
// NIVELLS DE CLASSIFICACIÓ
// =====================================

Object.assign(intrusos, nousIntrusos);

const nomsNivells = {
    0: "PENDENT DE CLASSIFICAR",
    1: "QUARANTENA",
    2: "AÏLLAMENT",
    3: "ANOMALIA"
};


// =====================================
// DAY_10 - RECLASSIFICACIONS
// =====================================

const reclassificacions10 = {

    "323": 2,
    "865": 3,
    "010": 1,
    "407": 1,
    "575": 3

};


// =====================================
// DAY_10 - PISTES
// =====================================

const pistes10 = [

    "Entre instruments que acompanyen cada menjar.",

    "Allà on la foscor deixa de tindre poder.",

    "On el foc és convidat a les celebracions.",

    "Entre objectes que no compartixen cap categoria aparent.",

    "On comença el ritual de cada matí."

];


// =====================================
// EMMAGATZEMATGE DE DADES
// =====================================

// IMPORTANT:
// No modificar les claus de les captures anteriors.

const clauCaptures = modeProva
    ? "capturesPATO_PROVA_V2"
    : "capturesPATO_REAL_V2";

const clauClassificacions = modeProva
    ? "classificacionsPATO_PROVA_V2"
    : "classificacionsPATO_REAL_V2";

const clauHistorial = modeProva
    ? "historialPATO_PROVA_V2"
    : "historialPATO_REAL_V2";


// Nova clau per guardar el progrés del DAY_10

const clauMissio10 = modeProva
    ? "missio10PATO_PROVA"
    : "missio10PATO_REAL";


// Recuperar les dades guardades

let captures = JSON.parse(
    localStorage.getItem(clauCaptures)
) || [];

let classificacions = JSON.parse(
    localStorage.getItem(clauClassificacions)
) || {};

let historial = JSON.parse(
    localStorage.getItem(clauHistorial)
) || [];


// Estat de la missió DAY_10

let estatMissio10 = JSON.parse(
    localStorage.getItem(clauMissio10)
) || {
    autenticada: false,
    completada: false
};


// Pantalla que està oberta

let pantallaActual = "pantalla-inici";


// =====================================
// GUARDAR DADES
// =====================================

function guardarDades() {

    localStorage.setItem(
        clauCaptures,
        JSON.stringify(captures)
    );

    localStorage.setItem(
        clauClassificacions,
        JSON.stringify(classificacions)
    );

    localStorage.setItem(
        clauHistorial,
        JSON.stringify(historial)
    );

    localStorage.setItem(
        clauMissio10,
        JSON.stringify(estatMissio10)
    );

}


// =====================================
// DISPONIBILITAT DE LES MISSIONS
// =====================================

function missio04Disponible() {

    if (modeProva) {
        return true;
    }

    return new Date() >= dataMissio04;

}


function missio10Disponible() {

    if (modeProva) {
        return true;
    }

    return new Date() >= dataMissio10;

}


// =====================================
// ACTUALITZAR MENÚ DE MISSIONS
// =====================================

function actualitzarMissions() {

    const botoArxius =
        document.getElementById("boto-arxius");

    const avisMissio =
        document.getElementById("avis-missio");

    const botoMissio10 =
        document.getElementById("boto-missio10");

    const avisMissio10 =
        document.getElementById("avis-missio10");


    // DAY_04

    if (missio04Disponible()) {

        botoArxius.hidden = false;

        avisMissio.classList.remove("oculta");

    } else {

        botoArxius.hidden = true;

        avisMissio.classList.add("oculta");

    }


    // DAY_10

    if (missio10Disponible()) {

        botoMissio10.hidden = false;

        avisMissio10.classList.remove("oculta");


        if (estatMissio10.completada) {

            avisMissio10.textContent =
                "DAY_10: RECOVERY COMPLETED";

            avisMissio10.classList.remove("avis-error");

            botoMissio10.textContent =
                "[ RECOVERY REPORT ]";

        } else if (estatMissio10.autenticada) {

            avisMissio10.textContent =
                "WARNING: RECLASSIFICATION REQUIRED";

        } else {

            avisMissio10.textContent =
                "ERROR 403: AUTHENTICATION REQUIRED";

        }

    } else {

        botoMissio10.hidden = true;

        avisMissio10.classList.add("oculta");

    }

}


// =====================================
// CANVI DE PANTALLES
// =====================================

function mostrarPantalla(nomPantalla) {

    // Impedir l'accés abans de l'activació

    if (!modeProva && new Date() < dataInici) {

        nomPantalla = "pantalla-inici";

    }


    // Protegir la missió DAY_04

    if (
        nomPantalla === "pantalla-arxius" &&
        !missio04Disponible()
    ) {

        nomPantalla = "pantalla-menu";

    }


    // Protegir la missió DAY_10

    if (
        nomPantalla === "pantalla-missio10" &&
        !missio10Disponible()
    ) {

        nomPantalla = "pantalla-menu";

    }


    // Ocultar totes les pantalles

    document.querySelectorAll("main > section")
        .forEach(function(pantalla) {

            pantalla.classList.add("oculta");

        });


    // Mostrar la pantalla seleccionada

    document.getElementById(nomPantalla)
        .classList.remove("oculta");


    pantallaActual = nomPantalla;


    actualitzarCaptures();

    actualitzarMissions();


    // Recuperar el progrés de la missió DAY_10

    if (nomPantalla === "pantalla-missio10") {

        actualitzarMissio10();

    }

}


// =====================================
// COMPTE ARRERE
// =====================================

function actualitzarCompteEnrere() {

    const ara = new Date();

    const diferencia = dataInici - ara;


    actualitzarMissions();


    if (diferencia <= 0) {

        if (pantallaActual === "pantalla-inici") {

            mostrarPantalla("pantalla-menu");

        }

        return;

    }


    const dies = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const hores = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minuts = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segons = Math.floor(
        (diferencia / 1000) % 60
    );


    document.getElementById("dies").textContent =
        String(dies).padStart(2, "0");

    document.getElementById("hores").textContent =
        String(hores).padStart(2, "0");

    document.getElementById("minuts").textContent =
        String(minuts).padStart(2, "0");

    document.getElementById("segons").textContent =
        String(segons).padStart(2, "0");

}


// =====================================
// COMPROVAR DATA D'ACTIVACIÓ
// =====================================

function intrusDisponible(codi) {

    if (modeProva) {

        return true;

    }


    const dataActivacio = new Date(

        2026,
        11,
        intrusos[codi].dia,
        0,
        0,
        0

    );


    return new Date() >= dataActivacio;

}


// =====================================
// CONSULTAR CLASSIFICACIÓ ACTUAL
// =====================================

function obtenirNivell(codi) {

    if (
        Object.prototype.hasOwnProperty.call(
            classificacions, codi
        )
    ) {

        return classificacions[codi];

    }


    return intrusos[codi].nivell;

}


// =====================================
// REGISTRE D'INTRUSOS
// =====================================

function verificarIntrus() {

    const camp =
        document.getElementById("codi-intrus");

    const codi = camp.value.trim();

    const resultat =
        document.getElementById("resultat-registre");


    // Comprovar que el sistema està actiu

    if (!modeProva && new Date() < dataInici) {

        resultat.textContent =
            "ERROR: SISTEMA ENCARA NO ACTIVAT";

        return;

    }


    // Comprovar el format de l'identificador

    if (!/^\d{3}$/.test(codi)) {

        resultat.textContent =
            "ERROR: INTRODUEIX UN IDENTIFICADOR DE 3 XIFRES";

        return;

    }


    // Comprovar si l'intrús existix

    if (
        !Object.prototype.hasOwnProperty.call(
            intrusos, codi
        )
    ) {

        resultat.textContent =
            "ERROR: IDENTIFICADOR DESCONEGUT";

        return;

    }


    // Comprovar si la data està autoritzada

    if (!intrusDisponible(codi)) {

        resultat.textContent =
            "WARNING: INTRÚS NO AUTORITZAT. " +
            "DEIXA'L EXACTAMENT ON L'HAS TROBAT.";

        return;

    }


    // Impedir captures del DAY_10
    // abans de completar la missió

    if (
        intrusos[codi].dia === 10 &&
        !estatMissio10.completada
    ) {

        resultat.textContent =
            "ERROR 403: ACCESS DENIED. " +
            "COMPLETA EL RECOVERY PROTOCOL.";

        return;

    }


    if (typeof autoritzarNovaCaptura === "function" && !autoritzarNovaCaptura(codi)) { resultat.textContent = "ACCESS DENIED: completa el protocol del dia."; return; }

    // Comprovar duplicats

    if (captures.includes(codi)) {

        resultat.textContent =
            "WARNING: INTRÚS JA REGISTRAT";

        return;

    }


    // Guardar la captura

    captures.push(codi);


    // Assignar classificació inicial

    let nivell = intrusos[codi].nivell;


    // Si la missió DAY_10 ja està completada
    // aplicar la nova classificació als intrusos
    // antics que encara no s'havien capturat.

    if (
        estatMissio10.completada &&
        Object.prototype.hasOwnProperty.call(
            reclassificacions10, codi
        )
    ) {

        nivell = reclassificacions10[codi];

    }


    if (typeof nivellTarda === "function") nivell = nivellTarda(codi, nivell);
    classificacions[codi] = nivell;


    // Registrar la captura en l'historial

    historial.push({

        codi: codi,

        accio: "CAPTURA",

        data: new Date().toISOString(),

        nivellAnterior: null,

        nivellNou: nivell

    });


    guardarDades();


    // Mostrar les instruccions de classificació

    if (nivell === 0) {

        resultat.textContent =
            "CAPTURA VALIDADA. " +
            "CLASSIFICACIÓ BLOQUEJADA. " +
            "CONSERVA L'INTRÚS PENDENT D'INSTRUCCIONS.";

    } else {

        resultat.textContent =
            "CAPTURA VALIDADA. DESTINACIÓ: " +
            nomsNivells[nivell] +
            " | NIVELL " + nivell;

    }


    actualitzarCaptures();

    camp.value = "";
    if(typeof avisCaptura7 === "function") avisCaptura7(codi);

}


// =====================================
// RECLASSIFICACIÓ D'INTRUSOS
// =====================================

function reclassificarIntrus(codi, nouNivell) {

    if (
        !Object.prototype.hasOwnProperty.call(
            intrusos, codi
        )
    ) {

        return false;

    }


    if (!captures.includes(codi)) {

        return false;

    }


    if (![0, 1, 2, 3].includes(nouNivell)) {

        return false;

    }


    const nivellAnterior = obtenirNivell(codi);


    // Evitar reclassificacions duplicades

    if (nivellAnterior === nouNivell) {

        return false;

    }


    classificacions[codi] = nouNivell;


    historial.push({

        codi: codi,

        accio: "RECLASSIFICACIÓ",
        diaMissio: typeof diaMoviment !== "undefined" && diaMoviment ? diaMoviment : 10,

        data: new Date().toISOString(),

        nivellAnterior: nivellAnterior,

        nivellNou: nouNivell

    });


    guardarDades();

    actualitzarCaptures();

    return true;

}


// =====================================
// CONTROL DE QUARANTENA
// =====================================

function actualitzarCaptures() {

    document.getElementById(
        "total-registrats"
    ).textContent =
        "CAPTURES REGISTRADES: " + captures.length;


    let nivell1 = [];

    let nivell2 = [];

    let nivell3 = [];

    let pendents = [];


    captures.forEach(function(codi) {

        if (
            !Object.prototype.hasOwnProperty.call(
                intrusos, codi
            )
        ) {

            return;

        }


        const nivell = obtenirNivell(codi);


        if (nivell === 1) {

            nivell1.push(codi);

        } else if (nivell === 2) {

            nivell2.push(codi);

        } else if (nivell === 3) {

            nivell3.push(codi);

        } else if (nivell === 0) {

            pendents.push(codi);

        }

    });


    document.getElementById("nivell-1").textContent =
        nivell1.length + " INTRUSOS | ID: " +
        (nivell1.sort((a,b)=>Number(a)-Number(b)).join(", ") || "—");


    document.getElementById("nivell-2").textContent =
        nivell2.length + " INTRUSOS | ID: " +
        (nivell2.sort((a,b)=>Number(a)-Number(b)).join(", ") || "—");


    document.getElementById("nivell-3").textContent =
        nivell3.length + " INTRUSOS | ID: " +
        (nivell3.sort((a,b)=>Number(a)-Number(b)).join(", ") || "—");


    document.getElementById("nivell-0").textContent =
        pendents.length + " PENDENTS | ID: " +
        (pendents.sort((a,b)=>Number(a)-Number(b)).join(", ") || "—");

}


// =====================================
// DAY_10 - CALCULAR RECOVERY KEY
// =====================================

function calcularClauRecovery10() {

    let anomalia = 0;

    let aillament = 0;

    let quarantena = 0;

    let pendents = 0;


    captures.forEach(function(codi) {

        // Ignorar identificadors desconeguts

        if (
            !Object.prototype.hasOwnProperty.call(
                intrusos, codi
            )
        ) {

            return;

        }


        // Utilitzar únicament els intrusos
        // recuperats fins al DAY_09

        if (intrusos[codi].dia > 9) {

            return;

        }


        const nivell = obtenirNivell(codi);

        const numero = Number(codi);


        if (nivell === 3) {

            anomalia += numero;

        } else if (nivell === 2) {

            aillament += numero;

        } else if (nivell === 1) {

            quarantena += numero;

        } else if (nivell === 0) {

            pendents += numero;

        }

    });


    // Mateixa fórmula que recovery.py

    const clau = (

        anomalia * 3 +

        aillament * 2 +

        quarantena +

        pendents * 4

    ) % 1000000;


    // La contrasenya ha de tindre sis xifres

    return String(clau).padStart(6, "0");

}


// =====================================
// DAY_10 - VALIDAR AUTENTICACIÓ
// =====================================

function autenticarMissio10() {

    if (!missio10Disponible()) {

        return;

    }


    if (estatMissio10.autenticada) {

        actualitzarMissio10();

        return;

    }


    const camp =
        document.getElementById("clau-recovery10");

    const resultat =
        document.getElementById("resultat-recovery10");

    const clauIntroduida = camp.value.trim();


    // Comprovar format

    if (!/^\d{6}$/.test(clauIntroduida)) {

        resultat.textContent =
            "ERROR: INVALID KEY FORMAT";

        return;

    }


    // Comprovar que hi ha captures registrades

    const capturesAnteriors = captures.filter(
        function(codi) {

            return intrusos[codi] &&
                intrusos[codi].dia <= 9;

        }
    );


    if (capturesAnteriors.length === 0) {

        resultat.textContent =
            "ERROR: NO CAPTURES AVAILABLE. " +
            "REGISTRA ELS INTRUSOS RECUPERATS.";

        return;

    }


    // Calcular la contrasenya correcta

    const clauCorrecta = calcularClauRecovery10();


    if (clauIntroduida !== clauCorrecta) {

        resultat.textContent =
            "ERROR: INVALID RECOVERY KEY. " +
            "COMPROVA LES DADES I CLASSIFICACIONS.";

        return;

    }


    // Autenticació correcta

    estatMissio10.autenticada = true;


    guardarDades();


    camp.value = "";


    actualitzarMissio10();

    actualitzarMissions();

}


// =====================================
// DAY_10 - MOSTRAR RECLASSIFICACIONS
// =====================================

function mostrarReclassificacions10() {

    const llista = document.getElementById(
        "llista-reclassificacions10"
    );


    llista.innerHTML = "";


    Object.keys(reclassificacions10)
        .forEach(function(codi) {

            const nouNivell =
                reclassificacions10[codi];


            const bloc =
                document.createElement("div");

            bloc.classList.add("reclassificacio");


            const titol =
                document.createElement("h3");

            titol.textContent =
                "INTRUS_ID: " + codi;


            const origen =
                document.createElement("p");

            const destinacio =
                document.createElement("p");


            if (captures.includes(codi)) {

                origen.textContent =
                    "ORIGEN: " +
                    nomsNivells[obtenirNivell(codi)];

            } else {

                origen.textContent =
                    "ORIGEN: INTRÚS NO RECUPERAT";

            }


            destinacio.textContent =
                "NOVA DESTINACIÓ: " +
                nomsNivells[nouNivell];


            destinacio.classList.add(
                "nova-destinacio"
            );


            bloc.appendChild(titol);

            bloc.appendChild(origen);

            bloc.appendChild(destinacio);


            // Si encara no està capturat,
            // informar de la classificació futura

            if (!captures.includes(codi)) {

                const avis =
                    document.createElement("p");

                avis.textContent =
                    "La nova classificació s'aplicarà " +
                    "quan es registre l'intrús.";

                bloc.appendChild(avis);

            }


            llista.appendChild(bloc);

        });

}


// =====================================
// DAY_10 - CONFIRMAR RECLASSIFICACIÓ
// =====================================

function confirmarReclassificacio10() {

    if (!missio10Disponible()) {

        return;

    }


    if (!estatMissio10.autenticada) {

        return;

    }


    // Evitar executar la missió dues vegades

    if (estatMissio10.completada) {

        actualitzarMissio10();

        return;

    }


    const confirmacio = confirm(

        "CONFIRMES QUE HAS REALITZAT " +

        "ELS TRASLLATS FÍSICS DELS INTRUSOS?"

    );


    if (!confirmacio) {

        return;

    }


    // Aplicar les noves classificacions

    Object.keys(reclassificacions10)
        .forEach(function(codi) {

            if (captures.includes(codi)) {

                reclassificarIntrus(

                    codi,

                    reclassificacions10[codi]

                );

            }

        });


    // Marcar la missió com a completada

    estatMissio10.completada = true;


    guardarDades();


    actualitzarCaptures();

    actualitzarMissio10();

    actualitzarMissions();

}


// =====================================
// DAY_10 - MOSTRAR PISTES
// =====================================

function mostrarPistes10() {

    const llista =
        document.getElementById("llista-pistes10");


    llista.innerHTML = "";


    pistes10.forEach(function(pista, index) {

        const bloc =
            document.createElement("div");

        bloc.classList.add("pista-recuperada");


        const titol =
            document.createElement("h3");

        titol.textContent =
            "LOCATION_DATA_" +
            String(index + 1).padStart(2, "0");


        const text =
            document.createElement("p");

        text.textContent = pista;


        bloc.appendChild(titol);

        bloc.appendChild(text);


        llista.appendChild(bloc);

    });

}


// =====================================
// DAY_10 - CONTROL DE LES TRES FASES
// =====================================

function actualitzarMissio10() {

    const faseAutenticacio =
        document.getElementById("fase-autenticacio10");

    const faseReclassificacio =
        document.getElementById("fase-reclassificacio10");

    const fasePistes =
        document.getElementById("fase-pistes10");


    // Ocultar totes les fases

    faseAutenticacio.classList.add("oculta");

    faseReclassificacio.classList.add("oculta");

    fasePistes.classList.add("oculta");


    if (estatMissio10.completada) {

        // FASE 3: pistes desbloquejades

        mostrarPistes10();

        fasePistes.classList.remove("oculta");

    } else if (estatMissio10.autenticada) {

        // FASE 2: reclassificació

        mostrarReclassificacions10();

        faseReclassificacio.classList.remove("oculta");

    } else {

        // FASE 1: autenticació

        faseAutenticacio.classList.remove("oculta");

    }

}


// =====================================
// REINICIAR DADES DE PROVA
// =====================================

function reiniciarProves() {

    // No permetre reiniciar les captures reals

    if (!modeProva) {

        return;

    }


    captures = [];

    classificacions = {};

    historial = [];


    estatMissio10 = {

        autenticada: false,

        completada: false

    };


    localStorage.removeItem(clauCaptures);

    localStorage.removeItem(clauClassificacions);

    localStorage.removeItem(clauHistorial);

    localStorage.removeItem(clauMissio10);


    document.getElementById(
        "resultat-registre"
    ).textContent = "";


    document.getElementById(
        "codi-intrus"
    ).value = "";


    document.getElementById(
        "clau-recovery10"
    ).value = "";


    document.getElementById(
        "resultat-recovery10"
    ).textContent =
        "STATUS: WAITING FOR RECOVERY KEY_ ▮";


    const avisMissio10 =
        document.getElementById("avis-missio10");

    avisMissio10.classList.add("avis-error");


    document.getElementById(
        "boto-missio10"
    ).textContent =
        "[ RECOVERY PROTOCOL ]";


    actualitzarCaptures();

    actualitzarMissio10();

    actualitzarMissions();


    console.log(
        "SYSTEM: DADES DE PROVA ELIMINADES"
    );

}


// =====================================
// INICI DEL PROGRAMA
// =====================================


// Formulari de registre d'intrusos

document.getElementById("formulari-registre")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        verificarIntrus();

    });


// Formulari d'autenticació DAY_10

document.getElementById("formulari-recovery10")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        autenticarMissio10();

    });


// Botó de confirmació DAY_10

document.getElementById(
    "boto-confirmar-reclassificacio10"
).addEventListener("click", function() {

    confirmarReclassificacio10();

});


// Ocultar els botons de prova en mode real

if (!modeProva) {

    const botoProva =
        document.getElementById("boto-prova");

    const botoTornar =
        document.getElementById("boto-tornar-inici");


    if (botoProva) {

        botoProva.style.display = "none";

    }


    if (botoTornar) {

        botoTornar.style.display = "none";

    }

}


// Mostrar la pantalla inicial adequada

if (modeProva || new Date() >= dataInici) {

    mostrarPantalla("pantalla-menu");

} else {

    mostrarPantalla("pantalla-inici");

}


// Comprovar les missions disponibles

actualitzarMissions();


// Iniciar el rellotge

actualitzarCompteEnrere();

setInterval(actualitzarCompteEnrere, 1000);
