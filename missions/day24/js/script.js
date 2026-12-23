let canvas, ctx;
const prova24 = ["localhost","127.0.0.1","[::1]"].includes(location.hostname) && new URLSearchParams(location.search).has("prova");
const clauEstat24 = prova24 ? 'missionsPATO_PROVA_V7' : 'missionsPATO_REAL_V7';
const retorn24 = '../../index.html?' + (prova24 ? 'prova&' : '') + 'day24';
const tactil24 = matchMedia('(pointer: coarse)').matches;
function llegirEstat24(){try{return JSON.parse(localStorage.getItem(clauEstat24)||'{}');}catch{return {};}}
function acces24(){
    const e=llegirEstat24()[24];
    const dataValida=prova24 ? sessionStorage.getItem('diaProvaPATO')==='24' : new Date()>=new Date(2026,11,24);
    return dataValida && e?.auditoria24 && e?.historial24;
}
function guardarVictoria24(){
    const e=llegirEstat24();
    if(!e[24])return false;
    e[24].simulacio24=true;
    try{localStorage.setItem(clauEstat24,JSON.stringify(e)); return true;}catch{return false;}
}
function controlsTactils24(){
    let interval=null, delay=null, actiu=null;
    const pararRepeticio=()=>{clearTimeout(delay);clearInterval(interval);delay=interval=null;actiu=null;};
    document.querySelectorAll('.fletxa').forEach(b=>{
        b.addEventListener('pointerdown', e=>{
            e.preventDefault(); pararRepeticio(); actiu=e.pointerId;
            b.setPointerCapture(e.pointerId);
            const mou=()=>moverPato({key:b.dataset.key,preventDefault(){}});
            mou();
            delay=setTimeout(()=>{if(actiu!==null)interval=setInterval(mou,145);},260);
        });
        for(const ev of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(ev,pararRepeticio);
        b.addEventListener('click',e=>{if(e.detail===0)moverPato({key:b.dataset.key,preventDefault(){}});});
    });
    window.addEventListener('blur',pararRepeticio);
}
const tamanoTablero=600, tamanoCasilla=30, salidaX=570, salidaY=570;
const nivells=["ANOMALIA","AÏLLAMENT","QUARANTENA"];
const fases=[{n:40,t:30,m:70,mob:0},{n:40,t:25,m:60,mob:8},{n:50,t:20,m:50,mob:12}];
let fase=0, vidas=3, fragments=0, patoX=0,patoY=0, robots=[],capsulas=[],contador,tiempo,stop,movStop,juegoTerminado=true,deadline,invulnerable=0;
const el=id=>document.getElementById(id);
function iniciarJuego(){
    document.querySelectorAll('.retorn').forEach(a=>a.href=retorn24);
    if(!acces24()){
        document.getElementById('contenedor').replaceChildren();
        const p=document.createElement('p');p.textContent='ACCESS DENIED — completa el FINAL PROTOCOL.';document.getElementById('contenedor').append(p);
        const a=document.createElement('a');a.textContent='TORNAR A PATO.exe';a.href=retorn24;a.className='retorn';document.getElementById('contenedor').append(a);return;
    }
    controlsTactils24();canvas=el("miCanvas");ctx=canvas.getContext("2d");window.addEventListener("keydown",moverPato); prepararFase();}
function mensaje(t,c="#92efad"){el("mensaje").textContent=t;el("mensaje").style.color=c;}
function hud(){el("vidas").textContent="♥ ".repeat(vidas)||"0";el("puntuacion").textContent=contador;el("tiempo").textContent="00:"+String(tiempo).padStart(2,"0");el("fragments").textContent=fragments+"/3";el("fase").textContent=`FASE 0${fase+1} — ${nivells[fase]}`;nivells.forEach((n,i)=>el("nivell"+i).textContent=n+(i<fragments?" — OK":" — PENDENT"));}
function parar(){clearInterval(stop);clearInterval(movStop);juegoTerminado=true;}
const key=(x,y)=>x+","+y;
function vecinos(x,y){return [[x+30,y],[x-30,y],[x,y+30],[x,y-30]].filter(([a,b])=>a>=0&&a<=570&&b>=0&&b<=570);}
function distancia(x,y,a,b){return Math.abs(x-a)+Math.abs(y-b);}
function detectarColision(x,y){return robots.some(r=>r.x===x&&r.y===y);}
// BFS: comprova que hi ha un recorregut dins del límit de moviments.
function ruta(x,y,a,b){let q=[[x,y,0]],seen=new Set([key(x,y)]);for(let i=0;i<q.length;i++){let [u,v,d]=q[i];if(u===a&&v===b)return d;for(let [nx,ny] of vecinos(u,v)){let k=key(nx,ny);if(!seen.has(k)&&!detectarColision(nx,ny)){seen.add(k);q.push([nx,ny,d+1]);}}}return Infinity;}
function generar(){const f=fases[fase];do{robots=[];capsulas=[];let x=(5+Math.floor(Math.random()*10))*30,y=(5+Math.floor(Math.random()*10))*30;capsulas.push({x,y,recogida:false});while(robots.length<f.n){let a=Math.floor(Math.random()*20)*30,b=Math.floor(Math.random()*20)*30;if(distancia(a,b,0,0)<90|| (a===570&&b===570)||(a===x&&b===y)||detectarColision(a,b))continue;robots.push({x:a,y:b,movil:robots.length<f.mob});}}while(ruta(0,0,capsulas[0].x,capsulas[0].y)+ruta(capsulas[0].x,capsulas[0].y,570,570)>f.m-6);}
function prepararFase(){parar();patoX=patoY=0;fragments=fase;contador=fases[fase].m;tiempo=fases[fase].t+(tactil24?15:0);invulnerable=0;generar();hud();pintarJuego();mensaje("Recupera la creu i arriba al portal de baix a la dreta. Prem INICIAR FASE.");el("iniciar").hidden=false;}
function començar(){if(!juegoTerminado||vidas===0||fragments===3)return;el("iniciar").hidden=true;juegoTerminado=false;deadline=Date.now()+tiempo*1000;mensaje("SIMULACIÓ ACTIVA — recupera la creu");stop=setInterval(()=>{tiempo=Math.max(0,Math.ceil((deadline-Date.now())/1000));hud();if(!tiempo)finalizar("ERROR: temps esgotat.");},100);if(fase>0)movStop=setInterval(moverRobots,fase===1?650:480);}
function golpe(){if(Date.now()<invulnerable)return;vidas--;invulnerable=Date.now()+650;hud();if(!vidas)finalizar("ERROR: els guardians t’han capturat.");else mensaje("IMPACTE — vida perduda", "#ff8585");}
function moverRobots(){if(juegoTerminado)return;for(let r of robots){if(!r.movil)continue;let opciones=vecinos(r.x,r.y).filter(([x,y])=>!(x===0&&y===0)&&!(x===570&&y===570)&&!detectarColision(x,y)&&!capsulas.some(c=>!c.recogida&&c.x===x&&c.y===y));if(!opciones.length)continue;if(fase===2&&Math.random()<0.65)opciones.sort((a,b)=>distancia(...a,patoX,patoY)-distancia(...b,patoX,patoY));else opciones.sort(()=>Math.random()-.5);[r.x,r.y]=opciones[0];if(r.x===patoX&&r.y===patoY){golpe();if(juegoTerminado)break;}}pintarJuego();}
function moverPato(e){let d={ArrowLeft:[-30,0],a:[-30,0],ArrowRight:[30,0],d:[30,0],ArrowUp:[0,-30],w:[0,-30],ArrowDown:[0,30],s:[0,30]}[e.key.length===1?e.key.toLowerCase():e.key];if(!d)return;e.preventDefault();if(juegoTerminado)return;let x=patoX+d[0],y=patoY+d[1];if(x<0||x>570||y<0||y>570)return;contador--;if(detectarColision(x,y)){golpe();}else{patoX=x;patoY=y;let c=capsulas[0];if(!c.recogida&&x===c.x&&y===c.y){c.recogida=true;fragments++;mensaje("FRAGMENT RECUPERAT — portal desbloquejat");}if(x===570&&y===570&&!c.recogida){mensaje("ACCESS DENIED — FRAGMENT NO RECUPERAT","#ff8585");}if(x===570&&y===570&&c.recogida){if(fase===2){hud();pintarJuego();finalizar("SIMULATION COMPLETED — SIGNAL RECOVERED",true);return;}fase++;prepararFase();return;}}hud();pintarJuego();if(contador<=0&&!juegoTerminado)finalizar("ERROR: moviments esgotats.");}
function finalizar(t,win=false){parar();el("iniciar").hidden=true;mensaje(t,win?"#92efad":"#ff8585");el("transmissio").hidden=!win;if(win){const guardat=guardarVictoria24();el("clau-senyal").textContent=guardat?"CLAU FINAL: "+clausFinal24.videojoc:"ERROR: no s’ha pogut guardar el progrés. Comprova l’emmagatzematge.";el("transmissio").scrollIntoView?.({block:"start"});}}
function reiniciar(){parar();fase=0;vidas=3;fragments=0;el("transmissio").hidden=true;prepararFase();}
function pintarJuego() {

    pintarFondo();
    pintarSalida();
    pintarRobots();
    pintarCapsulas();
    pintarPato();
}


// ==================================================
// PINTO EL FONDO DEL LABORATORIO
// ==================================================

function pintarFondo() {

    // Fondo verde oscuro
    ctx.fillStyle = "#1b3028";
    ctx.fillRect(0, 0, tamanoTablero, tamanoTablero);

    // Color de las líneas de la cuadrícula
    ctx.strokeStyle = "#385347";
    ctx.lineWidth = 1;

    // Pinto las líneas verticales
    for (let x = 0; x <= tamanoTablero; x += tamanoCasilla) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, tamanoTablero);
        ctx.stroke();
    }

    // Pinto las líneas horizontales
    for (let y = 0; y <= tamanoTablero; y += tamanoCasilla) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(tamanoTablero, y);
        ctx.stroke();
    }
}


