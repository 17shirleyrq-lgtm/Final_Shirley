const btnCalc = document.getElementById("btnCalc");

btnCalc.addEventListener("click", function () {
  const baseOrigen = parseInt(document.getElementById("baseOrigen").value);
  const numero = document.getElementById("numero").value.trim();
  const baseDestino = parseInt(document.getElementById("baseDestino").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(baseOrigen) || isNaN(baseDestino)) {
    resultado.value = "Error: ingresa las bases";
    return;
  }

  if (baseOrigen < 2 || baseOrigen > 36 || baseDestino < 2 || baseDestino > 36) {
    resultado.value = "Error: base entre 2 y 36";
    return;
  }

  if (numero === "") {
    resultado.value = "Error: ingresa un número";
    return;
  }

  const decimal = parseInt(numero, baseOrigen);

  if (isNaN(decimal)) {
    resultado.value = "Error: número inválido";
    return;
  }

  resultado.value = decimal.toString(baseDestino).toUpperCase();
});