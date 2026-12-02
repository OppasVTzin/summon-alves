export const playerConfig = {
  name: "Alves",
  className: "Gamer / Adventurer",
  discord: {
    username: "licaao_51067",
    url: "https://discord.com/app"
  },
  status: [
    { label: "Experiência", value: "Gaming" },
    { label: "Classe", value: "Adventurer" },
    { label: "Especialidade", value: "RPG e Multiplayer" },
    { label: "Habilidade passiva", value: "Nunca recusar uma boa partida." },
    { label: "Alinhamento", value: "A definir" }
  ],
  inventory: [
    {
      category: "Tabletop RPG",
      icon: "icon-dice",
      items: [
        { name: "A cadeira vazia", detail: "Um lugar à mesa para quem quiser conversar sobre uma próxima sessão de RPG." },
        { name: "O mapa em branco", detail: "Uma ideia de campanha pode começar com uma mensagem. Conte o que gostaria de jogar." },
        { name: "Dados por rolar", detail: "Traga uma proposta de sistema, cenário ou aventura para combinar." }
      ]
    },
    {
      category: "Online Games",
      icon: "icon-sword",
      items: [
        { name: "Convite para o grupo", detail: "Procurando companhia para uma partida online? Abra uma conversa e combine os detalhes." },
        { name: "Uma nova partida", detail: "Use este espaço para sugerir um jogo ou perguntar o que está em andamento." },
        { name: "Missão cooperativa", detail: "Uma aventura em equipe começa quando alguém chama para jogar." }
      ]
    },
    {
      category: "Gaming Universe",
      icon: "icon-shield",
      items: [
        { name: "Encontro no saguão", detail: "Um convite aberto para falar de jogos, histórias ou qualquer outro assunto." },
        { name: "Arquivo de aventuras", detail: "Compartilhe uma recomendação, uma lembrança ou uma ideia de jogo." },
        { name: "Próximo capítulo", detail: "O tema fica por sua conta — escolha uma missão e comece a conversa." }
      ]
    }
  ]
};
