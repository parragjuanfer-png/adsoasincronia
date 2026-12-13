**parte 1**
# Pregunta 1: ¿Qué se imprime si cambias el 0 por 2000? ¿Cambia el orden?
¿Qué se imprime? Se imprimen exactamente los mismos mensajes en el mismo orden: primero 1. Pido la pizza, luego 3. Mientras tanto, veo televisión y al final 2. La pizza está lista.

¿Cambia el orden? No cambia. La única diferencia es que el mensaje 2 tarda 2 segundos (2000 milisegundos) en aparecer. Como setTimeout envía la tarea a esperar afuera de la pila de llamadas y el event loop solo pasa su función cuando la pila principal queda vacía, el código síncrono (1 y 3) siempre sale antes que el callback del temporizador.
# Pregunta 2: Dos operaciones asíncronas en una aplicación real (ejemplo: app de domicilios) y por qué
Consultar el menú y la disponibilidad de un restaurante: Es una petición hacia un servidor o base de datos que depende de la red y del tiempo de respuesta del backend. Debe ser asíncrona para no congelar la pantalla mientras cargan los platos y el usuario pueda seguir navegando o cambiando de tienda.

Procesar el pago del pedido: La comunicación con la pasarela de pagos o el banco puede tomar unos segundos en responder si el pago fue aprobado o rechazado. Al ser asíncrona, la app muestra un estado de carga sin bloquear la interfaz ni detener el resto de procesos del programa.

## Parte 2

# Pregunta 1: ¿Qué pasa si en dividir quitas el return después de llamar al callback con el error? Pruébalo.
Si se quita el return después de llamar al callback con el error, la ejecución continúa y llama también a callback(null, a / b). Esto hace que el callback se ejecute dos veces para la misma operación, primero con el error y luego con un resultado no válido.

# Pregunta 2: ¿Por qué conviene que el error sea el primer parámetro y no el segundo?
Porque permite revisar primero if (err) y detener el flujo antes de intentar usar o leer el valor del resultado, evitando errores o datos incompletos.

## Parte 3

# Pregunta 1: En el ejemplo de Promise.all, ¿por qué el tiempo total es de unos 2 segundos?
Porque Promise.all lanza todas las promesas al mismo tiempo (en paralelo) y no espera a que termine una para iniciar la siguiente. Como las esperas duran 2000 ms, 1000 ms y 1500 ms, el tiempo total queda determinado por la tarea más lenta (unos 2 segundos) y no por la suma de todas (4.5 segundos).

# Pregunta 2: ¿Qué pasa si en una cadena olvidas el return dentro de un .then()? Escribe un ejemplo y observa qué recibe el siguiente .then().
Si olvidas el return dentro de un .then(), esa función devuelve undefined por defecto, por lo que el siguiente .then() recibe undefined en lugar del valor o promesa esperada.

Ejemplo:
Promise.resolve(5)
  .then((n) => {
    n * 2;
  })
  .then((valor) => {
    console.log('Recibido:', valor);
  });

  ## Parte 4

# Pregunta 1: ¿Por qué console.log(saludar()) no imprime "Hola"?
Porque una función marcada con async siempre devuelve una Promesa, no el valor directo. Al hacer console.log(saludar()) se imprime la promesa (por ejemplo Promise { 'Hola' }); para obtener el texto 'Hola' hay que usar .then() o await.

# Pregunta 2: Tienes que traer el perfil de un usuario y, con su ciudad, el clima de esa ciudad. Además, traer las noticias del día. ¿Qué tareas van en secuencia y cuáles en paralelo?
- En secuencia: primero traer el perfil del usuario y luego, con la ciudad obtenida de ese perfil, consultar el clima de esa ciudad (el clima depende del dato del perfil).
- En paralelo: traer las noticias del día puede ir en paralelo con el perfil del usuario (y con el clima), porque las noticias del día no dependen del perfil ni de la ciudad.

## Caso de estudio: empleados y salarios

# Pregunta 1: En la versión 3, ¿en qué orden salen los tres mensajes? ¿Por qué no esperan uno al otro?
Los tres mensajes salen alrededor de los 1000 ms (1 segundo) en un orden que puede variar o depender de cómo se resuelvan las consultas, porque cada llamada a mostrarInformacion(id) es una función async independiente. Al invocar mostrarInformacion(1), mostrarInformacion(3) y mostrarInformacion(4) seguidas, cada una inicia su propio flujo con await sin pausar las otras llamadas del código principal; solo se pausa internamente cada función async mientras espera sus propias promesas.

# Pregunta 2: Si quisieras que los tres se consultaran en orden, uno después del otro, ¿cómo lo escribirías?
Encadenándolas con .then() o llamándolas con await dentro de una función async:
async function ejecutarEnOrden() {
  await mostrarInformacion(1);
  await mostrarInformacion(3);
  await mostrarInformacion(4);
}
ejecutarEnOrden();

# Pregunta 3: Agrega a los datos una tabla cargos (id, nombre del cargo, idempleado) y una función obtenerCargo. Modifica las tres versiones para mostrar: "El empleado Miguel, Instructor, gana 1000 dólares". ¿En cuál de las tres fue más fácil?
Fue más fácil en async/await (versión 3), porque puedes guardar cada resultado en una variable local (empleado, cargo, salario) dentro del mismo bloque try/catch sin anidar funciones ni depender de variables externas como en las promesas.

## Nivel 1: Callbacks

# Pregunta (Ejercicio 3): Cuenta cuántos niveles de anidamiento y cuántos if (err) tiene tu solución.
- Niveles de anidamiento: 3 callbacks anidados (descargarArchivo -> procesarArchivo -> enviarCorreo).
- Cantidad de if (err): 3 bloques if (err), uno en cada nivel del callback.

## Nivel 2: Promesas

# Pregunta (Ejercicio 4): ¿Cuántos .catch() necesitas para manejar errores de cualquiera de los pasos encadenados?
Solo un .catch() al final de la cadena. Cualquier reject() o excepción lanzada en verificarStock, calcularTotal o en un .then() anterior salta directamente a ese único .catch().

# Pregunta (Ejercicio 5): ¿Qué pasa con Promise.all si falla la consulta de una sola ciudad?
Promise.all es "todo o nada": si una sola promesa se rechaza, toda la promesa de Promise.all se rechaza de inmediato y entra al .catch() con el error de esa ciudad, descartando los resultados de las demás.

## Nivel 3: Async/await

# Pregunta (Ejercicio 7): Marca qué pasos de tu flujo van en secuencia y cuáles en paralelo, y explica por qué.
- Secuencia:
  1. validarUsuario(usuarioId): debe ejecutarse primero para confirmar que el usuario existe y está activo antes de consultar pedidos o facturar.
  2. calcularFactura(pedidos, promo): necesita tanto los pedidos del usuario como la promoción ya resueltos.
  3. enviarConfirmacion(usuario, factura): requiere el total final ya calculado y los datos del usuario.
- Paralelo:
  - obtenerPedidos(usuario.id) y consultarPromociones() se ejecutan juntos con Promise.all una vez validado el usuario, porque ambos dependen del usuario validado pero no dependen entre sí.

  