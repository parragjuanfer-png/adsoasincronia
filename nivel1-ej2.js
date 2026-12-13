function prepararPanqueques(callback) {
  console.log('Preparando panqueques...');
  setTimeout(() => {
    callback('Panqueques listos para servir');
  }, 3000);
}

function prepararJugo(callback) {
  console.log('Preparando jugo de naranja...');
  setTimeout(() => {
    callback('Jugo de naranja listo para servir');
  }, 1000);
}

function servirDesayuno(mensaje) {
  console.log(mensaje);
}

prepararPanqueques((mensajePanqueques) => {
  servirDesayuno(mensajePanqueques);
  prepararJugo((mensajeJugo) => {
    servirDesayuno(mensajeJugo);
  });
});