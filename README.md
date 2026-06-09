# Dossiê de Carreira - Vinícius de Souza Macêdo

Este projeto é um site estático para meu Dossiê de Carreira acadêmico e profissional. Ele foi feito com HTML, CSS e JavaScript puro, com foco em uma apresentação limpa, responsiva e adequada para publicação no GitHub Pages.

O site reúne meu perfil profissional, diagnóstico de desenvolvimento, análise de mercado, metas de carreira, Projeto Integrador, evidências, aprendizados, percurso acadêmico e planejamento pós-faculdade.

Observação: o manual da atividade informa que a plataforma obrigatória é o Google Sites. Este projeto pode ser usado como base visual e textual, mas, se a professora exigir o manual ao pé da letra, o conteúdo deve ser migrado ou recriado no Google Sites.

## Estrutura dos arquivos

- `index.html`: estrutura principal do site e conteúdo das seções.
- `style.css`: estilos visuais, responsividade, cards, timeline e layout.
- `script.js`: configuração do nome do projeto, links dos repositórios, menu mobile e botão de voltar ao topo.
- `README.md`: explicação do projeto e instruções de uso.

## Como rodar localmente

Como o projeto é estático, basta abrir o arquivo `index.html` no navegador.

Também é possível usar a extensão Live Server no VS Code ou qualquer servidor local simples.

## Como editar o nome do Projeto Integrador

O nome temporário usado é:

```js
const PROJECT_NAME = "Licitações para MEIs";
```

Para trocar o nome oficial depois, edite essa constante no arquivo `script.js`.

## Como editar e-mail e currículo

O e-mail pessoal e o link do currículo também ficam no arquivo `script.js`:

```js
const PERSONAL_EMAIL = "macedovinicius670@gmail.com";
const CURRICULUM_URL = "https://docs.google.com/document/d/1Ets95qO_7xFjlXx0yDrSinnm1w2spblSUygAdJTybeo/edit?usp=sharing";
const FIGMA_URL = "https://www.figma.com/proto/ZrRvp8weh4ASUKoE4zaqAz/projeto-5---grupo-7?node-id=46-3843&p=f&t=2y3GeqYfpzHrTBFP-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=46%3A3698";
```

O botão de e-mail mostra o endereço completo. Quando possível, o JavaScript copia o e-mail ao clicar; se o navegador não permitir copiar, o link usa `mailto:`.

## Como editar a foto

A foto usada na página inicial está em:

```text
assets/vinicius-profile-avatar.jpeg
```

Também mantive a imagem original em `assets/vinicius-profile.jpeg`. Para trocar, substitua o arquivo do avatar por outra imagem com o mesmo nome ou edite o `src` da imagem no `index.html`.

## Como editar os links dos repositórios

Os links reais do Projeto Integrador estão centralizados no arquivo `script.js`:

```js
const PROJECT_REPOSITORIES = {
  frontend: "https://github.com/henryzera/front-projeto-integrador.git",
  data: "https://github.com/hailtonneto/CESAR-Engenharia-de-Dados"
};
```

Esses links aparecem na seção "Experimentação Prática" e também nos cards da seção "Evidências e Aprendizados".

O link do Figma do Projeto 5, grupo 7, também aparece na seção "Experimentação Prática" e nos cards de evidências relacionados aos prints do projeto.

## Como substituir imagens e evidências

Na seção "Evidências e Aprendizados", alguns cards têm textos provisórios e links com `#`. Para atualizar:

1. Abra o `index.html`.
2. Procure pelo card que deseja substituir.
3. Troque o texto provisório pelo conteúdo real.
4. Substitua o `href="#"` por um link de arquivo, imagem, documento ou repositório.

Se quiser usar imagens, crie uma pasta como `assets/` e coloque os arquivos dentro dela. Depois, adicione a imagem no card desejado usando:

```html
<img src="assets/nome-da-imagem.png" alt="Descrição da evidência">
```

## Como editar LinkedIn, GitHub e currículo

Os links principais estão no começo do arquivo `index.html`, na seção inicial:

- LinkedIn
- GitHub
- Currículo
- E-mail pessoal

Basta trocar o valor do atributo `href` no HTML ou editar as constantes no `script.js` quando o link estiver centralizado.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie estes arquivos para a branch principal, normalmente `main`.
3. No GitHub, entre em `Settings`.
4. Acesse `Pages`.
5. Em `Build and deployment`, selecione a opção para publicar a partir da branch.
6. Escolha a branch `main` e a pasta `/root`.
7. Salve e aguarde o GitHub gerar o link do site.

Depois da publicação, o GitHub Pages vai fornecer uma URL pública para acessar o dossiê.
