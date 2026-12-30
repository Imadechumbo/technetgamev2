
(() => {
  const SITE_URL = 'https://www.technetgame.com.br';
  const DEFAULT_IMAGE = `${SITE_URL}/assets/img/og-cover.png`;
  const ADSENSE_ID = 'ca-pub-4297152752982122';

  const PAGE_DEFAULTS = {
    'index.html': {
      section: 'home',
      title: 'TechNetGame — tecnologia, hardware, IA, segurança e jogos em tempo real',
      description: 'Portal de tecnologia e hardware com cobertura em tempo real sobre IA, chips, jogos, segurança digital e indústria de tecnologia.'
    },
    'tecnologia.html': {
      section: 'technology',
      title: 'Tecnologia | TechNetGame',
      description: 'Mercado, software, chips, cloud, mobile e plataformas com cobertura contínua em PT-BR.'
    },
    'games.html': {
      section: 'games',
      title: 'Games | TechNetGame',
      description: 'AAA, indie, pré-estreias, engines, comunidade e publishing com cobertura editorial em PT-BR.'
    },
    'hardware.html': {
      section: 'hardware',
      title: 'Hardware | TechNetGame',
      description: 'GPUs, CPUs, notebooks, benchmarks, chips e infraestrutura com foco em performance e mercado.'
    },
    'ia-dados.html': {
      section: 'ai',
      title: 'IA e Dados | TechNetGame',
      description: 'Modelos, agentes, plataformas, dados e infraestrutura de IA com cobertura contínua.'
    },
    'seguranca.html': {
      section: 'security',
      title: 'Segurança | TechNetGame',
      description: 'Cibersegurança, privacidade, vulnerabilidades, golpes e boas práticas para acompanhar riscos em tempo real.'
    },
    'sony.html': {
      section: 'sony',
      title: 'PlayStation e Sony | TechNetGame',
      description: 'Cobertura editorial de PlayStation, estúdios Sony, lançamentos e ecossistema.'
    },
    'microsoft.html': {
      section: 'microsoft',
      title: 'Xbox e Microsoft | TechNetGame',
      description: 'Xbox, Game Pass, estúdios Microsoft, cloud gaming e cobertura da indústria.'
    },
    'nintendo.html': {
      section: 'nintendo',
      title: 'Nintendo | TechNetGame',
      description: 'Nintendo, Switch, first-party, lançamentos e bastidores da plataforma em PT-BR.'
    },
    'valve.html': {
      section: 'valve',
      title: 'Valve e PC Gaming | TechNetGame',
      description: 'Valve, Steam, PC gaming e ecossistema competitivo com leitura editorial em português.'
    },
    'steam-news.html': {
      section: 'steam-news',
      title: 'Steam News | TechNetGame',
      description: 'Atualizações, lançamentos, promoções e movimentos do ecossistema Steam.'
    },
    'steamdb.html': {
      section: 'steamdb',
      title: 'SteamDB Radar | TechNetGame',
      description: 'Radar de tendências, movimentações e sinais do ecossistema SteamDB.'
    },
    'steam-charts.html': {
      section: 'steam-charts',
      title: 'Steam Charts | TechNetGame',
      description: 'Leitura editorial sobre audiência, picos de jogadores e movimentações do Steam Charts.'
    },
    'google.html': {
      section: 'google',
      title: 'Google | TechNetGame',
      description: 'Google, Android, Gemini, busca, cloud e infraestrutura com cobertura contínua.'
    },
    'apple.html': {
      section: 'apple',
      title: 'Apple | TechNetGame',
      description: 'Apple, iPhone, Mac, serviços e ecossistema com leitura editorial em PT-BR.'
    },
    'empresas.html': {
      section: 'companies',
      title: 'Empresas | TechNetGame',
      description: 'Mercado, big tech, resultados, infraestrutura e movimentos estratégicos da indústria.'
    },
    'newsletter.html': {
      section: 'newsletter',
      title: 'Newsletter | TechNetGame',
      description: 'Receba o resumo editorial do TechNetGame com destaques de tecnologia, jogos, IA e segurança.'
    },
    'sobre.html': {
      section: 'about',
      title: 'Sobre o TechNetGame',
      description: 'Conheça a proposta editorial, as fontes abertas e a estrutura do portal TechNetGame.'
    },
    'contato.html': {
      section: 'contact',
      title: 'Contato | TechNetGame',
      description: 'Canal de contato, pauta, parceria e comunicação editorial do TechNetGame.'
    },
    'apoiar-projeto.html': {
      section: 'support',
      title: 'Apoiar o projeto | TechNetGame',
      description: 'Apoie o TechNetGame e fortaleça um portal editorial independente focado em tecnologia e jogos.'
    },
    'politica-de-privacidade.html': {
      section: 'privacy',
      title: 'Política de Privacidade | TechNetGame',
      description: 'Saiba como tratamos dados, cookies e privacidade no TechNetGame.'
    },
    'termos-de-uso.html': {
      section: 'terms',
      title: 'Termos de Uso | TechNetGame',
      description: 'Termos de uso e regras gerais de navegação do portal TechNetGame.'
    },
    'automacao-rss-api.html': {
      section: 'automation',
      title: 'Automação RSS e API | TechNetGame',
      description: 'Entenda a base de automação editorial, feeds, cache e API do TechNetGame.'
    },
    'valve-pre-estreias.html': {
      section: 'valve-pre-estreias',
      title: 'Valve e pré-estreias | TechNetGame',
      description: 'Pré-estreias, wishlists, demos e lançamentos relevantes do ecossistema Valve.'
    }
  };

  function pathnameToFile(canonical) {
    const p = new URL(canonical, SITE_URL).pathname.replace(/^\/+|\/+$/g, '');
    if (!p) return 'index.html';
    return p.endsWith('.html') ? p : `${p}.html`;
  }

  function getMetaDescription() {
    const el = document.querySelector('meta[name="description"]');
    return el?.content?.trim() || '';
  }

  function fillMeta(attr, key, value) {
    if (!value || document.head.querySelector(`meta[${attr}="${key}"]`)) return;
    const el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute('content', value);
    document.head.appendChild(el);
  }

  function setJsonLd(id, obj) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(obj);
  }

  function cleanText(value = '') {
    return String(value).replace(/\s+/g, ' ').trim();
  }

  function applySeo() {
    // The page's own static metadata is the canonical publishing record.
    // A feed snapshot describes items shown on a page, not the page itself.
    const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
    const robots = document.head.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
    if (!canonical || /\bnoindex\b/i.test(robots)) return;
    const file = pathnameToFile(canonical);
    const defaults = PAGE_DEFAULTS[file] || {};
    const title = cleanText(document.title || defaults.title || '');
    const description = cleanText(getMetaDescription() || defaults.description || '');
    const image = document.head.querySelector('meta[property="og:image"]')?.getAttribute('content') || DEFAULT_IMAGE;

    if (!document.title) document.title = title;

    fillMeta('name', 'description', description);
    fillMeta('name', 'robots', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    fillMeta('name', 'google-adsense-account', ADSENSE_ID);
    fillMeta('property', 'og:type', file === 'index.html' ? 'website' : 'article');
    fillMeta('property', 'og:site_name', 'TechNetGame');
    fillMeta('property', 'og:locale', 'pt_BR');
    fillMeta('property', 'og:title', title);
    fillMeta('property', 'og:description', description);
    fillMeta('property', 'og:url', canonical);
    fillMeta('property', 'og:image', image);
    fillMeta('property', 'og:image:alt', title);
    fillMeta('name', 'twitter:card', 'summary_large_image');
    fillMeta('name', 'twitter:title', title);
    fillMeta('name', 'twitter:description', description);
    fillMeta('name', 'twitter:image', image);
    fillMeta('name', 'twitter:image:alt', title);
    fillMeta('name', 'twitter:site', '@technetgame');

    // Existing publisher-authored JSON-LD is not duplicated or rewritten.
    if (document.head.querySelector('script[type="application/ld+json"]')) return;

    const org = {
      "@context": "https://schema.org",
      "@type": "NewsMediaOrganization",
      "name": "TechNetGame",
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/assets/img/og-cover.png`
      },
      "sameAs": [SITE_URL]
    };
    setJsonLd('seo-org', org);

    const website = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "TechNetGame",
      "url": SITE_URL,
      "inLanguage": "pt-BR",
      "publisher": {
        "@type": "Organization",
        "name": "TechNetGame"
      }
    };
    setJsonLd('seo-website', website);

    // Only known static collection pages receive a deterministic schema fallback.
    if (!defaults.section) return;
    const pageSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": title,
      "description": description,
      "url": canonical,
      "inLanguage": "pt-BR",
      "isPartOf": {
        "@type": "WebSite",
        "name": "TechNetGame",
        "url": SITE_URL
      },
      "about": defaults.section
    };
    setJsonLd('seo-page', pageSchema);
  }

  document.addEventListener('DOMContentLoaded', applySeo);
})();
