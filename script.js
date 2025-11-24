let cardContainer = document.querySelector(".card-container");
let caixaBusca = document.querySelector("#caixa-busca");
let botaoBusca = document.querySelector("#botao-busca");
let todosOsFilmes = []; // Variável para guardar todos os filmes

// Função assíncrona para buscar e exibir os filmes
async function iniciarBusca() {
    try {
        // 1. Carrega os dados dos filmes do arquivo JSON
        // Se a lista de filmes ainda não foi carregada, busca do JSON
        if (todosOsFilmes.length === 0) {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error('Não foi possível carregar os dados dos filmes.');
            }
            todosOsFilmes = await response.json();
        }

        // 2. Pega o valor digitado no campo de busca e converte para minúsculas
        const termoBusca = document.getElementById('caixa-busca').value.toLowerCase();

        // 3. Filtra a lista de filmes
        const resultados = todosOsFilmes.filter(filme => {
            // Verifica se o nome do filme (em minúsculas) inclui o termo da busca
            return filme.nome.toLowerCase().includes(termoBusca);
        });

        // 4. Exibe os resultados na tela
        exibirResultados(resultados);

    } catch (error) {
        console.error('Erro ao realizar a busca:', error);
        const container = document.querySelector('.card-container');
        container.innerHTML = '<p>Ocorreu um erro ao buscar os filmes. Tente novamente mais tarde.</p>';
    }
}

// Função para exibir os resultados na página
function exibirResultados(resultados) {
    const container = document.querySelector('.card-container');
    
    // Limpa os resultados anteriores
    container.innerHTML = '';

    // Verifica se encontrou algum resultado
    if (resultados.length === 0) {
        container.innerHTML = '<p>Nenhum filme encontrado com este nome.</p>';
        return;
    }

    // Cria e adiciona um card para cada filme encontrado
    resultados.forEach(filme => {
        const card = document.createElement('article');
        card.className = 'card'; // Adiciona a classe para estilização

        const imagemHtml = filme.imagem ? `<img src="${filme.imagem}" alt="Cartaz do filme ${filme.nome}" style="width:100%; max-width:150px; margin-right: 15px;"/>` : '';

        // Define o conteúdo HTML do card com os dados do filme
        card.innerHTML = `
            ${imagemHtml}
            <div><h2>${filme.nome}</h2>
            <p><strong>Ano:</strong> ${filme.data_criacao}</p>
            <p>${filme.descricao}</p>
            <a href="${filme.link_oficial || filme.link}" target="_blank">Assista aqui</a></div>
        `;

        // Adiciona o card criado ao container na página
        container.appendChild(card);
    });
}

// Adiciona um listener para o clique no botão de busca
botaoBusca.addEventListener('click', iniciarBusca);

// Adiciona um listener para a tecla "Enter" no campo de busca
caixaBusca.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        iniciarBusca();
    }
});

// Função para carregar todos os filmes na primeira vez que a página abre
async function carregarFilmesIniciais() {
    await iniciarBusca(); // A busca inicial será com o campo vazio, mostrando tudo
}

carregarFilmesIniciais();
