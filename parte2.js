function saludar(nombre, callback) {
  console.log('Hola, ' + nombre);
  callback();
}

function despedirse() {
  console.log('Adiós');
}

saludar('Miguel', despedirse);

function recibirMensaje(callback) {
  console.log('Esperando mensaje en WhatsApp...');
  setTimeout(() => {
    console.log('Mensaje recibido');
    callback();
  }, 3000);
}

function leerMensaje() {
  console.log('Leyendo mensaje...');
}

recibirMensaje(leerMensaje);
console.log('Sigo usando el celular');

function dividir(a, b, callback) {
  setTimeout(() => {
    if (b === 0) {
      callback(new Error('No se puede dividir entre cero'), null);
      return;
    }
    callback(null, a / b);
  }, 1000);
}

dividir(10, 2, (err, resultado) => {
  if (err) {
    console.log('Error:', err.message);
    return;
  }
  console.log('Resultado:', resultado);
});