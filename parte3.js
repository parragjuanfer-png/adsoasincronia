function dividir(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (b === 0) {
        reject(new Error('No se puede dividir entre cero'));
      } else {
        resolve(a / b);
      }
    }, 1000);
  });
}

dividir(10, 2)
  .then((resultado) => console.log('Resultado:', resultado))
  .catch((err) => console.log('Error:', err.message))
  .finally(() => console.log('Operación terminada'));

const esperar = (ms, valor) =>
  new Promise((resolve) => setTimeout(() => resolve(valor), ms));

console.time('total');
Promise.all([esperar(2000, 'A'), esperar(1000, 'B'), esperar(1500, 'C')])
  .then((resultados) => {
    console.log(resultados);
    console.timeEnd('total');
  });