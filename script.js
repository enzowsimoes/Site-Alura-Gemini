let cardContainer = document.querySelector("main"); // O container dos cards é o <main>
let dados = [];
const campoBusca = document.querySelector("header div input");
const botaoBusca = document.querySelector("#botao-busca");

async function carregarFilmes() {
    try {
        const resposta = await fetch("data.json");
        if (!resposta.ok) {
            throw new Error(`Erro ao carregar o arquivo: ${resposta.statusText}`);
        }
        dados = await resposta.json();
        renderizarCards(dados); // Se comentar não exibira os filmes ao carregar a página
    } catch (error) {
        console.error("Falha na busca de dados:", error);
        cardContainer.innerHTML = `<p>Não foi possível carregar os filmes. Tente novamente mais tarde.</p>`;
    }
}

function renderizarCards(filmes) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores

    if (filmes.length === 0) {
        cardContainer.innerHTML = `<p>Nenhum filme encontrado com o termo pesquisado.</p>`;
        return;
    }

    for (let filme of filmes) {
        let article = document.createElement("article");
        article.innerHTML = `
            <h2>${filme.nome}</h2>
            <p><strong>Ano:</strong> ${filme.ano}</p>
            <p><strong>Tema:</strong> ${filme.tema}</p>
            <p>${filme.descricao}</p>
            <p><strong>Tags:</strong> ${filme.tags}</p>
            <a href="${filme.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}

function buscarFilmes() {
    const termoBusca = campoBusca.value.toLowerCase();
    const filmesFiltrados = dados.filter(filme => 
        (filme.nome && filme.nome.toLowerCase().includes(termoBusca)) ||
        (filme.tema && filme.tema.toLowerCase().includes(termoBusca)) ||
        (filme.descricao && filme.descricao.toLowerCase().includes(termoBusca)) ||
        (filme.tags && filme.tags.some(tag => tag.toLowerCase().includes(termoBusca)))
    );
    renderizarCards(filmesFiltrados);
}

botaoBusca.addEventListener("click", buscarFilmes);

document.addEventListener("DOMContentLoaded", carregarFilmes);