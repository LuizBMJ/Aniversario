// Tudo o que você precisa personalizar fica aqui.

export const CONFIG = {
  // Quantas vezes a pessoa precisa apertar o botão.
  clicksRequired: 10,

  // Áudio que toca quando a carta aparece.
  // Áudio de aniversário disponível em public/audio/.
  audioSrc: '/audio/audio.ogg',
  audioVolume: 0.9,

  // Som curtinho a cada clique (gerado no navegador, não precisa de arquivo).
  clickSound: true,

  // Imagem do botão.
  buttonImage: '/img/cat.jpeg',

  // Textos que mudam conforme os cliques.
  copy: {
    start: {
      line1: 'Tem algo especial',
      line2: 'esperando por você',
      hint: 'Aperte o botão 10 vezes',
    },
    going: {
      line1: 'Isso!',
      line2: 'assim mesmo!',
      hint: 'Não para agora~',
    },
    almost: {
      line1: 'To quase lá,',
      line2: 'faltam só {n}!',
      hint: 'Vou goza~',
    },
    last: {
      line1: 'Mais',
      line2: 'mais!',
      hint: 'Só mais um pouco~',
    },
  },

  // Conteúdo da carta.
  letter: {
    greeting: 'Parabéns,',
    name: 'Rebekinha meu amô',
    paragraphs: [
      'Meu amor, desde que eu te conheci, eu fui o homem mais feliz desse mundo, todo o carinho e amor que vc me dá, eu gosto de cada segundo que a gente passa junto, cada ligação de 10 horas que nós ficamos, mesmo quando a gente joga slap e eu vivo perdendo e vc me zuando sem parar (Mas no xadrez nao conseguiu né). Eu quero que a gente aproveite todos os dias como se fossem os últimos e que nós possamos viver cada momento juntos, eu te amo muito e quero que vc continue sendo essa mulher incrivel que vc ja é. Essa minha carta é muito pouco pro quanto eu quero te presentear ainda, mas espero que ao menos eu possa tirar um pequeno sorriso do teu rosto, e te desejar um feliz aniversário minha princesa, nunca se esqueça de quem você é.',
      'E vou te falar, agora nesse exato momento estamos em ligação as 18:05 antes de eu ir treinar, e você nem sabe o que eu to fazendo, vc só ta gritando JORGINHO BURGUERSSSSS.',
    ],
    closing: 'Com carinho,',
    signature: 'Jorginho Burguers',
  },
}
