const catalogo = {
  laptop: { precio: 1200, stock: 4 },
  mouse: { precio: 25, stock: 0 },
  teclado: { precio: 60, stock: 10 },
};

function verificarStock(producto, cantidad) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const item = catalogo[producto];
      if (!item) {
        reject(new Error(`El producto "${producto}" no existe`));
        return;
      }
      if (item.stock < cantidad) {
        reject(
          new Error(
            `Stock insuficiente para "${producto}" (disponibles: ${item.stock})`
          )
        );
        return;
      }
      resolve({ producto, cantidad, precioUnitario: item.precio });
    }, 1000);
  });
}

function calcularTotal(detalle) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const total = detalle.cantidad * detalle.precioUnitario;
      resolve({ ...detalle, total });
    }, 500);
  });
}

verificarStock('laptop', 2)
  .then((detalle) => calcularTotal(detalle))
  .then((compra) => {
    console.log(
      `Compra exitosa: ${compra.cantidad} x ${compra.producto} = $${compra.total}`
    );
  })
  .catch((err) => {
    console.log('Error:', err.message);
  });

verificarStock('mouse', 1)
  .then((detalle) => calcularTotal(detalle))
  .then((compra) => {
    console.log(
      `Compra exitosa: ${compra.cantidad} x ${compra.producto} = $${compra.total}`
    );
  })
  .catch((err) => {
    console.log('Error:', err.message);
  });