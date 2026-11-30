/* Cloudflare Worker — proxy enxuto só para api.pokemontcg.io
 * Serve para quando a rede (filtro corporativo) bloqueia a API no navegador:
 * o Worker roda no domínio *.workers.dev, busca a API do lado do servidor e
 * devolve com CORS liberado. Só aceita destino api.pokemontcg.io (sem virar proxy aberto).
 *
 * ---------- COMO PUBLICAR (1 vez, grátis) ----------
 * Opção A — painel (sem instalar nada):
 *   1. Crie conta em https://dash.cloudflare.com  (grátis)
 *   2. Workers & Pages  ->  Create  ->  Create Worker  ->  dê um nome (ex.: pokeproxy)  ->  Deploy
 *   3. Edit code  ->  apague tudo  ->  cole este arquivo  ->  Save and deploy
 *   4. Copie a URL que aparece: https://pokeproxy.SEU-SUBDOMINIO.workers.dev
 *
 * Opção B — linha de comando (se tiver Node):
 *   npm i -g wrangler  ->  wrangler login  ->  wrangler deploy pokeproxy-worker.js --name pokeproxy
 *
 * ---------- COMO LIGAR NO APP ----------
 *   No masterset/index.html, troque:
 *     const PTCG_PROXY='';
 *   por (com a barra e o ?url= no fim):
 *     const PTCG_PROXY='https://pokeproxy.SEU-SUBDOMINIO.workers.dev/?url=';
 *   Commit + push. Pronto: o app tenta direto e, se a rede bloquear, cai no Worker.
 *
 * Obs.: se o seu filtro corporativo bloquear também *.workers.dev, dá para apontar
 * o Worker a um domínio próprio (Custom Domain no painel) — aí o filtro dificilmente pega.
 */
export default {
  async fetch(request, env) {
    const CORS = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    const target = new URL(request.url).searchParams.get('url');
    if (!target) return new Response('falta ?url=', { status: 400, headers: CORS });

    let dest;
    try { dest = new URL(target); } catch (e) { return new Response('url inválida', { status: 400, headers: CORS }); }
    if (dest.hostname !== 'api.pokemontcg.io') {
      return new Response('host não permitido', { status: 403, headers: CORS });
    }

    // X-Api-Key sobe o limite e tira o throttle (IP compartilhado da Cloudflare é throttlado sem chave).
    // Guarde a chave como SECRET do Worker chamado POKE_KEY (não no código, não no navegador).
    const up = { 'Accept': 'application/json' };
    if (env && env.POKE_KEY) up['X-Api-Key'] = env.POKE_KEY;
    try {
      const upstream = await fetch(dest.toString(), { headers: up });
      const body = await upstream.text();
      return new Response(body, {
        status: upstream.status,
        headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' },
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: 'upstream: ' + (e && e.message) }), { status: 502, headers: { ...CORS, 'Content-Type': 'application/json' } });
    }
  },
};
