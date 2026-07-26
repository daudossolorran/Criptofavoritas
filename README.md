# 🪙 Painel de Criptomoedas Favoritas

Um painel simples e direto para acompanhar o preço das criptomoedas que **você** escolheu seguir.

Nada de listar as 100 maiores moedas do mercado e te fazer caçar as suas no meio. Aqui você busca a moeda, adiciona à sua lista, e ela fica lá — com preço atual e variação das últimas 24h. Suas escolhas ficam salvas no navegador, então da próxima vez que abrir, tudo continua no lugar.

Feito com React + Vite + Tailwind, consumindo a API pública da [CoinGecko](https://www.coingecko.com/).

---

## ✨ O que dá pra fazer

- **Buscar qualquer moeda** pelo nome — a busca consulta a base da CoinGecko e mostra os 5 resultados mais relevantes
- **Adicionar às favoritas** com um clique
- **Ver preço em dólar e variação de 24h**, com verde pra alta e vermelho pra queda
- **Remover** o que não interessa mais
- **Continuar de onde parou** — a lista fica salva no `localStorage`, sobrevive a fechar o navegador

Na primeira vez que você abre, o painel já vem com Bitcoin, Ethereum e Solana pra não começar vazio.

---

## 🚀 Rodando o projeto

Você vai precisar do [Node.js](https://nodejs.org/) instalado (versão 20.19 ou superior — se estiver na dúvida, instale a LTS mais recente).

```bash
# 1. Clone o repositório
git clone https://github.com/daudossolorran/painel-criptomoedas-favoritas.git
cd painel-criptomoedas-favoritas

# 2. Instale as dependências
npm install

# 3. Rode em modo de desenvolvimento
npm run dev
```

Pronto. O Vite vai imprimir um endereço no terminal (normalmente `http://localhost:5173`) — abra no navegador.

Não precisa de chave de API, arquivo `.env`, nem cadastro em lugar nenhum. A CoinGecko tem um plano gratuito que funciona sem autenticação.

### Outros comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor local com hot reload |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Serve o build de produção pra você conferir antes de publicar |
| `npm run lint` | Roda o [Oxlint](https://oxc.rs/) pra pegar erros e código morto |

---

## 🗂️ Como o projeto está organizado

```
src/
├── main.jsx              # Ponto de entrada — monta o React na página
├── App.jsx               # Layout geral: cabeçalho + área de conteúdo
├── index.css             # Importa o Tailwind
├── App.css               # Estilos extras (o grosso está nas classes do Tailwind)
│
├── components/
│   ├── CoinList.jsx      # Orquestra tudo: junta os hooks e monta a tela
│   ├── SearchBar.jsx     # Campo de busca + resultados da CoinGecko
│   └── CoinCard.jsx      # O cartão de cada moeda (ícone, preço, variação, botão remover)
│
└── hooks/
    ├── useFavorites.js   # Gerencia a lista de favoritas e salva no localStorage
    └── useCoins.js       # Busca os dados de mercado das moedas favoritas
```

### A ideia por trás da arquitetura

O projeto separa **"quais moedas eu sigo"** de **"quanto elas valem agora"**. São dois problemas diferentes e cada um tem o seu hook.

**`useFavorites`** cuida só da lista de IDs (`["bitcoin", "ethereum", ...]`). Ele lê do `localStorage` na primeira renderização e, sempre que a lista muda, grava de volta. É a memória do app.

**`useCoins`** recebe essa lista e vai buscar os dados de mercado na API. Duas decisões importantes aqui:

- Se a lista estiver vazia, ele **nem chama a API** — não faz sentido pedir dados de nada.
- Ele usa uma flag `cancelled` na limpeza do `useEffect`. Isso resolve um problema clássico: se você adicionar duas moedas rapidinho, a primeira requisição pode responder *depois* da segunda e sobrescrever o resultado mais novo com dados velhos. A flag garante que só a resposta mais recente chega ao estado.

**`CoinList`** é quem costura as duas coisas e decide o que mostrar: carregando, erro, lista vazia, ou os cartões.

**`CoinCard`** é puro visual — recebe uma moeda e desenha. Ele trata o caso de a API devolver `null` no preço ou na variação (acontece com moedas pouco negociadas) mostrando um traço em vez de quebrar a tela.

---

## 🌐 Sobre a API

O projeto usa dois endpoints públicos da CoinGecko:

| Endpoint | Pra quê |
| --- | --- |
| `/api/v3/search` | Buscar moedas pelo nome digitado |
| `/api/v3/coins/markets` | Pegar preço, ícone e variação de 24h das favoritas |

**Vale saber:** o plano gratuito tem limite de requisições por minuto. Se você ficar buscando muito rápido, a API pode responder com erro `429` por alguns instantes. Não é bug do app — é só esperar um pouco.

---

## 🛠️ Ideias pra continuar

Coisas que fariam sentido como próximo passo:

- [ ] Atualizar os preços automaticamente a cada X segundos
- [ ] Mostrar o gráfico de 7 dias (a API já devolve os dados em `sparkline`, só falta desenhar)
- [ ] Permitir escolher a moeda de referência (BRL, EUR) em vez de fixar em dólar
- [ ] Tratar erro na busca do `SearchBar` — hoje se a API falhar ali, o erro passa em silêncio
- [ ] Reordenar as favoritas arrastando

---

## 📄 Licença

Projeto pessoal e de estudo. Use, copie e modifique à vontade.
