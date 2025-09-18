/* Función para actualizar la hora */

function actualizarTiempo() {
    var fecha = new Date();

    var horas = agregarCero(fecha.getHours());
    var minutos = agregarCero(fecha.getMinutes());
    var segundos = agregarCero(fecha.getSeconds());

    var tiempo = horas + ":" + minutos + ":" + segundos;
    document.getElementById('tiempo').textContent = tiempo;
}

/* Función para agregar un cero inicial a los números menores que 10 */

function agregarCero(numero) {
    if (numero < 10) {
        return "0" + numero;
    }

    return numero;
}

setInterval(actualizarTiempo, 1000) // Ejecuta la funcion "actualizarTiempo" cada segundo
