function consultarApiSimulada(intento) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.6) {
        reject(new Error(`Timeout en intento ${intento}`));
        return;
      }
      resolve({ estado: 200, datos: ['item-1', 'item-2', 'item-3'] });
    }, 600);
  });
}

async function obtenerDatosConReintento(maxIntentos = 3) {
  for (let intento = 1; intento <= maxIntentos; intento++) {
    try {
      console.log(`Intentando consulta (${intento}/${maxIntentos})...`);
      const respuesta = await consultarApiSimulada(intento);
      return respuesta;
    } catch (err) {
      console.log(`Falló: ${err.message}`);
      if (intento === maxIntentos) {
        throw new Error(
          `No se pudo obtener respuesta tras ${maxIntentos} intentos`
        );
      }
    }
  }
}

async function ejecutar() {
  try {
    const resultado = await obtenerDatosConReintento(3);
    console.log('Respuesta exitosa:', resultado);
  } catch (err) {
    console.log('Error final:', err.message);
  }
}

ejecutar();