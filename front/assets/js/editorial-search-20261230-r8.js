(() => {
  'use strict';
  const TOPICS = {
    tecnologia: {
      mercado: ['Mercado digital', ['mercado', 'indústria', 'big tech']],
      startups: ['Startups e plataformas', ['startup', 'plataformas', 'nuvem']],
      chips: ['Chips e semicondutores', ['chips', 'semicondutores', 'processador']],
      mobile: ['Mobile e dispositivos', ['mobile', 'smartphone', 'android', 'iphone']]
    },
    games: {
      aaa: ['Jogos AAA', ['AAA', 'jogos mais esperados', 'GTA']],
      engines: ['Engines e desenvolvimento', ['engine', 'Godot', 'Unreal', 'desenvolvimento de jogos']],
      esports: ['Esports', ['esports', 'competitivo', 'e-sports']]
    },
    hardware: {
      pc: ['PC e montagem', ['montar PC', 'PC gamer', 'CPU']],
      consoles: ['Consoles e hardware', ['PS5', 'console', 'Xbox']],
      gpu: ['GPUs e placas de vídeo', ['GPU', 'placa de vídeo']],
      setup: ['Setup e upgrades', ['setup', 'periférico', 'upgrade']]
    },
    'ia-dados': {
      generativa: ['IA generativa', ['IA generativa', 'LLM', 'modelo generativo']],
      automacao: ['Automação', ['automação', 'agentes']],
      osint: ['OSINT e fontes abertas', ['OSINT', 'fontes abertas']],
      seguranca: ['IA e segurança', ['segurança IA', 'cibersegurança', 'privacidade']]
    },
    seguranca: {
      ciber: ['Cibersegurança', ['cibersegurança', 'segurança digital']],
      privacidade: ['Privacidade', ['privacidade', 'dados pessoais']],
      fraudes: ['Fraudes e golpes', ['fraude', 'golpe', 'phishing']],
      'boas-praticas': ['Boas práticas', ['boas práticas', 'segurança digital']]
    }
  };
  const normalize = value => String(value || '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const words = value => [...new Set(normalize(value).split(' ').filter(Boolean))];
  const score = (row, query) => {
    const tokens = words(query);
    if (!tokens.length) return 0;
    const title = normalize(row.title);
    const detail = normalize([row.description, ...(row.headings || [])].join(' '));
    if (!tokens.every(token => title.includes(token) || detail.includes(token))) return 0;
    return tokens.reduce((points, token) => points + (title.includes(token) ? 6 : 1), 0);
  };
  const el = (tag, text = '', cls = '') => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  let panel = null;
  let generation = 0;
  let indexPromise;
  function loadIndex() {
    if (!indexPromise) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      indexPromise = fetch('/assets/data/search-index-20261230-r8.json', { signal: controller.signal })
        .then(res => {
          if (!res.ok) throw Error('index-unavailable');
          return res.json();
        }).then(rows => {
          if (!Array.isArray(rows) || !rows.every(row =>
            row && typeof row.title === 'string' && typeof row.url === 'string' &&
            row.url.startsWith('/') && !row.url.startsWith('//') &&
            new URL(row.url, location.origin).origin === location.origin &&
            Array.isArray(row.headings))) throw Error('invalid-index');
          return rows;
        }).catch(error => { indexPromise = undefined; throw error; })
        .finally(() => clearTimeout(timeout));
    }
    return indexPromise;
  }

  async function render() {
    const ticket = ++generation;
    const page = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
    const hash = location.hash.slice(1);
    const query = page === 'tecnologia' ? new URLSearchParams(location.search).get('q') : null;
    if (panel) { panel.remove(); panel = null; }
    const topic = query === null && !document.getElementById(hash) && Object.hasOwn(TOPICS, page) && Object.hasOwn(TOPICS[page], hash) ? TOPICS[page][hash] : null;
    if (query === null && !topic) return;
    const value = query === null ? topic[0] : query.trim().slice(0, 180);
    const terms = query === null ? topic[1] : [value];

    panel = el('section', '', 'section-block container');
    panel.id = topic ? hash : 'resultados-busca';
    panel.setAttribute('aria-labelledby', 'titulo-resultados-acervo');
    panel.style.scrollMarginTop = '1rem';
    const content = el('div', '', 'content-panel');
    const heading = el('h2', topic ? topic[0] + ' — acervo' : 'Resultados da busca');
    heading.id = 'titulo-resultados-acervo';
    heading.tabIndex = -1;
    content.append(heading, el('p', 'Busca no acervo editorial publicado. Resultados por título, descrição e títulos de seções; não é busca ao vivo da internet.'));
    const form = el('form', '', 'contact-form');
    form.method = 'get'; form.action = '/tecnologia';
    const label = el('label', 'Pesquisar no TechNetGame');
    label.htmlFor = 'consulta-acervo';
    const input = el('input');
    input.type = 'search'; input.name = 'q'; input.id = 'consulta-acervo'; input.value = value; input.maxLength = 180;
    const submit = el('button', 'Buscar', 'btn btn-primary'); submit.type = 'submit';
    form.append(label, input, submit); content.append(form);
    const status = el('p', 'Buscando no acervo...');
    status.setAttribute('role', 'status'); content.append(status);
    const list = el('ul', '', 'contact-list'); content.append(list);
    panel.append(content);
    const main = document.querySelector('main');
    if (!main) return;
    main.prepend(panel);
    heading.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });

    if (!words(value).length) { status.textContent = 'Digite um termo para pesquisar.'; return; }
    try {
      const rows = await loadIndex();
      if (ticket !== generation) return;
      const matches = rows.map(row => ({ row, rank: Math.max(...terms.map(term => score(row, term))) }))
        .filter(entry => entry.rank > 0)
        .sort((a, b) => b.rank - a.rank || a.row.title.localeCompare(b.row.title, 'pt-BR'));
      status.textContent = matches.length
        ? `${matches.length} resultado(s) no acervo para “${value}”.`
        : `Nenhum conteúdo do acervo encontrado para “${value}”.`;
      for (const { row } of matches) {
        const item = el('li', '', 'content-panel');
        const link = el('a', row.title, 'text-link-strong'); link.href = row.url;
        const title = el('h3'); title.append(link); item.append(title);
        if (row.description) item.append(el('p', row.description));
        list.append(item);
      }
    } catch (error) {
      if (ticket === generation) status.textContent = 'A busca no acervo está temporariamente indisponível.';
    }
  }
  document.addEventListener('DOMContentLoaded', render);
  window.addEventListener('hashchange', render);
})();
