function pesquisar() {
  const termo = document.getElementById("searchInput").value.trim();
  if (!termo) return;

  const query = encodeURIComponent(termo);
  const searchUrl = `https://www.youtube.com/results?search_query=${query}`;

  // Abre a página de resultados do YouTube em uma nova aba
  window.open(searchUrl, "_blank");
}


function embedVideo() {
  const url = document.getElementById("searchInput").value.trim();
  const videoId = url.split("v=")[1]?.split("&")[0];
  if (!videoId) return;

  document.getElementById("videoContainer").innerHTML = `
    <iframe src="https://www.youtube.com/embed/${videoId}" allowfullscreen></iframe>
  `;
}
