function saludarDespuesDe(nombre, callback, segundos = 2) {
  if (segundos < 0) {
    callback(new Error('Los segundos no pueden ser negativos'), null);
    return;
  }

  setTimeout(() => {
    callback(null, nombre);
  }, segundos * 1000);
}

function mostrarSaludo(nombre) {
  console.log(`¡Hola, ${nombre}! ¿Cómo estás?`);
}

saludarDespuesDe('Ana', (err, nombre) => {
  if (err) {
    console.log('Error:', err.message);
    return;
  }
  mostrarSaludo(nombre);
});

console.log('Esto se imprime primero');