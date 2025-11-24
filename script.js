const frases = [
    "Você pertence à tecnologia — e o futuro precisa das suas ideias!",
    "Mulheres transformam o mundo com código, criatividade e coragem.",
    "A tecnologia só é completa quando todos podem participar.",
    "Seu lugar na TI é onde você quiser — continue avançando!",
    "Cada linha de código sua abre caminho para outras meninas.",
    "A inovação nasce da sua curiosidade. Continue explorando!",
    "Não duvide do seu potencial: você é capaz de criar o extraordinário."
];

function gerarFrase() {
    const indice = Math.floor(Math.random() * frases.length);
    const fraseEl = document.getElementById("frase");

    // efeito fade-out antes de mudar a frase
    fraseEl.style.opacity = 0;

    setTimeout(() => {
        fraseEl.textContent = frases[indice];
        fraseEl.style.opacity = 1; // fade-in
    }, 300);
}