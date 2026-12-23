// PATO.exe — DAY_24. Les captures i l'historial mantenen les claus originals.
const dataFinal24 = new Date(2026, 11, 24);
const objectius24 = [
    {id:'149', ruta:[3,2,1,3]},
    {id:'913', ruta:[2,1,3,2]},
    {id:'258', ruta:[3,2,1]},
    {id:'542', ruta:[1,3,2]}
];

function estatText24(t) {
    element('p', 'STATUS: ' + t + '_ ▮').className = 'final24-status';
}
function alerta24(t) {
    element('p', t).className = 'final24-alerta';
}
function entrada24(text, resposta, fn, numerica=false) {
    const camp = pregunta(text, resposta, fn);
    camp.className = 'final24-camp';
    camp.setAttribute('aria-label', text);
    if (numerica) camp.inputMode = 'numeric';
    camp.autocapitalize = 'characters';
    camp.spellcheck = false;
    return camp;
}
function ruta24(id) {
    return historial.filter(h => h.codi === id &&
        ['CAPTURA','RECLASSIFICACIÓ'].includes(h.accio)).map(h => h.nivellNou);
}
function rutaPrevista24(id) {
    const ruta = [intrusos[id].nivell];
    for (const d of [12,15,18,20,22]) {
        if (Object.hasOwn(moviments[d],id) && moviments[d][id] !== ruta[ruta.length-1]) {
            ruta.push(moviments[d][id]);
        }
    }
    return ruta;
}
function nivellsRuta24(ruta, parent) {
    if (!ruta.length) { element('p','SENSE REGISTRE',parent); return; }
    const p = element('p','',parent); p.className='final24-ruta';
    ruta.forEach((n,i) => {
        if(i) element('span','→',p);
        element('span',nomsNivells[n] || 'DESCONEGUT',p).className='final24-nivell nivell-final-'+n;
    });
}
function mostrarHistorial24(e,refresh) {
    const ids = Object.keys(intrusos).filter(id=>intrusos[id].dia===12).sort();
    const igual = (a,b) => JSON.stringify(a)===JSON.stringify(b);
    const complet = objectius24.every(o => {
        const coincidents = ids.filter(id=>igual(ruta24(id),o.ruta));
        return coincidents.length===1 && coincidents[0]===o.id;
    });
    element('h3','RECONSTRUCCIÓ DEL SENYAL');
    alerta24('WARNING: IDENTIFICADORS DEL SENYAL CORROMPUTS');
    element('p','ORIGIN: DAY_12 | ENTITY TYPE: MUTANT');
    element('p','Identifica els quatre transmissors a partir de les seues seqüències de classificació. La primera posició és el nivell inicial; la resta són els trasllats, en orde cronològic.');
    const det = element('details','');
    element('summary','CONSULTAR HISTORIAL — DAY_12',det);
    for(const id of ids) {
        const b=element('div','',det); b.className='bloc7';
        element('h3','INTRÚS '+id,b);
        nivellsRuta24(ruta24(id),b);
        for(const h of historial.filter(h=>h.codi===id && ['CAPTURA','RECLASSIFICACIÓ'].includes(h.accio))) {
            const t=h.accio==='CAPTURA'?'CAPTURA: '+nomsNivells[h.nivellNou]:
                nomsNivells[h.nivellAnterior]+' → '+nomsNivells[h.nivellNou];
            element('p','DAY_'+String(h.diaMissio || '??').padStart(2,'0')+' | '+t,b);
        }
    }
    if(!complet) {
        alerta24('WARNING: HISTORIAL INCOMPLET O ALTERAT');
        element('p','La central ha recuperat una còpia de contingència. Utilitza les seqüències previstes per a esta anàlisi. No s’han creat captures ni trasllats ficticis.');
        const copia=element('details',''); copia.open=true;
        element('summary','CÒPIA DE CONTINGÈNCIA — SEQÜÈNCIES PREVISTES',copia);
        for(const id of ids) {
            const b=element('div','',copia); b.className='bloc7';
            element('h3','INTRÚS '+id,b); nivellsRuta24(rutaPrevista24(id),b);
        }
    }
    for(const [i,o] of objectius24.entries()) {
        const b=element('div',''); b.className='bloc7';
        element('h3','TRANSMISSOR '+['A','B','C','D'][i],b);
        nivellsRuta24(o.ruta,b);
    }
    element('p','Calcula la clau de recuperació amb els quatre identificadors:');
    element('h3','(A × B) + (C × D)');
    entrada24('CLAU DE RECONSTRUCCIÓ',clausFinal24.historial,()=>{
        e.historial24=true; refresh();
    },true);
}
function protocolFinal24(e, refresh) {
    if (diaV7() !== 24 || (!modeProva && new Date() < dataFinal24)) return;
    const registrats = Object.keys(intrusos).filter(id=>captures.includes(id));
    const faltants = Object.keys(intrusos).filter(id=>!captures.includes(id)).sort();
    // DAY_21 no intervé en cap prova del protocol final.
    const pendents = registrats.filter(id=>intrusos[id].dia!==21 && obtenirNivell(id)===0).sort();
    if(e.finalComplet24) {
        element('h3','MISSION COMPLETED');
        element('p','PATO_000 — RECOVERED');
        element('p','THREAT LEVEL: ZERO');
        element('p',e.subministrament24==='pendent'?'SUPPLY STATUS: PENDING DELIVERY':'SUPPLY STATUS: RECOVERED');
        element('p','Agent Ormazabal, has completat totes les operacions. La central reconeix el treball dels agents Ormazabal i Segarra.');
        element('p','NEXT OPERATION: COMING SOON');
        element('p','La pròxima missió serà completar, junt amb l’agent Segarra, els recursos necessaris per al que vindrà.');
        estatText24('TO BE CONTINUED');
        return;
    }
    if (!e.auditoria24) {
        element('h3','AUDITORIA FINAL');
        element('p','CAPTURES REGISTRADES: '+registrats.length+'/'+Object.keys(intrusos).length);
        for(const n of [3,2,1,0]) {
            const ids=registrats.filter(id=>obtenirNivell(id)===n).sort();
            const b=element('div',''); b.className='bloc7';
            element('h3',nomsNivells[n]+' — '+ids.length,b);
            element('p',ids.join(', ')||'—',b);
        }
        if(faltants.length) {
            element('p','CAPTURES NO LOCALITZADES: '+faltants.join(', '));
            element('p','Pots continuar l’auditoria amb les dades disponibles. No es registraran captures fictícies.');
        }
        if(pendents.length) {
            element('p','Trasllada físicament a QUARANTENA els intrusos pendents disponibles: '+pendents.join(', '));
            boto7('CONFIRMAR TRASLLATS FÍSICS',()=>{
                if(!confirm('Has traslladat els intrusos indicats que tens disponibles?'))return;
                diaMoviment=24;
                try{pendents.forEach(id=>reclassificarIntrus(id,1));}finally{diaMoviment=null;}
                refresh();
            });
            return;
        }
        element('p','Comprova que els intrusos físics coincidixen amb el registre.');
        boto7(faltants.length?'CONTINUAR AMB CAPTURES PENDENTS':'CONFIRMAR AUDITORIA',()=>{
            if(!confirm('Confirmes la revisió de les figures físiques disponibles?'))return;
            e.auditoria24=true;refresh();
        });
        return;
    }
    if(!e.historial24) { mostrarHistorial24(e,refresh); return; }
    if(!e.clauFinal24) {
        element('h3','FINAL SIMULATION_024');
        element('p','Recupera els tres fragments del senyal: ANOMALIA, AÏLLAMENT i QUARANTENA. Les creus blanques dins d’un cercle identifiquen els fragments. El portal només s’obri quan recuperes el fragment de la fase.');
        element('p','Continua amb este mateix mòbil o dispositiu perquè es conserve el progrés.');
        const a=element('a',e.simulacio24?'TORNAR A LA SIMULACIÓ':'INICIAR SIMULACIÓ');
        a.href='missions/day24/index.html'+(modeProva?'?prova':'');
        if(!e.simulacio24){estatText24('AWAITING SIMULATION');return;}
        element('p','SIMULATION COMPLETED — SIGNAL RECOVERED');
        entrada24('Introduïx la clau recuperada',clausFinal24.videojoc,()=>{e.clauFinal24=true;refresh();});
        return;
    }
    if(!e.accesCamp24) {
        element('h3','TRANSMISSIÓ RECUPERADA');
        element('p','SIGNAL RECOVERY: 100% | CONTAINMENT STATUS: STABLE');
        alerta24('WARNING: UNEXPECTED TRANSMISSION');
        element('p','Agent Ormazabal, l’anàlisi dels fragments recuperats ha revelat una anomalia que la central no havia previst. El senyal no procedix de les entitats sota custòdia.');
        element('p','S’ha detectat activitat en una ubicació externa al perímetre de seguretat.');
        element('h3','ORIGEN DEL SENYAL: BASE SEGARRA');
        element('p','Es requerix intervenció presencial. Mantín el terminal operatiu i examina el punt d’accés abans de travessar el perímetre.');
        element('p','La missió encara no ha acabat, agent.');
        estatText24('FIELD OPERATION PENDING');
        entrada24('FIELD_ACCESS_024 — CODI D’ACCÉS',clausFinal24.acces,()=>{e.accesCamp24=true;refresh();},true);
        return;
    }
    if(!e.senyalCamp24) {
        element('h3','FIELD OPERATION — SIGNAL DETECTION');
        alerta24('WARNING: MULTIPLE ENTITIES DETECTED');
        element('p','Accés autoritzat. Localitza els cinc transmissors numerats entre les entitats del passadís. Els altres no formen part del registre de captures.');
        const b=element('div','');b.className='bloc7';
        element('h3','SEQÜÈNCIA DE TRANSMISSIÓ',b);
        for(const t of ['El transmissor blau precedix immediatament el roig.','El verd ocupa dues posicions després del roig.','El rosa precedix immediatament el verd.','El groc apareix abans del blau.'])element('p',t,b);
        element('p','Ordena els cinc transmissors i unix els blocs numèrics sense sumar-los. Conserva tots els zeros.');
        entrada24('CODI DEL SENYAL',clausFinal24.transmissors,()=>{e.senyalCamp24=true;refresh();},true);
        estatText24('AWAITING SIGNAL');
        return;
    }
    if(!e.mutantsCamp24) {
        element('h3','TRANSMITTER AUTHENTICATION');
        element('p','La central ha detectat set transmissors amb camuflatge nadalenc. Només tres contenen la freqüència correcta.');
        const b=element('div','');b.className='bloc7';
        element('h3','SIGNATURE MATCH',b);
        element('p','● → ▲ → ■',b).className='final24-simbols';
        element('p','Localitza els tres símbols i unix les lletres associades en este orde. Descarta la resta de transmissors.',b);
        entrada24('CLAU D’AUTENTICACIÓ',clausFinal24.autenticacio,()=>{e.mutantsCamp24=true;refresh();});
        return;
    }
    if(!e.reactivada24) {
        element('h3','FIELD OPERATION — TRANSMISSION AUTHENTICATED');
        const b=element('div','');b.className='bloc7';
        element('p','DATA MATCH FOUND',b);
        element('p','REFERENCE: FIB',b);
        element('p','SIGNAL: FESTI-027',b);
        element('p','REGISTER_01: 2205',b);
        element('p','REGISTER_02: 150727',b);
        element('p','INTERPRETATION: UNCONFIRMED',b);
        element('p','TRANSMITTERS AUTHENTICATED: 3/3');
        element('p','La central està processant les dades recuperades. S’autoritza l’eixida temporal del perímetre de seguretat.');
        element('p','Mantín el terminal operatiu i estigues atent a possibles notificacions. No descartes cap canal de comunicació.');
        estatText24('OPERATION SUSPENDED');
        boto7('REACTIVAR OPERACIÓ',()=>{
            if(!confirm('Has recuperat el document REACTIVATION_024?'))return;
            e.reactivada24=true;refresh();
        });
        return;
    }
    if(!e.dual24) {
        element('h3','DUAL AUTHORIZATION REQUIRED');
        element('p','AGENT_025 — UNDERCOVER OPERATION CONFIRMED');
        element('p','Agent Ormazabal, la primera clau es troba dins del teu perímetre immediat. La superfície que sosté el teu subministrament nocturn presenta dues cares. Examina la que no està exposada a la llum.');
        element('p','Recupera AUTH_KEY_A. L’agent Segarra custodia AUTH_KEY_B.');
        element('p','Alterna els caràcters de les dues claus, començant per AUTH_KEY_A.');
        entrada24('AUTORITZACIÓ CONJUNTA',clausFinal24.autoritzacio,()=>{e.dual24=true;refresh();});
        estatText24('AWAITING DUAL AUTHORIZATION');
        return;
    }
    if(!e.entitat24) {
        element('h3','FINAL EXTRACTION');
        element('p','DUAL AUTHORIZATION: ACCEPTED | ENTITY_000: LOCATED');
        alerta24('EXTRACTION METHOD: UNKNOWN');
        element('p','Agent Ormazabal, l’entitat original està refugiada junt amb un organisme de naturalesa vegetal, alimentat durant les últimes setmanes i protegit sota una manta.');
        element('p','Els protocols informàtics convencionals no permeten accedir al seu interior. La central ha identificat un procediment tradicional d’extracció que requerix:');
        const b=element('div','');b.className='bloc7';
        ['Un instrument de percussió.','Una seqüència acústica tradicional nadalenca.','La col·laboració de l’agent Segarra.'].forEach(t=>element('p',t,b));
        alerta24('WARNING: SINGING REQUIRED');
        element('p','No s’autoritza alçar la manta fins que s’haja completat el ritual. Bona sort, agent. La tecnologia té els seus límits.');
        estatText24('AWAITING ORGANIC RESPONSE');
        entrada24('PATO_000 — IDENTIFICADOR RECUPERAT',clausFinal24.entitat,()=>{e.entitat24=true;refresh();},true);
        return;
    }
    element('h3','PRIMARY ENTITY RECOVERED');
    element('p','THREAT LEVEL: ZERO');
    alerta24('WARNING: HIDDEN STORAGE DETECTED');
    element('p','Agent Ormazabal, la recuperació de l’entitat original ha permés localitzar un subministrament classificat. La central autoritza una última operació d’extracció.');
    element('p','SUPPLY LOCATION: CLASSIFIED');
    element('p','Les coordenades del subministrament han sigut transferides a l’agent Segarra. Sol·licita la transmissió de les dades de localització.');
    estatText24('EXTRACTION PENDING');
    boto7('CONFIRMAR RECEPCIÓ DEL SUBMINISTRAMENT',()=>{
        if(!confirm('Has recuperat el subministrament?'))return;
        e.subministrament24='rebut';e.finalComplet24=true;refresh();
    });
    boto7('SUBMINISTRAMENT PENDENT D’ENTREGA',()=>{
        if(!confirm('L’agent Segarra ha confirmat que el subministrament encara està en trànsit?'))return;
        e.subministrament24='pendent';e.finalComplet24=true;refresh();
    });
}
// Retorn directe de la simulació, sense perdre el progrés.
if(new URLSearchParams(location.search).has('day24') &&
    diaV7()===24 && (modeProva||new Date()>=dataFinal24)) obrir7(24);
