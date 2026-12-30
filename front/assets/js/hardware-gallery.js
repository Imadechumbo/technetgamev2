(function () {
  function apiUrl(path) {
    if (typeof window.tngApiUrl === 'function') return window.tngApiUrl(path);
    const base = String(window.__TNG_API_BASE__ || 'https://api.technetgame.com.br').replace(/\/$/, '');
    const normalized = path.startsWith('/') ? path : '/' + path;
    return base + normalized;
  }

  // Reviewed exact query associations from the existing TechNetGame image library.
  // Generic photos are explicitly illustrative; no substring matching against model/SKU.
  const LOCAL_IMAGE_RULES = [
    { match: ['NVIDIA RTX PRO 6000 Blackwell GPU workstation', 'nvidia rtx pro 6000'], image: 'article-rtx-pro-6000.jpg', alt: 'Embalagem e placa NVIDIA RTX PRO 6000 Blackwell', exact: true },
    { match: ['nvidia blackwell workstation'], image: 'article-rtx-pro-6000.jpg', alt: 'Exemplo de placa NVIDIA RTX PRO 6000 Blackwell' },
    { match: ['RTX 5090', 'RTX 5090 graphics card'], image: 'hardware-rtx-5090.webp', alt: 'Embalagem e placa ASUS ROG Astral GeForce RTX 5090', exact: true },
    { match: ['AMD Ryzen Intel CPU processor motherboard', 'amd ryzen intel core'], image: 'article-ryzen-vs-intel.jpg', alt: 'Ilustração Intel e AMD; não é benchmark de desempenho' },
    { match: ['Steam Deck OLED valve handheld gaming 2026', 'steam deck linux gaming'], image: 'article-steam-deck.jpg', alt: 'Portátil Steam Deck; versão específica não confirmada pela imagem' },
    { match: ['CPU para RTX 5070 Ti', 'CPU para placas fortes', 'gaming cpu high performance'], image: 'hardware-cpu-placas-fortes.jpg', alt: 'Exemplo de PC gamer e embalagem Intel Core i9; não é prova de compatibilidade' },
    { match: ['DDR5 memory kit gaming PC', 'DDR5 para jogos', 'ram ddr5 ia'], image: 'hardware-ram-2026.jpg', alt: 'Exemplo de módulos Kingston Fury Beast DDR5' },
    { match: ['GPU para 1440p'], image: 'hardware-rtx-5060ti-rx-9060xt-arc-b580.jpg', alt: 'Embalagem GeForce RTX 5060; não é teste de desempenho em 1440p' },
    { match: ['Memória e SSD', 'SSD NVMe Gen4'], image: 'hardware-memoria-ssd.jpg', alt: 'Ilustração de módulos de memória e SSD; geração não confirmada' },
    { match: ['Notebook gamer', 'notebook gamer high performance'], image: 'hardware-notebook-gamer.jpg', alt: 'Exemplo de notebook gamer ASUS ROG Strix' },
    { match: ['ssd nvme ps5', 'ssd ps5 compatible'], image: 'hardware-ssd-nvme-ps5.webp', alt: 'Exemplo de SSD WD_BLACK SN850P para PS5, não SN850X' }
  ];

  function normalizeText(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  function resolveLocalImage(query) {
    const normalized = normalizeText(query);
    const rule = LOCAL_IMAGE_RULES.find(entry => entry.match.some(term => normalized === normalizeText(term)));
    if (!rule) return null;
    return {
      image: 'assets/img/' + rule.image,
      alt: rule.alt,
      label: rule.exact ? 'Imagem do acervo — produto identificado' : 'Imagem ilustrativa'
    };
  }

  function verifiedProviderImage(data, query) {
    // Dormant until a provider explicitly returns proof bound to the requested subject.
    // Existing arbitrary URL/stock responses do not satisfy this contract.
    if (data?.ok !== true || data?.subjectVerified !== true ||
        normalizeText(data.subject) !== normalizeText(query) ||
        typeof data.source !== 'string' || !data.source.trim() ||
        typeof data.sourceUrl !== 'string' || typeof data.image !== 'string') return null;
    try {
      for (const raw of [data.sourceUrl, data.image]) {
        const url = new URL(raw);
        if (url.protocol !== 'https:' || url.username || url.password) return null;
      }
    } catch { return null; }
    return { image: data.image, alt: query, label: 'Imagem verificada — fonte: ' + data.source };
  }

  function imageNode(media, query, className = '') {
    if (!media) {
      const note = document.createElement('p');
      note.className = 'hardware-gallery-caption';
      note.textContent = 'Imagem não verificada';
      return note;
    }
    const img = document.createElement('img');
    if (className) img.className = className;
    img.alt = media.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = media.image;
    img.addEventListener('error', () => {
      const note = document.createElement('p');
      note.className = 'hardware-gallery-caption';
      note.textContent = 'Imagem não verificada';
      img.replaceWith(note);
    }, { once: true });
    return img;
  }

  function mediaLabel(media) {
    if (!media) return null;
    const label = document.createElement('small');
    label.className = 'hardware-gallery-description';
    label.style.display = 'block';
    label.textContent = media.label;
    return label;
  }

  function parseItems(raw) {
    return String(raw || '')
      .split('|')
      .map(v => v.trim())
      .filter(Boolean)
      .map((entry) => {
        const parts = entry.split('::').map(v => v.trim());
        return {
          title: parts[0] || '',
          description: parts[1] || '',
          link: parts[2] || ''
        };
      })
      .filter(item => item.title);
  }

  function buildGridCard(item, image) {
    const article = document.createElement('article');
    article.className = 'hardware-gallery-card';

    const wrapper = item.link ? document.createElement('a') : document.createElement('div');
    wrapper.className = 'hardware-gallery-card-link';
    if (item.link) {
      wrapper.href = item.link;
      wrapper.rel = 'noopener';
    }

    const img = imageNode(image, item.title, 'hardware-gallery-image');

    const caption = document.createElement('div');
    caption.className = 'hardware-gallery-caption';
    caption.textContent = item.title;
    const label = mediaLabel(image);
    if (label) {
      caption.appendChild(label);
      img.addEventListener('error', () => label.remove(), { once: true });
    }

    if (item.description) {
      const desc = document.createElement('p');
      desc.className = 'hardware-gallery-description';
      desc.textContent = item.description;
      caption.appendChild(desc);
    }

    wrapper.appendChild(img);
    wrapper.appendChild(caption);
    article.appendChild(wrapper);
    return article;
  }

  function buildStoryCard(item, image) {
    const article = document.createElement('article');
    article.className = 'hardware-story-card';

    const media = document.createElement(item.link ? 'a' : 'div');
    media.className = 'hardware-story-media';
    if (item.link) {
      media.href = item.link;
      media.rel = 'noopener';
    }

    const img = imageNode(image, item.title);
    media.appendChild(img);
    const label = mediaLabel(image);
    if (label) img.addEventListener('error', () => label.remove(), { once: true });

    const copy = document.createElement('div');
    copy.className = 'hardware-story-copy';

    const title = document.createElement('h3');
    title.textContent = item.title;
    copy.appendChild(title);
    if (label) copy.appendChild(label);

    if (item.description) {
      const desc = document.createElement('p');
      desc.textContent = item.description;
      copy.appendChild(desc);
    }

    if (item.link) {
      const link = document.createElement('a');
      link.className = 'hardware-story-link';
      link.href = item.link;
      link.rel = 'noopener';
      link.textContent = 'Abrir conteúdo';
      copy.appendChild(link);
    }

    article.appendChild(media);
    article.appendChild(copy);
    return article;
  }

  async function fetchImage(query, endpointType) {
    const localImage = resolveLocalImage(query);
    if (localImage) return localImage;

    if (window.RUNTIME_CONFIG?.HARDWARE_MEDIA_API_AVAILABLE !== true) return null;

    const cleanQuery = encodeURIComponent(String(query || '').trim());
    const path = endpointType === 'game'
      ? '/api/media/game-image?title=' + cleanQuery
      : '/api/media/hardware-image?q=' + cleanQuery;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(apiUrl(path), {
        method: 'GET', headers: { 'Accept': 'application/json' }, mode: 'cors', signal: controller.signal
      });
      if (!res.ok) return null;
      return verifiedProviderImage(await res.json(), query);
    } catch { return null; }
    finally { clearTimeout(timeout); }
  }

  async function hydrateGallery(section) {
    const items = parseItems(section.getAttribute('data-items'));
    if (!items.length) return;

    const layout = section.getAttribute('data-layout') || 'grid';
    const endpointType = section.getAttribute('data-endpoint') || 'hardware';

    const grid = document.createElement('div');
    grid.className = layout === 'stack' ? 'hardware-story-list' : 'hardware-gallery-grid';
    section.appendChild(grid);

    const nodes = await Promise.all(items.map(async (item) => {
      const image = await fetchImage(item.title, endpointType);
      return layout === 'stack' ? buildStoryCard(item, image) : buildGridCard(item, image);
    }));

    nodes.forEach((node) => grid.appendChild(node));
  }

  async function hydrateInlineImages() {
    const images = Array.from(document.querySelectorAll('img[data-hardware-query]'));
    await Promise.all(images.map(async (img) => {
      const query = img.getAttribute('data-hardware-query');
      if (!query) return;
      const image = await fetchImage(query, 'hardware');
      if (!image) {
        img.replaceWith(imageNode(null, query));
        return;
      }
      img.alt = image.alt;
      img.src = image.image;
      const label = mediaLabel(image);
      if (label) img.insertAdjacentElement('afterend', label);
      img.addEventListener('error', () => {
        if (label) label.remove();
        img.replaceWith(imageNode(null, query));
      }, { once: true });
    }));
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.js-hardware-gallery').forEach((section) => {
      hydrateGallery(section);
    });
    setTimeout(hydrateInlineImages, 100);
  });
})();
