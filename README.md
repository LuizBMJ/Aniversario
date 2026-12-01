# Aniversário

Site de feliz aniversário: a pessoa aperta um botão vermelho 10 vezes, toca um áudio e aparece uma carta sobre um fundo preto sólido.

## Rodar

```bash
npm install
npm run dev
```

## Personalizar

Quase tudo fica em `src/config.js`:

- **Textos da carta:** nome, parágrafos, assinatura.
- **Textos durante os cliques:** títulos e dicas de cada etapa.
- **Quantidade de cliques:** `clicksRequired`.
- **Áudio:** coloque o arquivo em `public/audio/parabens.mp3` (ou mude `audioSrc`).
- **Som de clique:** `clickSound: true | false`.
- **Botão:** é só uma imagem. Substitua `public/img/botao.png` pelo seu PNG (ou mude `buttonImage`). A cada clique ela balança de um lado pro outro.

## Estrutura

```
src/
  App.jsx                    fases: botão -> final -> carta
  config.js                  textos e opções
  components/
    PressButton.jsx / .css   botão (imagem PNG que balança)
    Letter.jsx / .css        carta
    Confetti.jsx             confete da carta
  lib/sfx.js                 som de clique (Web Audio)
```

## Observações

- O áudio só pode tocar depois de um toque do usuário (regra dos navegadores). Por isso ele toca no 10º clique, e não ao abrir a página.
- Respeita "reduzir movimento" do sistema (animações bem mais calmas).
- Publicação: `npm run build` gera a pasta `dist/`, que pode ir para Vercel, Netlify ou GitHub Pages.
