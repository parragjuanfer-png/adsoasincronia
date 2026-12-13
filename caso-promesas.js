const { empleados, salarios } = require('./datos');

const obtenerEmpleado = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const empleado = empleados.find((e) => e.id === id);
      if (!empleado) {
        reject(new Error(`El empleado con id ${id} no existe`));
      } else {
        resolve(empleado);
      }
    }, 500);
  });

const obtenerSalario = (empleado) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const registro = salarios.find((s) => s.idempleado === empleado.id);
      if (!registro) {
        reject(new Error(`El empleado ${empleado.nombre} no tiene salario`));
      } else {
        resolve(registro.salario);
      }
    }, 500);
  });

let empleadoEncontrado;

obtenerEmpleado(1)
  .then((empleado) => {
    empleadoEncontrado = empleado;
    return obtenerSalario(empleado);
  })
  .then((salario) => {
    console.log(`El empleado ${empleadoEncontrado.nombre} gana ${salario} dólares`);
  })
  .catch((err) => console.log(err.message));