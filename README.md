# Us Gugu Awards 2026

Uma votação entre amigos para escolher os destaques dos jogos que cada pessoa jogou em 2026. Valem jogos lançados em qualquer ano, desde que você tenha jogado em 2026.

## Como votar

1. Digite seu nome.
2. Preencha as 10 categorias. Você pode escolher uma das sugestões do The Game Awards ou digitar a sua própria escolha.
3. Clique em **Registrar meu voto**.
4. Clique em **Copiar meu voto** e mande o texto no grupo para ajudar a montar a imagem com as escolhas da galera.

## Categorias

- Jogo do ano
- Melhor Narrativa
- Melhor Direção de Arte
- Melhor Música
- Melhor Performance
- Jogo Impactante
- Melhor Ação/Aventura
- Melhor RPG
- Melhor Adaptação
- Menção Honrosa

## Como rodar localmente

O site foi feito com HTML, CSS e JavaScript. Para rodar, use o comando abaixo na raiz do repositório:

    python3 -m http.server 8000 --directory dist

Depois, abra [localhost:8000](http://localhost:8000) no navegador.

## Como os votos são salvos

O site salva o nome e as escolhas no `localStorage`. Depois do envio, o formulário dá lugar ao resumo do voto, que continua disponível ao recarregar a página.

O bloqueio vale para o mesmo navegador enquanto os dados do site estiverem salvos. Cada participante compartilha seu voto pelo grupo.
