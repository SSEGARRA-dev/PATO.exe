// V7: dades independents de les captures V6.
const clauV7 = modeProva ? 'missionsPATO_PROVA_V7' : 'missionsPATO_REAL_V7';
let v7 = JSON.parse(localStorage.getItem(clauV7) || '{}');
const moviments = {12:{865:2,'010':3,'056':2,784:1},15:{149:2,913:1,'067':3,891:2,865:1,'038':3},18:{149:1,913:3,258:2,542:3,784:2,863:1,627:2,775:3},20:{258:1,542:2,386:3,875:1,368:2},22:{149:3,913:2,702:3,'067':1,891:3,784:3,292:1,672:2,'010':2,'056':3}};
const protocols={12:'LABORATORY PROTOCOL',15:'CLASSIFICATION REVIEW',18:'CLASSIFIED INVESTIGATION',20:'SIGNAL ANALYSIS',22:'SYSTEM RECOVERY',24:'FINAL PROTOCOL'};
let diaProva=Number(sessionStorage.getItem('diaProvaPATO')||12);
let diaMoviment=null;
const resetV6=reiniciarProves; reiniciarProves=function(){if(!modeProva)return;resetV6();v7={};saveV7();menuV7();};
function diaV7(){const n=new Date();return modeProva?diaProva:n<new Date(2026,11,1)?0:n>=new Date(2026,11,25)?24:n.getDate();}
function estatV7(d){return v7[d]||(v7[d]={});}
function saveV7(){localStorage.setItem(clauV7,JSON.stringify(v7));}
function autoritzarNovaCaptura(c){let d=intrusos[c].dia;return d<=diaV7() && (![12,18,20,22].includes(d)|| (d===18&&c==='804')||estatV7(d).obert);}
function nivellTarda(c,n){for(const d of [12,15,18,20,22])if(estatV7(d).mogut&&Object.hasOwn(moviments[d],c))n=moviments[d][c];return n;}
const menu7=document.getElementById('menu-v7'), out7=document.getElementById('contingut-v7');
function element(tag,txt,parent=out7){let e=document.createElement(tag);e.textContent=txt;parent.append(e);return e;}
function boto7(txt,fn,parent=out7){let b=element('button',txt,parent);b.type='button';b.onclick=fn;return b;}
function pregunta(txt,correcte,fn){element('p',txt);let i=element('input','');i.type='text';i.autocomplete='off';let msg=element('p','');boto7('VALIDAR',()=>{let norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase();if(norm(i.value)===norm(correcte)){fn();}else msg.textContent='ERROR: resposta incorrecta.';});}
function simularDia7(){
 if(!modeProva)return;
 captures=[]; classificacions={}; historial=[]; v7={};
 estatMissio10={autenticada:false,completada:false};
 document.getElementById('avis15')?.remove();
 for(let d=1;d<diaProva;d++){
  for(const c of Object.keys(intrusos).filter(c=>intrusos[c].dia===d)){
   captures.push(c); classificacions[c]=intrusos[c].nivell;
   historial.push({codi:c,accio:'CAPTURA',diaMissio:d,data:new Date(2026,11,d,12).toISOString(),nivellAnterior:null,nivellNou:classificacions[c]});
  }
  const m=d===10?reclassificacions10:moviments[d];
  if(m){diaMoviment=d;for(const [c,n] of Object.entries(m))reclassificarIntrus(c,n);diaMoviment=null;}
  if(d===10)estatMissio10={autenticada:true,completada:true};
  if(protocols[d])v7[d]={validat:true,mogut:true,obert:true,subministrament:true,pas:4};
 }
 guardarDades();saveV7();actualitzarCaptures();actualitzarMissio10();actualitzarMissions();menuV7();
 element('p',`SIMULATION COMPLETED — CAPTURES LOADED: ${captures.length}`,document.getElementById('controls-prova'));
}
function menuV7(){
 menu7.replaceChildren();
 const gestio=document.getElementById('menu-historial'); gestio.replaceChildren();
 if(diaV7()>=12)boto7('[ HISTORIAL ]',historial7,gestio);
 for(const [d,t] of Object.entries(protocols))if(+d<=diaV7())boto7('[ '+t+' ]',()=>obrir7(+d),menu7);
 const controls=document.getElementById('controls-prova'); controls.replaceChildren(); controls.hidden=!modeProva;
 if(modeProva){element('p','MODE DE PROVES — data simulada',controls);let sel=element('select','',controls);for(let d=1;d<=24;d++){let o=element('option',String(d),sel);o.value=d;}sel.value=diaProva;sel.onchange=()=>{diaProva=+sel.value;sessionStorage.setItem('diaProvaPATO',diaProva);menuV7();};boto7('Simular captures fins al dia anterior',()=>simularDia7(),controls);}
}
function historial7(){mostrarPantalla('pantalla-v7');out7.replaceChildren();element('h2','HISTORIAL DE RECLASSIFICACIONS');let q=element('input','');q.placeholder='Buscar identificador';let sel=element('select','');for(const d of ['Tots',10,12,15,18,20,22,24,'Sense data']){let o=element('option',String(d),sel);o.value=d;}let list=element('div','');function render(){list.replaceChildren();for(const x of historial.filter(x=>x.accio==='RECLASSIFICACIÓ'&&x.codi.includes(q.value))){let d=x.diaMissio|| (x.data?new Date(x.data).getDate():null);if(sel.value!=='Tots'&&sel.value!==String(d||'Sense data'))continue;let box=element('div','',list);box.className='bloc7';element('p',`DAY_${d||'??'} | INTRÚS ID: ${x.codi}`,box);element('p',`${nomsNivells[x.nivellAnterior]} → ${nomsNivells[x.nivellNou]}`,box);}}q.oninput=render;sel.onchange=render;render();}

