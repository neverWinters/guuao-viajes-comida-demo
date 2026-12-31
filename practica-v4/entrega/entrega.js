'use strict'
;(()=>{
 const $=id=>document.getElementById(id)
 const nombre={margarita:'Margarita',caracas:'Caracas'}
 const botones=[...document.querySelectorAll('[data-plaza]')]
 const texto=(id,s)=>$(id).textContent=s
 const elemento=(tag,s)=>{const n=document.createElement(tag);n.textContent=s;return n}
 const inicio=681
 const hora=min=>'11:'+String(min-660).padStart(2,'0')
 let plaza,duracion,fin,guion
 function preparar(c,mover=false){
  plaza=c
  duracion=c==='caracas'?17:12
  fin=inicio+duracion
  const instante=n=>hora(fin+n)
  const pausa='La bolsa sigue con el repartidor. Fin del ejercicio. No se envía ningún aviso ni queda una revisión real pendiente.'
  const vencimiento=instante(6)
  const persona='Repartidor',persona2='Cliente'
  const control=(n,t,p)=>['Despacho',n,'Revisión',t,p,'Sin entrega',pausa,[['salida','Reiniciar simulación']], 'revisar']
  guion={
   salida:[persona,-duracion,1,'¿Cuándo pides el código?','Revisaste el pedido. El trayecto hasta Casa dura '+duracion+' minutos.','Aún en la cocina','Solo quien pidió puede confirmar. El aviso dura 5 minutos. Al confirmar, el código dura otros 5 minutos.',[['llegada','Salir sin pedir el código'],['antes','Pedirlo al salir'],['bolsa','Falta un bulto']]],
   antes:[persona,-duracion,'Antes de salir','El código vencería en camino','Si empezara a las 11:21, ya no serviría a las 11:26. Aún faltarían '+(duracion-5)+' minutos de trayecto.','No se emitió el código','Espera a que estén juntos el cliente y el repartidor.',[['llegada','Salir sin pedir el código']],'revisar'],
   llegada:[persona,0,2,'¿Todo coincide en la entrada?','El pedido indica la entrada principal de Casa, una bolsa sellada y sin daños. Comprueba los tres datos.','En el punto de entrega','Si avisas ahora, el cliente debe confirmar antes de las '+instante(5)+'. Aún no hay código.',[['cliente','Todo coincide · Avisar al cliente'],['sello','Precinto roto'],['entrada','Es otra entrada'],['senal','Perdí la señal']]],
   cliente:[persona2,1,3,'¿Estás con el repartidor asignado?','Eres quien hizo el pedido. Comprueba en persona que el repartidor es el que figura en la solicitud.','El aviso vence a las '+instante(5),'Nadie puede confirmar por ti. Aún no se genera el código.',[['cotejar','Sí, es la persona asignada'],['esperar','Aún no estoy ahí'],['persona','Es otra persona']]],
   cotejar:[persona2,1,4,'¿Coinciden el punto y la bolsa?','Confirma solo si estás frente al repartidor y todo coincide.','El aviso vence a las '+instante(5),'Al confirmar empiezan los cinco minutos del código.',[['codigo','Confirmar el encuentro y generar el código'],['detalle','Algo no coincide'],['ausente','Dejar vencer el aviso']]],
   codigo:[persona2,1,5,'Ya puedes mostrar el código','Este ejemplo solo sirve para practicar. Muéstralo en persona al repartidor asignado. No lo envíes por chat ni por teléfono.','Código ficticio · '+(c==='margarita'?'4316':'7084'),'Vence a las '+vencimiento+'. Solo se puede usar una vez.',[['entregar','Mostrar al repartidor'],['vencido','Esperar hasta las '+vencimiento],['rechazo','Encontré un problema']]],
   esperar:[persona2,1,'En espera','La entrega queda pendiente','La bolsa sigue con el repartidor. Nadie puede confirmar por ti. Puedes probar que llegas en este mismo minuto o dejar que venza el aviso.','Sin código','El aviso de llegada vence a las '+instante(5)+'.',[['cliente','Ya llegué · Comprobar al repartidor'],['ausente','No llego a tiempo']]],
   entregar:[persona,2,6,'Valida el código del cliente','El cliente confirmó el encuentro a las '+instante(1)+'. Simula el resultado de verificar su código para este pedido.','Verificar antes de las '+vencimiento,'Aún falta que el cliente reciba la bolsa.',[['recibo','Código válido · Dar la bolsa al cliente'],['error','El código no coincide'],['vencido','Esperar hasta las '+vencimiento],['rechazo','El cliente reporta un problema']]],
   recibo:[persona2,2,7,'¿Recibiste la bolsa?','El repartidor validó el código de este pedido. Comprueba que ya tienes tu bolsa antes de confirmar.','Entrega pendiente','El código ya se usó. Este último paso ensaya un acuse del cliente.',[['fin','Sí, recibí la bolsa'],['sinbolsa','No recibí mi pedido']]],
   sinbolsa:['Despacho',2,'Revisión','El cliente no recibió el pedido','El código se usó, pero el cliente niega haber recibido la bolsa. Este caso exigiría aclarar qué ocurrió.','Sin cierre','Fin del ejercicio. No se registró la entrega ni se contacta con una central.',[['salida','Reiniciar simulación']],'revisar'],
   fin:[persona2,2,'Final','Recibiste el pedido','El repartidor comprobó el código y entregó la bolsa. El código quedó inutilizado.','Entrega de prueba completada','Pasaron '+(duracion+2)+' minutos desde la salida. Solo uno transcurrió desde la emisión del código.',[['otra','Probar en '+nombre[c==='margarita'?'caracas':'margarita']]],'fin'],
   bolsa:['Despacho',-duracion,'Revisión','La bolsa se queda en la cocina','Falta parte del pedido. En un caso real, Cocina tendría que cotejar el contenido y volver a comprobar el precinto.','Sin entrega','No hay código. La práctica termina aquí y no avisa a un local real.',[['salida','Reiniciar simulación']],'revisar'],
   sello:control(0,'Revisar el precinto','El precinto está roto. En una entrega real habría que conservar la evidencia y revisar el pedido antes de continuar.'),
   entrada:control(0,'El punto no coincide','El pedido indica la entrada principal. Haría falta confirmar el punto acordado antes de continuar.'),
   senal:control(0,'Falta una señal reciente','La última posición conocida no confirma la llegada. En un caso real haría falta recuperar la comunicación.'),
   persona:control(1,'No confirmes el encuentro','Llegó alguien diferente. El encuentro queda sin confirmar y no hay código. Una entrega real requeriría verificar la identidad.'),
   detalle:control(1,'Hay una diferencia en el pedido','El punto, la cantidad o el precinto no coinciden. El cliente no confirmó el encuentro y no se generó el código.'),
   error:control(2,'El código no coincide','El sistema rechazó este código de prueba. Sin una verificación válida la entrega sigue pendiente.'),
   ausente:control(5,'Venció el aviso de llegada','Pasaron cinco minutos sin confirmación del cliente. No se generó un código. La entrega no puede cerrarse por tiempo transcurrido.'),
   vencido:control(6,'El código ya venció','Han pasado cinco minutos desde la confirmación. El código no sirve a partir de las '+vencimiento+' y no se renueva por sí solo.'),
   rechazo:control(2,'El cliente necesita ayuda','Se detiene la entrega aunque el reloj no haya llegado al límite. El código ya no autoriza el cierre.')
  }
  botones.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.plaza===plaza)))
  texto('ciudad',nombre[c]);texto('trayecto',duracion+' min de trayecto')
  texto('llegada',instante(0))
  texto('tarde','Vencería '+(duracion-5)+' min antes de la llegada prevista.')
  ir('salida',mover)
 }
 function ir(k,centrar=true){
  if(k==='otra'){elegir(plaza==='margarita'?'caracas':'margarita',true);return}
  const [rol,n,titulo,pregunta,explica,etiqueta,nota,lista,grupo='curso']=guion[k]
  const horaActual=hora(fin+n)
  const terminado=grupo==='fin'||(grupo==='revisar'&&k!=='antes')
  const recibido=grupo==='fin'
  $('entrega').dataset.grupo=grupo
  $('practica').dataset.paso=k
  $('etapa').replaceChildren(elemento('span',rol),elemento('b',typeof titulo==='number'?'Paso '+titulo+' de 7':titulo))
  texto('ahora',horaActual)
  texto('accion',pregunta)
  texto('contexto',explica)
  $('estado').replaceChildren(elemento('b',etiqueta),document.createTextNode(nota))
  const emitido=['codigo','entregar','recibo','fin','vencido','rechazo','error','sinbolsa'].includes(k)
  texto('llegada-etapa',n<0?'Prevista':'Llegada')
  texto('comparar',emitido?'En esta prueba el cliente confirmó a las '+hora(fin+1)+'. El plazo iba desde ese momento hasta las '+hora(fin+6)+', salvo uso o bloqueo anterior.':'No se emitió un código. Solo empezaría a contar cuando el cliente confirme el encuentro, después del aviso del repartidor.')
  texto('sello',recibido?'Pedido entregado':terminado?'Ejercicio detenido':k==='recibo'?'Falta el acuse del cliente':emitido?'Encuentro confirmado':'Entrega pendiente')
  texto('descripcion',recibido?'Código usado una sola vez.':terminado?'El ejercicio se detuvo. No se registró una entrega.':k==='entregar'?'El código solo sirve para este pedido y este encuentro.':'Solo la persona que hizo el pedido puede confirmar el encuentro.')
  texto('final',recibido?horaActual:terminado?'Sin cierre':'Pendiente')
  $('sale').className=k==='bolsa'||k==='antes'?'':n>=0?'avance unido':'avance'
  $('llega').className=n<0?'':recibido?'avance unido':'avance'
  $('recibe').className=recibido?'avance':''
  $('tiempos').hidden=!terminado&&k!=='antes'
  $('reinicio').hidden=k==='salida'||terminado&&!recibido
  $('botones').replaceChildren(...lista.map(([sig,txt])=>{
   const b=elemento('button',txt)
   b.type='button';b.dataset.paso=sig
   b.addEventListener('click',()=>ir(sig))
   return b
  }))
  $('lista').hidden=k!=='cotejar'
  if(k==='cotejar'){
   for(const e of marcas)e.checked=false
   validar()
  }
  if(centrar){
   $('accion').focus({preventScroll:true})
   if(k==='salida')window.scrollTo(0,0)
   else $('practica').scrollIntoView({block:$('practica').offsetHeight>innerHeight-24?'start':'nearest'})
  }
 }
 const marcas=[...$('lista').querySelectorAll('input')]
 function validar(){
  const boton=$('botones').querySelector('[data-paso="codigo"]')
  if(!boton)return
  const n=marcas.filter(e=>!e.checked).length
  boton.disabled=n>0
  boton.setAttribute('aria-describedby','restan')
  texto('restan',n===0?'Tres detalles comprobados. Ya puedes confirmar.':n===1?'Falta un detalle.':'Faltan '+n+' detalles.')
 }
 $('lista').addEventListener('change',validar)
 function elegir(c,mover){
  if(c===plaza)return
  history.replaceState(null,'','#'+c)
  preparar(c,mover)
 }
 for(const b of botones){b.setAttribute('aria-describedby','resetea');b.onclick=()=>elegir(b.dataset.plaza,false)}
 $('reinicio').onclick=()=>ir('salida')
 const aplicar=()=>preparar(location.hash==='#caracas'?'caracas':'margarita')
 window.addEventListener('hashchange',()=>{if(['#margarita','#caracas'].includes(location.hash))aplicar()})
 const ajustar=()=>$('entrega').classList.toggle('ampliada',document.documentElement.clientWidth/parseFloat(getComputedStyle(document.documentElement).fontSize)<19.9)
 let raf=0
 const medida=new ResizeObserver(()=>{
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;ajustar()})
 })
 medida.observe(document.documentElement)
 window.addEventListener('resize',ajustar)
 document.querySelector('.experiencia').hidden=false
 ajustar()
 aplicar()
})()

