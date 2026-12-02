# Alves — Character Archive

Landing page estática com interface inspirada em menus de RPG medieval. A página apresenta o personagem Alves, sua ficha, um inventário interativo, missões e uma área para preparar uma mensagem de contato.

## Executar

Não é necessário instalar dependências nem compilar o projeto. Abra `index.html` em um navegador.

Para testar em um servidor local (recomendado para permitir o acesso à área de transferência), execute no PowerShell:

```powershell
cd C:\Users\holam\Downloads\AlvesPage
python -m http.server 8000
```

Depois, acesse <http://localhost:8000>. Encerre o servidor com `Ctrl+C`.

## Personalizar os dados

Edite `character.config.js` para atualizar os dados apresentados na página:

- `name`, `className` e `discordUsername`: identificação do jogador.
- `status`: atributos exibidos na ficha; cada registro contém `label` e `value`.
- `inventory`: categorias e itens. Cada categoria tem `category`, `icon` e uma lista `items`; cada item contém `name` e `detail`.

Os ícones usados em `icon` correspondem aos símbolos definidos no início de `index.html` (por exemplo, `icon-dice`, `icon-sword`, `icon-shield` e `icon-scroll`). Não adicione informações pessoais sem confirmação do jogador.

## Contato pelo Discord

Na tela **Convocar jogador**, escolha um motivo e escreva uma mensagem. A prévia é atualizada enquanto você digita e **Copiar mensagem** copia o texto preparado. **Abrir Discord** leva ao site oficial; a pessoa visitante deve localizar `licaao_51067` e enviar a mensagem dentro do Discord. O site não envia mensagens nem usa um link de perfil ou convite inventado.

## Navegação

- Use os botões do menu para alternar entre as telas.
- No menu principal, as setas direcionais navegam entre as opções; `Home` e `End` vão para a primeira e a última.
- `Escape` retorna à seleção de personagem.
- Os itens do inventário podem ser selecionados com o mouse ou teclado.

## Arquivos

| Arquivo | Finalidade |
| --- | --- |
| `index.html` | Estrutura da página, navegação e símbolos SVG. |
| `styles.css` | Tema visual, animações e layout responsivo. |
| `app.js` | Navegação, renderização dos dados e interações. |
| `character.config.js` | Dados editáveis do personagem, ficha e inventário. |