// ==================================================
// PINTO EL PATO
// ==================================================

function pintarPato() {

    // Cuerpo amarillo
    ctx.fillStyle = "#f3c638";

    ctx.beginPath();
    ctx.ellipse(
        patoX + 12,
        patoY + 20,
        11,
        8,
        0,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Cabeza amarilla
    ctx.fillStyle = "#ffe064";

    ctx.beginPath();
    ctx.arc(patoX + 18, patoY + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    // Pico naranja
    ctx.fillStyle = "#f59a37";

    ctx.beginPath();
    ctx.moveTo(patoX + 24, patoY + 9);
    ctx.lineTo(patoX + 30, patoY + 13);
    ctx.lineTo(patoX + 24, patoY + 15);
    ctx.closePath();
    ctx.fill();

    // Ojo negro
    ctx.fillStyle = "black";

    ctx.beginPath();
    ctx.arc(patoX + 21, patoY + 7, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Ala
    ctx.fillStyle = "#dcae27";

    ctx.beginPath();
    ctx.ellipse(
        patoX + 10,
        patoY + 20,
        6,
        4,
        0,
        0,
        Math.PI * 2
    );
    ctx.fill();
}


// ==================================================
// PINTO LA PUERTA DE SALIDA
// ==================================================

function pintarSalida() {

    // Marco exterior
    ctx.fillStyle = fragments === fase + 1 ? "#92efad" : "#666666";
    ctx.fillRect(salidaX + 2, salidaY + 1, 26, 28);

    // Interior de la puerta
    ctx.fillStyle = fragments === fase + 1 ? "#2a6746" : "#343b3b";
    ctx.fillRect(salidaX + 6, salidaY + 5, 18, 24);

    // Pomo de la puerta
    ctx.fillStyle = "white";

    ctx.beginPath();
    ctx.arc(salidaX + 20, salidaY + 17, 2, 0, Math.PI * 2);
    ctx.fill();

    // Texto de salida
    ctx.fillStyle = "#101c19";
    ctx.font = "6px Arial";
    ctx.fillText("LINK", salidaX + 8, salidaY + 5);
}


// ==================================================
// CREO LOS ROBOTS
// ==================================================


// ==================================================
// CREO LOS ROBOTS ALEATORIAMENTE
// ==================================================

function pintarRobots() {

    // Recorro el array de robots
    for (let i = 0; i < robots.length; i++) {

        let x = robots[i].x;
        let y = robots[i].y;

        // Cuerpo gris
        ctx.fillStyle = robots[i].movil ? "#d69a58" : "#89979c";
        ctx.fillRect(x + 5, y + 5, 20, 20);

        // Pantalla del robot
        ctx.fillStyle = "#283d40";
        ctx.fillRect(x + 8, y + 8, 14, 9);

        // Ojo izquierdo
        ctx.fillStyle = "#ff6666";

        ctx.beginPath();
        ctx.arc(x + 12, y + 12, 2, 0, Math.PI * 2);
        ctx.fill();

        // Ojo derecho
        ctx.beginPath();
        ctx.arc(x + 18, y + 12, 2, 0, Math.PI * 2);
        ctx.fill();

        // Brazos
        ctx.fillStyle = robots[i].movil ? "#d69a58" : "#89979c";
        ctx.fillRect(x + 1, y + 10, 3, 10);
        ctx.fillRect(x + 26, y + 10, 3, 10);

        // Antena
        ctx.fillRect(x + 14, y + 1, 2, 4);

        // Piernas
        ctx.fillRect(x + 8, y + 25, 4, 4);
        ctx.fillRect(x + 18, y + 25, 4, 4);
    }
}


// ==================================================
// CREO LAS CÁPSULAS
// ==================================================


// ==================================================
// CREO LAS CÁPSULAS ALEATORIAMENTE
// ==================================================

function pintarCapsulas() {

    for (let i = 0; i < capsulas.length; i++) {

        // Solo dibujo las cápsulas que no se han recogido
        if (capsulas[i].recogida === false) {

            let x = capsulas[i].x;
            let y = capsulas[i].y;

            // Círculo morado
            ctx.fillStyle = ["#ff8585", "#e8c85b", "#92efad"][fase];

            ctx.beginPath();
            ctx.arc(x + 15, y + 15, 10, 0, Math.PI * 2);
            ctx.fill();

            // Cruz blanca
            ctx.fillStyle = "white";

            ctx.fillRect(x + 13, y + 8, 4, 14);
            ctx.fillRect(x + 8, y + 13, 14, 4);
        }
    }
}

// ==================================================
// MUEVO EL PATO
// ==================================================

