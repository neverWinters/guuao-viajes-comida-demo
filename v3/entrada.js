// Adelanta la imagen de los dos accesos solo si esta visita comienza en Inicio.
if (!location.hash || location.hash === '#inicio') {
  const recurso = document.createElement('link')
  recurso.rel = 'preload'
  recurso.as = 'image'
  recurso.href = './arte/viajes-comida.webp'
  document.head.append(recurso)
}
