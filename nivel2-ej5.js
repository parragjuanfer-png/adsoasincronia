const ciudades = ['Bogotá', 'Medellín', 'Cali', 'San Gil'];

function consultarClima(ciudad) {
  return new Promise((resolve, reject) => {
    const demora = Math.floor(Math.random() * 1500) + 500;
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error(`Error al consultar el clima de ${ciudad}`));
        return;
      }
      const temperatura = Math.floor(Math.random() * 16) + 14;
      resolve(`${ciudad}: ${temperatura}°C`);
    }, demora);
  });
}

Promise.all(ciudades.map((ciudad) => consultarClima(ciudad)))
  .then((reportes) => {
    console.log('Clima de todas las ciudades:');
    reportes.forEach((r) => console.log('-', r));
  })
  .catch((err) => {
    console.log('Falló una consulta en Promise.all:', err.message);
  });