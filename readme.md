# Alves — Character Archive

Landing page estática com uma interface inspirada em menus de RPG medieval. Apresenta Alves, sua ficha, um inventário interativo, missões e uma área para preparar uma mensagem de contato.

## Executar

O projeto não requer dependências nem etapa de build. Como usa módulos JavaScript, sirva os arquivos por HTTP em vez de abrir `index.html` diretamente:

```powershell
cd C:\Users\holam\Downloads\AlvesPage
python -m http.server 8000
```

Acesse <http://localhost:8000>. Encerre o servidor com `Ctrl+C`. O servidor local também permite o uso da área de transferência nos navegadores que exigem um contexto seguro.

## Configuração do jogador

Edite `character.config.js`. As informações de identificação e Discord ficam centralizadas em `playerConfig`:

```js
export const playerConfig = {
  name: "Alves",
  discord: {
    username: "licaao_51067",
    url: "https://discord.com/app"
  }
};
```

O mesmo objeto inclui:

- `className`: classe exibida na seleção.
- `status`: atributos da ficha; cada entrada tem `label` e `value`.
- `inventory`: categorias e itens. Cada categoria tem `category`, `icon` e `items`; cada item tem `name` e `detail`.

Os ícones de inventário correspondem aos símbolos definidos em `index.html` (por exemplo, `icon-dice`, `icon-sword`, `icon-shield` e `icon-scroll`). Edite os dados para alterar o conteúdo; não adicione informações pessoais sem confirmação do jogador.

## Contato pelo Discord

Os botões **Convocar jogador** e **Abrir Discord** abrem `playerConfig.discord.url` em uma nova aba e tentam copiar o username configurado. O username também aparece na tela de contato e pode ser copiado pelo botão **Copiar**.

Na tela de contato, escolha um motivo e escreva uma mensagem. A prévia permanece disponível para copiar com **Copiar mensagem**. O visitante localiza o jogador no Discord e envia a mensagem manualmente; o site não envia mensagens, não usa e-mail e não inventa um ID ou link direto de conversa.

## Navegação

- Use o menu para alternar entre personagem, ficha, inventário e missões.
- No menu principal, use as setas para navegar; `Home` e `End` selecionam a primeira e a última opção.
- `Escape` retorna à seleção de personagem.
- Os itens do inventário podem ser selecionados pelo mouse ou teclado.

## Arquivos

| Arquivo | Finalidade |
| --- | --- |
| `index.html` | Estrutura da página, navegação e símbolos SVG. |
| `styles.css` | Tema visual, animações e layout responsivo. |
| `app.js` | Navegação, renderização e interações. |
| `character.config.js` | Configuração central do jogador, ficha e inventário. |