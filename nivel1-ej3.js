function descargarArchivo(nombre, callback) {
  console.log(`Descargando ${nombre}...`);
  setTimeout(() => {
    if (Math.random() < 0.3) {
      callback(new Error(`Falló la descarga de ${nombre}`), null);
      return;
    }
    callback(null, nombre);
  }, 4000);
}

function procesarArchivo(nombre, callback) {
  console.log('Procesando archivo...');
  setTimeout(() => {
    callback(null, `Archivo procesado (${nombre})`);
  }, 2000);
}

function enviarCorreo(callback) {
  setTimeout(() => {
    callback(null, 'Correo de confirmación enviado');
  }, 1000);
}

descargarArchivo('reporte.pdf', (err, archivo) => {
  if (err) {
    console.log(err.message);
    console.log('Proceso terminado');
    return;
  }

  procesarArchivo(archivo, (err, estadoProceso) => {
    if (err) {
      console.log(err.message);
      console.log('Proceso terminado');
      return;
    }

    console.log(estadoProceso);

    enviarCorreo((err, estadoCorreo) => {
      if (err) {
        console.log(err.message);
        console.log('Proceso terminado');
        return;
      }

      console.log(estadoCorreo);
      console.log('Proceso terminado');
    });
  });
});