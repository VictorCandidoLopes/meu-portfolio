function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value) / 100;

  if (!peso || !altura || altura <= 0) {
    alert("Por favor, insira valores válidos.");
    return;
  }

  const imc = (peso / (altura * altura)).toFixed(1);
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 24.9) {
    classificacao = "Peso normal";
  } else if (imc < 29.9) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }

  document.getElementById("resultado").innerHTML = `
    <h2>Seu IMC é ${imc}</h2>
    <p>Classificação: <strong>${classificacao}</strong></p>
  `;
}
