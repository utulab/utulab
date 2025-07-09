document.getElementById('vocationalTest').addEventListener('submit', function (e) {
  e.preventDefault();

  const form = new FormData(this);
  const values = [...form.values()];
  const counts = {};

  values.forEach(val => {
    counts[val] = (counts[val] || 0) + 1;
  });

  // Detectar el área de interés mayoritaria
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const area = sorted[0][0];

  const resultText = {
    realista: "Área Realista: podrías destacarte en mecánica, electricidad o construcción.",
    investigativo: "Área Investigativa: tenés afinidad por ciencia, tecnología o análisis de datos.",
    artístico: "Área Artística: el diseño, la música o multimedia pueden ser tu camino.",
    social: "Área Social: te interesan profesiones como educación, salud o trabajo comunitario.",
    emprendedor: "Área Emprendedora: te atrae liderar, innovar o trabajar en negocios.",
    convencional: "Área Convencional: te gustan los entornos organizados y administrativos."
  };

  const resultBox = document.getElementById('result');
  resultBox.classList.remove('hidden');
  resultBox.textContent = resultText[area] || "No se pudo determinar un perfil claro.";
});