function obrir7(d){if(d>diaV7())return;mostrarPantalla('pantalla-v7');out7.replaceChildren();element('h2',protocols[d]);let e=estatV7(d);const refresh=()=>{saveV7();obrir7(d);};
if(d===24){final7(e,refresh);return;}
if(d===15&&!Object.keys(intrusos).filter(c=>intrusos[c].dia===15).every(c=>captures.includes(c))){element('p','Registra les cinc captures del dia 15.');return;}
if(!e.validat){if(d===12){const q=[['La suma de les tres xifres és 19. La segona xifra és 6. La primera és el doble de la tercera menys 2.','865'],['El codi es llig igual en els dos sentits i la suma de les tres xifres és 1.','010'],['La primera xifra és zero. Les altres dues són consecutives, de menor a major. La suma és 11.','056'],['La primera xifra és 7. La segona és el doble de la tercera. La suma és 19.','784']];let k=e.pas||0;element('p',`ANÀLISI ${k+1}/04 — Identifica un intrús sota custòdia.`);pregunta(q[k][0],q[k][1],()=>{e.pas=k+1;if(e.pas===4)e.validat=true;refresh();});return;}
if(d===18){if(!captures.includes('804')){element('p','Recupera i registra l’exemplar amagat allà on els records es retallen, els fragments s’unixen i les històries prenen forma, sota el control habitual de l’agent Segarra. Consulta el CASE_FILE_018 físic o la còpia digital enviada per la central.');return;}element('p','CASE_FILE_018 — EL CAS DEL FALS INTRÚS');element('p','Sospitosos: 149, 913, 258, 542. Exactament dues declaracions sobre el responsable són certes.');for(const t of ['A: Va començar en ANOMALIA.','B: No ha canviat de nivell des de la captura.','C: És un axolot.']){let b=element('div',t);b.className='bloc7';}element('p','Consulta les figures i l’historial abans d’emetre el veredicte.');boto7('CONSULTAR HISTORIAL',historial7);pregunta('Identificador del sospitós', '258',()=>{e.validat=true;refresh();});return;}
if(d===20){let a=element('a','Descarregar SIGNAL_020.wav');a.href='missions/day20/SIGNAL_020.wav';a.download='';element('p','Analitza la transmissió amb Audacity o una ferramenta equivalent. Examina la seua representació en freqüències.');pregunta('Paraula oculta','BIZCOCHUGUÍ',()=>{e.validat=true;refresh();});return;}
if(d===22){let a=element('a','Descarregar recuperar_dades.py');a.href='missions/day22/recuperar_dades.py';a.download='';element('p','Repara el programa. Localitza, en este orde, els mutants del dia 12:');['Ànec blau amb corona','Axolot rosa amb brànquies grogues','Bolet taronja','Ànec blanc amb barret de Nadal','Ànec amb purpurina roja'].forEach((t,i)=>{element('p',`DATA_0${i+1} — ${t}`).className='bloc7';});element('p','Introduïx els seus identificadors com a enters.');pregunta('Clau de recuperació', '2722',()=>{e.validat=true;refresh();});return;}e.validat=true;saveV7();}
if(d===20&&!e.subministrament){paquet7(20);boto7('CONTINUAR AMB LA MISSIÓ',()=>{e.subministrament=true;refresh();});return;}
if(!e.mogut){element('p','PHYSICAL INTERVENTION REQUIRED');for(const [c,n] of Object.entries(moviments[d])){let b=element('div','');b.className='bloc7';element('p',`INTRÚS ID: ${c}`,b);element('p',`Nivell actual: ${captures.includes(c)?nomsNivells[obtenirNivell(c)]:'CAPTURA PENDENT'}`,b);element('p',`Nova destinació: ${nomsNivells[n]}`,b).className='nova-destinacio';};boto7('CONFIRMAR TRASLLATS FÍSICS',()=>{if(!confirm('Has traslladat tots els exemplars disponibles?'))return;diaMoviment=d;for(const [c,n] of Object.entries(moviments[d]))reclassificarIntrus(c,n);diaMoviment=null;e.mogut=true;refresh();});return;}
if(d===12&&!e.obert){element('p','CONTAINMENT UPDATED — OK');element('p','No inicies cap recerca fins a rebre una nova comunicació.');pregunta('AWAITING NEW TRANSMISSION — codi de la central','MUTATION-012',()=>{e.obert=true;refresh();});return;}e.obert=true;saveV7();if(d!==15){let ids=Object.keys(nousIntrusos).filter(c=>nousIntrusos[c].dia===d);let pistes=ids.filter(c=>!(d===18&&c==='804'));element('h3','DADES DE LOCALITZACIÓ');element('p','Localitza els intrusos i registra els seus identificadors.');pistes.forEach((c,i)=>{let b=element('div','');b.className='bloc7';element('p',`SIGNAL_${String(i+1).padStart(2,'0')}`,b);element('p',nousIntrusos[c].pista,b);});let n=ids.filter(c=>captures.includes(c)).length;element('p',`CAPTURES REGISTRADES: ${n}/${ids.length}`);element('p',n===ids.length?'STATUS: PROTOCOL COMPLETED_':'STATUS: SEARCH OPERATION ACTIVE_');}else element('p','STATUS: CONTAINMENT UPDATED_');if(d===12||d===20)paquet7(d);}
function paquet7(d){let b=element('div','');b.className='bloc7 paquet7';element('h3',d===12?'EXPEDIENT PARAL·LEL':'SUBMINISTRAMENT EXTRAORDINARI',b);element('p',d===12?'EXTRA_FILE_01 — ACCESS GRANTED — OPTIONAL':'SUPPLY_020 — ACCESS GRANTED',b);element('p',`Recupera el paquet ${d===12?'EXTRA_FILE_01':'SUPPLY_020'} de la caixa principal.`,b);element('p',d===12?'La central ha recuperat una evidència que desafia els protocols habituals d’investigació. Serà necessari combinar les habilitats dels dos agents autoritzats per a reconstruir la informació i descobrir què amaga. No hi ha compte arrere. Esta vegada, agent Ormazabal, no estaràs a soles. Agents autoritzats: ORMAZABAL i SEGARRA. Dos agents. Un misteri. Una missió compartida.':'S’autoritza l’obertura i el consum immediat. WARNING: L’agent Segarra podria sol·licitar una mostra per al control de qualitat. BON APPÉTIT!',b);}
function avisCaptura7(c){if(intrusos[c].dia===15&&!estatV7(15).mogut&&Object.keys(intrusos).filter(x=>intrusos[x].dia===15).every(x=>captures.includes(x))){let b=document.getElementById('avis15');if(!b){b=document.createElement('div');b.id='avis15';b.className='bloc7 paquet7';document.getElementById('resultat-registre').after(b);}b.replaceChildren();element('h3','CLASSIFICATION ERROR',b);element('p','NEW CAPTURES: 5/5 — ERRORS DETECTED: 6',b);boto7('REVISAR CLASSIFICACIONS',()=>obrir7(15),b);}}

