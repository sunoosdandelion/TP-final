// Boton 1
let boton1 = document.getElementById("boton1");
let contador1 =document.getElementById("contador1")
// inicializa el contador de clics
var clics1 = 0;

// agrega un evento de clic al botón
boton1.addEventListener("click", function() {

// incrementa el contador de clics
clics1++;
contador1.textContent = clics1 + 'clics';

});

 // Boton 2
let boton2 = document.getElementById("boton2");
let contador2 =document.getElementById("contador2")

var clics2 = 0;

boton2.addEventListener("click", function() {
clics2++;
contador2.textContent = clics2+ "clics";
}); 