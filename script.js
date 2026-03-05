const caes = [
    { nome: "Bento", raca: "Golden Retriever", idade: "2 anos", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=300" },
    { nome: "Mel", raca: "Vira-lata", idade: "1 ano", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=300" },
    { nome: "Pipoca", raca: "Poodle", idade: "4 anos", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=300" },
    { nome: "Thor", raca: "Labrador", idade: "3 anos", img: "https://images.unsplash.com/photo-1591768575198-88dac53fbd0a?auto=format&fit=crop&w=300" },
    { nome: "Luna", raca: "Vira-lata", idade: "5 meses", img: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=300" }
];

function exibirCaes(lista) {
    const galeria = document.getElementById('galeria');
    galeria.innerHTML = ""; // Limpa a galeria

    lista.forEach(cao => {
        const card = `
            <div class="card">
                <img src="${cao.img}" alt="${cao.nome}">
                <div class="card-info">
                    <h3>${cao.nome}</h3>
                    <p><strong>Raça:</strong> ${cao.raca}</p>
                    <p><strong>Idade:</strong> ${cao.idade}</p>
                    <button class="btn-adotar" onclick="alert('Obrigado pelo interesse em adotar o ${cao.nome}!')">Quero Adotar</button>
                </div>
            </div>
        `;
        galeria.innerHTML += card;
    });
}

function filtrarCaes() {
    const racaSelecionada = document.getElementById('filtroRaca').value;
    if (racaSelecionada === "todos") {
        exibirCaes(caes);
    } else {
        const filtrados = caes.filter(c => c.raca === racaSelecionada);
        exibirCaes(filtrados);
    }
}

// Inicializa a página carregando todos os cães
exibirCaes(caes);