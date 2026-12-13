const esperar = (ms, valor) =>
  new Promise((resolve) => setTimeout(() => resolve(valor), ms));

async function saludar() {
  return 'Hola';
}

console.log(saludar());
saludar().then((texto) => console.log(texto));

async function secuencial() {
  const clima = await esperar(1000, 'Soleado');
  const noticias = await esperar(2000, '5 noticias');
  console.log('Secuencial:', clima, noticias);
}

async function paralelo() {
  const [clima, noticias] = await Promise.all([
    esperar(1000, 'Soleado'),
    esperar(2000, '5 noticias'),
  ]);
  console.log('Paralelo:', clima, noticias);
}

async function obtenerProducto(id) {
  await esperar(500);
  return { id, nombre: `Producto ${id}` };
}

async function mal(ids) {
  ids.forEach(async (id) => {
    const producto = await obtenerProducto(id);
    console.log('mal:', producto.nombre);
  });
  console.log('Terminado (mal)');
}

async function bienSecuencial(ids) {
  for (const id of ids) {
    const producto = await obtenerProducto(id);
    console.log('bienSecuencial:', producto.nombre);
  }
  console.log('Terminado (bienSecuencial)');
}

async function bienParalelo(ids) {
  const productos = await Promise.all(ids.map((id) => obtenerProducto(id)));
  productos.forEach((p) => console.log('bienParalelo:', p.nombre));
  console.log('Terminado (bienParalelo)');
}

async function ejecutarDemostracion() {
  await secuencial();
  await paralelo();
  await mal([1, 2]);
  await esperar(1200);
  await bienSecuencial([1, 2]);
  await bienParalelo([1, 2]);
}

ejecutarDemostracion();