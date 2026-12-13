const esperar = (ms, fn) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(fn());
      } catch (err) {
        reject(err);
      }
    }, ms);
  });

const usuarios = {
  1: { id: 1, nombre: 'Laura', activo: true },
  2: { id: 2, nombre: 'Carlos', activo: false },
};

const pedidosPendientes = {
  1: [
    { producto: 'Café molido', precio: 18000, cantidad: 2 },
    { producto: 'Filtro de tela', precio: 9000, cantidad: 1 },
  ],
};

function validarUsuario(id) {
  return esperar(600, () => {
    const usuario = usuarios[id];
    if (!usuario) {
      throw new Error(`Usuario ${id} no encontrado`);
    }
    if (!usuario.activo) {
      throw new Error(`El usuario ${usuario.nombre} está inactivo`);
    }
    return usuario;
  });
}

function obtenerPedidos(usuarioId) {
  return esperar(700, () => pedidosPendientes[usuarioId] || []);
}

function consultarPromociones() {
  return esperar(800, () => ({ descuentoPorcentaje: 10 }));
}

function calcularFactura(pedidos, promo) {
  return esperar(500, () => {
    const subtotal = pedidos.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );
    const descuento = (subtotal * promo.descuentoPorcentaje) / 100;
    return {
      subtotal,
      descuento,
      total: subtotal - descuento,
    };
  });
}

function enviarConfirmacion(usuario, factura) {
  return esperar(600, () => {
    return `Confirmación enviada a ${usuario.nombre}. Total a pagar: $${factura.total}`;
  });
}

async function procesarPedido(usuarioId) {
  try {
    const usuario = await validarUsuario(usuarioId);
    const [pedidos, promo] = await Promise.all([
      obtenerPedidos(usuario.id),
      consultarPromociones(),
    ]);
    const factura = await calcularFactura(pedidos, promo);
    const mensaje = await enviarConfirmacion(usuario, factura);
    console.log(mensaje);
  } catch (err) {
    console.log('Error al procesar pedido:', err.message);
  }
}

procesarPedido(1);
procesarPedido(2);