document.getElementById("miBoton").onclick = function() {//Seleccion de elementos
  const nombre = document.getElementById("nombreInput").value;//Con esto se captura el nombre
  const mensaje = document.getElementById("mensaje");//Con esto se selecciona el elemento para el mensaje
//Condición: observar si la variable nombre tiene algun valor
  if (nombre) {//Si hay nombre se muestra el siguiente saludo: "Hola+nombre+disfruta y aprende mucho!!!""
    mensaje.innerText = "¡Hola, " + nombre + ", disfruta y aprende mucho!!!!";
  } else {//Si no hay nombre se muestra un mensaje para pedir al usuario que ingrese su nombre: "Por favor, ingrese su noombre"
    mensaje.innerText = "Por favor, ingresa tu nombre.";
  }
};

// Variable para contar los segundos que pasan
let segundos = 0;
// Función para actualizar el temporizador
function actualizarTemporizador() {
    segundos++;
    document.getElementById("temporizador").innerText = segundos;
}
// Con esto se inicia el temporizador
setInterval(actualizarTemporizador, 1000);
