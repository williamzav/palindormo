// Asignar eventos a los botones
document.getElementById("btnComprobar").addEventListener("click", verificarPalindromo);
document.getElementById("btnLimpiar").addEventListener("click", limpiar);

function verificarPalindromo() {
  const texto = document.getElementById("texto").value.trim();
  const respuesta = document.getElementById("respuesta");

  if (texto === "") {
    respuesta.textContent = "⚠️ Por favor, escribe una palabra o frase.";
    respuesta.style.color = "gray";
    return;
  }

  // Normalizamos el texto (sin espacios ni signos, todo minúsculas)
  const limpio = texto.toLowerCase().replace(/[^a-z0-9áéíóúüñ]/g, '');
  const invertido = limpio.split('').reverse().join('');

  if (limpio === invertido) {
    respuesta.textContent = `✅ "${texto}" es un palíndromo.`;
    respuesta.style.color = "green";
  } else {
    respuesta.textContent = `❌ "${texto}" no es un palíndromo.`;
    respuesta.style.color = "red";
  }
}

function limpiar() {
  document.getElementById("texto").value = "";
  document.getElementById("respuesta").textContent = "";
}
