// Função para gerar número aleatório dentro de um intervalo
function gerarNumeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Atualiza os valores dos cards
const views = gerarNumeroAleatorio(5000, 20000);
const comments = gerarNumeroAleatorio(500, 3000);
const likes = gerarNumeroAleatorio(1000, 10000);

document.getElementById("views").textContent = views.toLocaleString("pt-BR");
document.getElementById("comments").textContent = comments.toLocaleString("pt-BR");
document.getElementById("likes").textContent = likes.toLocaleString("pt-BR");

// Gera dados aleatórios para o gráfico
const dadosEngajamento = Array.from({ length: 7 }, () => gerarNumeroAleatorio(100, 600));

// Cria o gráfico com Chart.js
const ctx = document.getElementById("engajamentoChart").getContext("2d");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
    datasets: [{
      label: "Engajamento",
      data: dadosEngajamento,
      borderColor: "#00ffcc",
      backgroundColor: "rgba(0, 255, 204, 0.2)",
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  }
});
