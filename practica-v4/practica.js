'use strict';
(()=>{
const $=id=>document.getElementById(id)
const n=(tag,value,clase)=>{const t=document.createElement(tag);if(value!==undefined)t.textContent=value;if(clase)t.className=clase;return t}
const fichas=[
 {id:'pedido',titulo:'El pedido',rol:'Cliente',ciudad:'Caracas',color:'crema',
  muestra:'<div class="plato"><span class="pizza" aria-hidden="true"></span><div><h3>Forno Isla</h3><p>Pizza mediana · Envío a casa</p></div></div><div class="marca-tiempo"><small>Tiempo estimado</small><strong>46–56 min</strong></div>',
  lineas:[['Cocina','25 min'],['Mostrador','4 min'],['Traslado','17 min'],['Margen incluido','Hasta 10 min']],
  pregunta:'La cocina tarda 11 minutos más. Si nada más se retrasa, ¿cuándo llega la pizza?',
  opciones:['En 56 minutos, porque ese es el máximo.','En 67 minutos, al sumar la demora al máximo.','En 57 minutos, uno más de lo estimado.'],clave:2,
  resultado:'La demora supera el margen por un minuto.',
  detalle:'La preparación pasa de 25 a 36 minutos. El margen de 10 ya está incluido en el intervalo. No se vuelve a sumar.',
  dato:'36 + 4 + 17 = 57 minutos',aprende:'El plazo es una estimación. Revisa qué incluye.',accion:'Comparar envío y retiro',pista:'Al abrir la demo, elige Caracas y entra en Forno Isla.',enlace:'comida'},
 {id:'relevo',titulo:'El relevo',rol:'Guardia',ciudad:'Margarita',color:'naranja',
  muestra:'<span class="grano">Asistencia de prueba</span><h3 class="editorial">Cambio de guardia pendiente</h3><div class="par"><div><small>A cargo</small><strong>Ceiba</strong></div><b aria-hidden="true">→</b><div><small>Debe aceptar</small><strong>Coral</strong></div></div>',
  lineas:[['Plazo para aceptar','1 min'],['Viaje','En pausa']],
  pregunta:'Coral no contesta y el pasajero vuelve a pedir ayuda. ¿Quién sigue a cargo?',
  opciones:['Ceiba, hasta que otra persona acepte el relevo.','Coral, desde que recibe la solicitud.','Nadie, mientras se espera la respuesta.'],clave:0,
  resultado:'Pedir el relevo no transfiere el caso.',
  detalle:'Ceiba conserva la responsabilidad si vence la espera. Si Coral acepta, cambia la persona a cargo. La petición de ayuda continúa abierta.',
  dato:'El viaje sigue en pausa.',aprende:'La guardia saliente conserva el caso hasta la aceptación.',accion:'Probar el cambio de guardia',enlace:'turno/margarita'},
 {id:'aviso',titulo:'El aviso',rol:'Pasajero',ciudad:'Margarita',color:'menta',
  muestra:'<div class="camino" aria-hidden="true"><span></span><b></b><span></span></div><small>Viaje de ejemplo · En viaje</small><h3 class="editorial">Ayuda solicitada, aún sin atender</h3><div class="ambar"><b>Solicitud registrada</b><p>En espera de que Despacho asuma el aviso.</p></div>',
  lineas:[['Motivos abiertos','1'],['Avance','En pausa']],
  pregunta:'¿Qué puedes confirmar con este aviso?',
  opciones:['Una persona de Despacho ya está atendiendo.','Se registró la solicitud y falta que alguien la asuma.','El vehículo está avanzando porque dice «En viaje».'],clave:1,
  resultado:'El aviso está pendiente de atención.',
  detalle:'La etapa del viaje no indica movimiento. El registro de la solicitud tampoco confirma que alguien haya respondido. Esta demo no llama a ninguna persona.',
  dato:'Ante una emergencia real, busca ayuda por una vía local verificada.',aprende:'Registro y atención son dos momentos distintos.',accion:'Probar la detención',enlace:'recorridos/parada/margarita'},
 {id:'caja',titulo:'La caja',rol:'Finanzas',ciudad:'Caracas',color:'menta',
  muestra:'<small>Cierre de ejemplo · USD</small><h3 class="editorial">El restaurante ya cobró</h3><div class="resaltado"><div><small>Cobro neto</small><strong>19,30</strong></div><div><small>Caja actual</small><strong>−2,70</strong></div></div>',
  lineas:[['Ya pagado','21,00'],['Por pagar','0,00'],['Por recuperar','2,55']],
  pregunta:'El cobro neto menos lo pagado da −1,70. ¿Cómo explicas la caja de −2,70?',
  opciones:['La cambio a −1,70 ahora mismo.','La cierro porque no queda nada por pagar.','Abro el desglose y busco el dólar que falta explicar.'],clave:2,
  resultado:'El desglose incluye USD 1,00 de costos y procesamiento.',
  detalle:'En la demo, abre «Ver caja». Lo que se espera recuperar todavía no está disponible. Los datos de ejemplo tampoco prueban un abono bancario.',
  dato:'19,30 − 21,00 − 1,00 = −2,70',aprende:'Reconstruye la caja antes de corregir el saldo.',accion:'Abrir el caso de Finanzas',enlace:'recorridos/abono/caracas'},
 {id:'salida',titulo:'La salida',rol:'Administración',ciudad:'Margarita',color:'crema',
  muestra:'<small>Viajes · Verificar salida</small><h3 class="editorial">Falta un respaldo</h3><div class="controles"><strong>9 de 10</strong><span>Controles de prueba</span></div><div class="ambar"><b>Salida bloqueada</b><p>Comprueba póliza, unidad, ruta y turno.</p></div>',
  lineas:[['Plaza de la salida','Margarita']],
  pregunta:'Llegan dos constancias. Una es de Caracas y otra de un turno anterior. ¿Qué haces?',
  opciones:['Mantengo la salida bloqueada y pido la constancia correcta.','Acepto la de Caracas si corresponde a la misma flota.','Autorizo la salida y completo la revisión después.'],clave:0,
  resultado:'La constancia debe cubrir esta salida.',
  detalle:'El soporte debe corresponder a la plaza, la unidad, la ruta y el turno actual. La revisión de una muestra no activa servicios reales.',
  dato:'Admitir nuevas solicitudes y aprobar una salida son decisiones distintas.',aprende:'Comprueba el alcance de cada respaldo.',accion:'Revisar los controles',pista:'En «Control por servicio», elige Viajes en Margarita y abre «Ver los 10 controles».',enlace:'turno/margarita'}
]
let indice=0,cambio=0
const elegidas=fichas.map(()=>null)
const pasos=[...$('pasos').querySelectorAll('a')]
const porId=()=>fichas.findIndex(f=>'#'+f.id===location.hash)
const enfocar=id=>{const x=$(id);x.focus({preventScroll:true});$('pasos').scrollIntoView({block:'start'})}
const faltan=()=>elegidas.filter(k=>k===null).length
const texto=(id,t)=>$(id).textContent=t
function navegacion(resumen){
 pasos.forEach((a,i)=>{
  a.classList.toggle('lista',elegidas[i]!==null)
  if(i===indice&&!resumen)a.setAttribute('aria-current','step')
  else a.removeAttribute('aria-current')
  a.querySelector('i').textContent=(elegidas[i]!==null?' · Respondido':' · Sin responder')
 })
 texto('cuenta',(5-faltan())+' de 5 decisiones')
 $('resumir').hidden=resumen||faltan()!==0
 $('omitir').hidden=resumen||faltan()===0||elegidas[indice]!==null
 const siguiente=[1,2,3,4].map(k=>(indice+k)%5).find(k=>elegidas[k]===null)
 $('omitir').href='#'+fichas[siguiente??(indice+1)%5].id
 if(siguiente===undefined)$('omitir').hidden=true
}
function mostrar(i,mover=false){
 indice=i;const f=fichas[i],respondido=elegidas[i]!==null
 document.title='GUUAO · '+f.titulo+' · Cinco decisiones'
 $('resumen').hidden=true;$('juego').hidden=false
 $('escena').className='escena '+f.color
 texto('rol',f.rol+' · '+f.ciudad)
 texto('orden',(i+1)+' / 5')
 const dl=n('dl')
 for(const [k,v] of f.lineas){const d=n('div');d.append(n('dt',k),n('dd',v));dl.append(d)}
 // La única fuente es la composición fija de cada ejemplo. No se inserta texto de la dirección de la página.
 $('vitrina').innerHTML=f.muestra
 $('vitrina').append(dl)
 texto('pregunta',f.pregunta)
 $('opciones').replaceChildren()
 $('explicacion').hidden=!respondido
 if(respondido){
  const acierto=elegidas[i]===f.clave
  texto('respuesta',acierto?'Acertaste':'Revisa este detalle')
  $('respuesta').classList.toggle('mirar',!acierto)
  texto('resultado',f.resultado)
  $('resultado').setAttribute('aria-label',$('respuesta').textContent+'. '+f.resultado)
  texto('detalle',f.detalle)
  texto('dato',f.dato)
  texto('propia','Elegiste «'+f.opciones[elegidas[i]].replace(/\.$/,'')+'».')
  $('ejemplo').href='../v4/#'+f.enlace
  texto('pista',f.pista||'')
  $('pista').hidden=!f.pista
  texto('ejemplo',f.accion+' ↗')
  texto('sigue',faltan()?'Siguiente decisión →':'Ver mis respuestas →')
 }else f.opciones.forEach((t,j)=>{
  const b=n('button');b.type='button';b.append(n('b','ABC'[j]),n('span',t))
  b.onclick=e=>{
   if(indice!==i||elegidas[i]!==null||doble(e))return
   cambio=performance.now()
   elegidas[i]=j;mostrar(i)
   $('resultado').focus({preventScroll:true})
   if($('sigue').getBoundingClientRect().bottom>innerHeight)$('explicacion').scrollIntoView({block:'start'})
  }
  $('opciones').append(b)
 })
 navegacion(false)
 if(mover)enfocar('escena')
}
function doble(e){return e.detail>0&&cambio>0&&performance.now()-cambio<235}
function ir(i){cambio=performance.now();history.pushState(null,'','#'+fichas[i].id);mostrar(i,true)}
function conjunto(){
 $('resumen').hidden=false;$('juego').hidden=true
 $('aprendizajes').replaceChildren()
 let revisar=0
 fichas.forEach((f,i)=>{
  const bien=elegidas[i]===f.clave
  if(!bien)revisar++
  const li=n('li'),a=n('a',f.titulo+' →'),d=n('div')
  a.href='#'+f.id
  d.append(n('b',bien?'Coincide':'Revisar',bien?'si':'no'),n('p',f.aprende))
  li.append(d,a)
  $('aprendizajes').append(li)
 })
 texto('orientacion',revisar?'Puedes volver a las decisiones marcadas para repasar el ejemplo.':'Las cinco elecciones coinciden con la guía de la práctica.')
 navegacion(true);enfocar('final')
}
function balance(){history.pushState(null,'','#respuestas');conjunto()}
$('sigue').onclick=e=>{
 if(doble(e))return
 cambio=performance.now()
 for(let j=1;j<=5;j++){
  const k=(indice+j)%5
  if(elegidas[k]===null)return ir(k)
 }
 balance()
}
$('resumir').onclick=balance
$('reiniciar').onclick=e=>{if(doble(e))return;elegidas.fill(null);ir(0)}
function elegirURL(scroll){
 if(location.hash==='#respuestas'&&faltan()===0)return conjunto()
 if(location.hash==='#respuestas')history.replaceState(null,'','#pedido')
 mostrar(Math.max(0,porId()),scroll)
}
document.querySelector('.salto').onclick=e=>{e.preventDefault();$('principal').focus();$('principal').scrollIntoView()}
window.addEventListener('hashchange',()=>elegirURL(true))
$('pasos').addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a&&a.hash===location.hash){e.preventDefault();mostrar(pasos.indexOf(a),true)}
})
elegirURL(false)
})()

