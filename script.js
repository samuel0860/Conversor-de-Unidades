function converter() {
  const valor = parseFloat(document.getElementById("valor").value);
  const origem = document.getElementById("origem").value;
  const destino = document.getElementById("destino").value;
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(valor)) {
    resultadoDiv.textContent = "Por favor, insira um valor válido.";
    return;
  }

  let resultado;

  // Conversões de distância
  if (origem === "km" && destino === "milhas") {
    resultado = `${valor} km é igual a ${(valor * 0.621371).toFixed(
      2
    )} milhas.`;
  } else if (origem === "milhas" && destino === "km") {
    resultado = `${valor} milhas é igual a ${(valor / 0.621371).toFixed(
      2
    )} km.`;

    // Conversões de temperatura
  } else if (origem === "celsius" && destino === "fahrenheit") {
    resultado = `${valor} °C é igual a ${((valor * 9) / 5 + 32).toFixed(
      2
    )} °F.`;
  } else if (origem === "fahrenheit" && destino === "celsius") {
    resultado = `${valor} °F é igual a ${(((valor - 32) * 5) / 9).toFixed(
      2
    )} °C.`;
  } else {
    resultado = "Conversão não suportada ou unidades iguais.";
  }

  resultadoDiv.textContent = resultado;
}
