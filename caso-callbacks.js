const { empleados, salarios } = require('./datos');

const obtenerEmpleado = (id, callback) => {
  setTimeout(() => {
    const empleado = empleados.find((e) => e.id === id);
    if (!empleado) {
      callback(new Error(`El empleado con id ${id} no existe`), null);
      return;
    }
    callback(null, empleado);
  }, 500);
};

const obtenerSalario = (empleado, callback) => {
  setTimeout(() => {
    const registro = salarios.find((s) => s.idempleado === empleado.id);
    if (!registro) {
      callback(new Error(`El empleado ${empleado.nombre} no tiene salario`), null);
      return;
    }
    callback(null, registro.salario);
  }, 500);
};

obtenerEmpleado(1, (err, empleado) => {
  if (err) return console.log(err.message);
  obtenerSalario(empleado, (err, salario) => {
    if (err) return console.log(err.message);
    console.log(`El empleado ${empleado.nombre} gana ${salario} dólares`);
  });
});