# Ícones das coleções personalizadas

Coloque aqui os ícones que quiser disponibilizar como opção no "editar coleção".

## Como salvar
- **Formato:** `.svg` de preferência (escala sem perder qualidade e é leve); `.png` também funciona.
- **Nome do arquivo:** minúsculas, sem espaços nem acento — vira o id e o rótulo da opção.
  Ex.: `pokebola.svg`, `pikachu.svg`, `charmander.svg`, `estrela.svg`, `great-ball.svg`.
- Um arquivo por ícone.

## O que acontece depois
1. Rodo `tools/build_icons.js` → gera `masterset/icons/icons.json` (lista) + base64 pra usar no app.
2. A página `masterset/icones.html` mostra todos os ícones disponíveis (galeria pública).
3. O seletor de ícone do app passa a oferecer esses ícones.

## Atribuição
Os ícones gratuitos do Flaticon exigem **crédito ao autor**. Guarde o texto de atribuição que o
Flaticon mostra no download (ex.: "Ícone criado por <autor> - Flaticon") e me mande junto —
coloco os créditos na página-galeria e num rodapé do app, pra ficar dentro da licença.
