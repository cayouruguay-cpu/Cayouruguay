const WHATSAPP_NUMBER = "5527992691977";
function sendToWhatsApp(event){
  event.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  let mensaje = 'Hola, quiero mi bono del 35% en Cayo Casino.';
  if(nombre) mensaje += ` Mi nombre es ${nombre}.`;
  if(telefono) mensaje += ` Mi teléfono es ${telefono}.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener');
}