function final7(e,refresh){let missing=Object.keys(intrusos).filter(c=>!captures.includes(c));element('p',`CAPTURES: ${captures.length}/${Object.keys(intrusos).length}`);if(missing.length)element('p','Captures pendents: '+missing.join(', '));let pend=captures.filter(c=>obtenirNivell(c)===0);if(pend.length){element('p','Trasllada a QUARANTENA: '+pend.join(', '));boto7('CONFIRMAR TRASLLATS',()=>{pend.forEach(c=>reclassificarIntrus(c,1));refresh();});return;}if(!e.completat){const qs=[['Identifica l’ànec amb corona que ha passat pels tres nivells i ha tornat a ANOMALIA.','149'],['Identifica l’axolot del dia 12 que ha passat pels tres nivells.','913'],['Identifica el gosset negre del dia 12 que ha passat d’ANOMALIA a QUARANTENA.','258'],['Identifica la tortuga del dia 12 que ha passat pels tres nivells.','542']];let k=e.pas||0;pregunta(qs[k][0],qs[k][1],()=>{e.pas=k+1;if(e.pas===qs.length)e.completat=true;refresh();});return;}element('p','FINAL PROTOCOL COMPLETED');element('p','ANOMALIA generava el senyal. AÏLLAMENT el transmetia. QUARANTENA estabilitzava la connexió. Mai van ser una amenaça.');element('h2','PRIMARY ENTITY LOCATED: PATO_000');element('p','LOCALITZACIÓ CONFIRMADA: BASE DE L’AGENT SEGARRA');element('p','Algú t’està esperant. STATUS: FINAL ENCOUNTER PENDING_');}
menuV7();setInterval(()=>{if(!modeProva&&menu7.dataset.dia!==String(diaV7())){menu7.dataset.dia=String(diaV7());menuV7();}},1000);
