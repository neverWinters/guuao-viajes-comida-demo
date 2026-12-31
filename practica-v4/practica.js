'use strict';
(()=>{
const $=id=>document.getElementById(id)
const n=(tag,value,clase)=>{const t=document.createElement(tag);if(value!==undefined)t.textContent=value;if(clase)t.className=clase;return t}
const fichas=[
 {id:'pedido',titulo:'El pedido',rol:'Cliente',ciudad:'Caracas',color:'crema',
  muestra:'<div class="plato"><span class="pizza" aria-hidden="true"></span><div><h3>Forno Isla</h3><p>Pizza mediana · Envío a casa</p></div></div><div class="marca-tiempo"><small>Tiempo estimado</small><strong>46–56 min</strong></div>',
  lineas:[['Cocina','25 min'],['Mostrador','4 min'],['Traslado','17 min'],['Margen incluido','Hasta 10 min']],
  pregunta:'Desde que confirmas el pedido, la cocina tarda 11 minutos extra. Si nada más se retrasa, ¿cuándo llega la pizza?',
  opciones:['En 56 minutos, porque ese es el máximo.','En 67 minutos, al sumar la demora al máximo.','En 57 minutos, uno más de lo estimado.'],clave:2,
  resultado:'Llega en 57 minutos, uno después del máximo estimado.',
  detalle:'La preparación pasa de 25 a 36 minutos. El margen de 10 ya está incluido en el intervalo. No se vuelve a sumar.',
  dato:'36 + 4 + 17 = 57 minutos. Es una estimación de prueba.',aprende:'El plazo es una estimación. Revisa qué incluye.',accion:'Comparar envío y retiro',pista:'Al abrir la demo, elige Caracas y entra en Forno Isla.',enlace:'comida'},
 {id:'relevo',titulo:'El relevo',rol:'Guardia',ciudad:'Margarita',color:'naranja',
  muestra:'<span class="grano">Asistencia de prueba</span><h3 class="editorial">Cambio de guardia pendiente</h3><div class="par"><div><small>A cargo</small><strong>Ceiba</strong></div><b aria-hidden="true">→</b><div><small>Debe aceptar</small><strong>Coral</strong></div></div>',
  lineas:[['Plazo de 1 min','Vencido'],['Viaje','En pausa']],
  pregunta:'Coral no contesta y el pasajero vuelve a pedir ayuda. ¿Quién sigue a cargo?',
  opciones:['Ceiba, hasta que otra persona acepte el relevo.','Coral, desde que recibe la solicitud.','Nadie, mientras se espera la respuesta.'],clave:0,
  resultado:'Ceiba sigue a cargo.',
  detalle:'El minuto venció sin aceptación. Para cambiar de responsable hace falta que otra guardia acepte un relevo vigente.',
  dato:'La petición de ayuda sigue abierta y el viaje continúa en pausa.',aprende:'La guardia saliente conserva el caso hasta la aceptación.',accion:'Probar el cambio de guardia',enlace:'turno/margarita'},
 {id:'aviso',titulo:'El aviso',rol:'Pasajero',ciudad:'Margarita',color:'menta',
  muestra:'<div class="camino" aria-hidden="true"><span></span><b></b><span></span></div><small>Etapa registrada · En viaje</small><h3 class="editorial">Ayuda solicitada, aún sin atender</h3><div class="ambar"><b>Solicitud registrada</b><p>En espera de que Despacho asuma el aviso.</p></div>',
  lineas:[['Motivos abiertos','1'],['Avance del servicio','En pausa']],
  pregunta:'¿Qué puedes confirmar con este aviso?',
  opciones:['Una persona de Despacho ya está atendiendo.','Se registró la solicitud y falta que alguien la asuma.','El vehículo está avanzando porque dice «En viaje».'],clave:1,
  resultado:'La petición quedó registrada y falta que alguien la asuma.',
  detalle:'La etapa del viaje no indica movimiento. El registro de la solicitud tampoco confirma que alguien haya respondido. Esta demo no llama a ninguna persona.',
  dato:'Ante una emergencia real, busca ayuda por una vía local verificada.',aprende:'Registro y atención son dos momentos distintos.',accion:'Probar la detención',enlace:'recorridos/parada/margarita'},
 {id:'caja',titulo:'La caja',rol:'Finanzas',ciudad:'Caracas',color:'menta',
  muestra:'<small>Cierre de ejemplo · USD</small><h3 class="editorial">El restaurante ya cobró</h3><div class="resaltado"><div><small>Cobro neto</small><strong>19,30</strong></div><div><small>Caja actual</small><strong>−2,70</strong></div></div>',
  lineas:[['Ya pagado','21,00'],['Por pagar','0,00'],['Por recuperar','2,55']],
  pregunta:'El cobro neto menos lo pagado da −1,70. ¿Cómo explicas la caja de −2,70?',
  opciones:['La cambio a −1,70 ahora mismo.','La cierro porque no queda nada por pagar.','Abro el desglose y busco el dólar que falta explicar.'],clave:2,
  resultado:'Abre el desglose antes de corregir la caja.',
  detalle:'En la demo, «Ver caja» muestra USD 1,00 de costos y procesamiento. Los USD 2,55 por recuperar aún no están disponibles. Falta comprobar el abono bancario.',
  dato:'19,30 − 21,00 − 1,00 = −2,70',aprende:'Reconstruye la caja antes de corregir el saldo.',accion:'Abrir el caso de Finanzas',enlace:'recorridos/abono/caracas'},
 {id:'salida',titulo:'La salida',rol:'Administración',ciudad:'Margarita',color:'crema',
  muestra:'<small>Viajes · Verificar salida</small><h3 class="editorial">Falta un respaldo</h3><div class="controles"><strong>9 de 10</strong><span>Controles de prueba</span></div><div class="ambar"><b>Salida bloqueada</b><p>Comprueba póliza, unidad, ruta y turno.</p></div>',
  lineas:[['Plaza de la salida','Margarita']],
  pregunta:'Llegan dos constancias. Una es de Caracas y otra de un turno anterior. ¿Qué haces?',
  opciones:['Mantengo la salida bloqueada y pido la constancia correcta.','Acepto la de Caracas si corresponde a la misma flota.','Autorizo la salida y completo la revisión después.'],clave:0,
  resultado:'Mantén el bloqueo y pide la constancia de esta salida.',
  detalle:'El soporte debe corresponder a la plaza, la unidad, la ruta y el turno actual. La revisión de una muestra no activa servicios reales.',
  dato:'Responder bien no habilita el servicio. Admitir solicitudes y aprobar salidas son decisiones distintas.',aprende:'Comprueba el alcance de cada respaldo.',accion:'Revisar los controles',pista:'En «Control por servicio», elige Viajes en Margarita y abre «Ver los 10 controles».',enlace:'turno/margarita'}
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
 texto('cuenta',(5-faltan())+' de 5 respondidas')
 $('resumir').hidden=resumen||faltan()!==0
 $('omitir').hidden=resumen||faltan()===0||elegidas[indice]!==null
 const siguiente=[1,2,3,4].map(k=>(indice+k)%5).find(k=>elegidas[k]===null)
 $('omitir').href='#'+fichas[siguiente??(indice+1)%5].id
 if(siguiente===undefined)$('omitir').hidden=true
}
function mostrar(i,mover=false){
 segunda(false)
 indice=i;const f=fichas[i],respondido=elegidas[i]!==null
 document.title='GUUAO · '+f.titulo+' · Cinco decisiones'
 $('resumen').hidden=true;$('juego').hidden=false
 $('escena').className='escena '+f.color
 texto('rol',f.rol+' · '+f.ciudad)
 texto('orden','Caso '+(i+1)+' de 5')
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
  texto('propia',acierto?'Elegiste la opción '+'ABC'[elegidas[i]]+'.':'Elegiste '+ 'ABC'[elegidas[i]]+' · «'+f.opciones[elegidas[i]].replace(/\.$/,'')+'». La opción indicada es '+'ABC'[f.clave]+'.')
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
 segunda(false)
 document.title='GUUAO · Tus elecciones'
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
const tituloBase=$('titulo').textContent,bajadaBase=$('bajada').textContent
const variantes=[
 ['Entrega · Caracas','El pedido necesita 25 minutos de cocina, 4 de mostrador y 17 de traslado. Solo el traslado tarda 8 minutos más. ¿Cuánto tarda en llegar desde la confirmación?','54 minutos desde la confirmación.','25 + 4 + 17 + 8 = 54. Queda dentro de los 46–56 minutos estimados. No agregues el margen otra vez.'],
 ['Relevo · Margarita','Ceiba pide el cambio y Coral lo acepta a los 40 segundos. El plazo era de un minuto. ¿Quién queda a cargo? ¿Qué acción hizo la diferencia?','Coral, desde que aceptó.','La aceptación quedó registrada a tiempo. Recibir una solicitud de cambio por sí solo deja el caso con la guardia saliente. El aviso sigue abierto.'],
 ['Ayuda · Margarita','En la demo ahora lees «Despacho asumió el aviso». ¿Qué puedes afirmar? ¿Qué queda por confirmar?','Alguien de Despacho ya asumió el aviso de prueba.','Falta confirmar el contacto, la resolución y si el vehículo se mueve. Un acuse no permite inferir que llegó ayuda. Esta demo no ofrece asistencia real.'],
 ['Cierre · Caracas','El cobro neto es USD 19,30. Ya pagaste USD 21,00, quedan USD 1,50 por pagar y no hay otros costos. ¿Cuál es la caja actual? ¿Puedes cerrar?','La caja es USD −1,70. El cierre sigue pendiente.','19,30 − 21,00 = −1,70. El pago pendiente la llevaría a −3,20. Para cerrar hay que resolver el faltante y comprobar el pago.'],
 ['Salida · Margarita','La constancia corresponde a la misma plaza, ruta y turno, pero a otro vehículo de la flota. ¿Qué haces con la salida?','Sigue bloqueada.','Solicita el respaldo de la unidad asignada y su verificación. Una muestra correcta tampoco habilita un servicio real.']
]
function segunda(activa){
 $('nuevo').hidden=!activa
 $('pasos').hidden=activa;$('pie').hidden=activa;$('otra').hidden=activa
 texto('titulo',activa?'¿Y si cambia un dato?':tituloBase)
 texto('bajada',activa?'Explica tu decisión sin mirar las opciones. Abre la respuesta para comparar tu razonamiento. No hay puntuación.':bajadaBase)
 if(!activa)return
 document.title='GUUAO · Cinco casos sin pistas'
 $('juego').hidden=true;$('resumen').hidden=true
 $('inicial').href=faltan()===0?'#respuestas':'#'+fichas[elegidas.findIndex(x=>x===null)].id
 texto('inicial',faltan()===0?'Volver a mis respuestas':faltan()===5?'Probar con opciones':'Continuar con opciones')
 $('ejercicios').replaceChildren()
 variantes.forEach(([rol,pregunta,correcta,porQue],i)=>{
  const art=n('article'),det=n('details'),sum=n('summary','Ver la respuesta')
  const num=n('b',i+1),intro=n('div'),resp=n('div',undefined,'regla')
  const rotulo=()=>{const t=det.open?'Ocultar la respuesta':'Ver la respuesta';sum.textContent=t;sum.setAttribute('aria-label',t+' del caso '+(i+1))}
  rotulo();det.addEventListener('toggle',rotulo)
  resp.append(n('h3',correcta),n('p',porQue));det.append(sum,resp)
  intro.append(n('p',rol),n('h2',pregunta),det)
  art.append(num,intro);$('ejercicios').append(art)
 })
}
function elegirURL(scroll){
 if(location.hash==='#sin-pistas'){
  segunda(true)
  if(scroll){$('titulo').focus({preventScroll:true});window.scrollTo(0,0)}
  return
 }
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

