const searchBtn = document.getElementById('searchBtn');
const gameInput = document.getElementById('gameInput');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', async () => {
    const gameName = gameInput.value.trim();
    resultsDiv.innerHTML = ""; // Limpa a tela para a nova busca

    // Tratamento de erro: Campo vazio [cite: 34]
    if (gameName === "") {
        resultsDiv.innerHTML = "<p>Digite um jogo!</p>";
        return;
    }

    try {
        // Faz a requisição para a API externa [cite: 18, 19, 28]
        const response = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${gameName}`);
        
        if (!response.ok) throw new Error();

        const data = await response.json();

        // Tratamento de erro: Nenhum resultado encontrado [cite: 34]
        if (data.length === 0) {
            resultsDiv.innerHTML = "<p>Nenhum jogo encontrado</p>";
            return;
        }

        // Exibe até 5 jogos encontrados usando .slice [cite: 29, 37]
        data.slice(0, 5).forEach(game => {
            const gameCard = document.createElement('div');
            gameCard.classList.add('game-card');

            // Exibe: Nome do jogo, Imagem e Preço mais barato [cite: 30, 31]
            gameCard.innerHTML = `
                <h2>${game.external}</h2>
                <img src="${game.thumb}" alt="${game.external}">
                <p>Preço mais barato: $${game.cheapest}</p>
            `;
            resultsDiv.appendChild(gameCard);
        });

    } catch (error) {
        // Tratamento de erro: Erro na requisição [cite: 34]
        resultsDiv.innerHTML = "<p>Erro ao buscar dados</p>";
    }
});