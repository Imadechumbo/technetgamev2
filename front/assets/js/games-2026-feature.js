document.addEventListener('DOMContentLoaded', async () => {
  const mount = document.querySelector('[data-games-2026-list]');
  if (!mount) return;

  const groups = [
    {
      title: 'Sequências e continuação de franquias AAA',
      intro: 'Grandes marcas, retorno de séries históricas e projetos que devem dominar debate, buscas e vídeos em 2026.',
      items: [
        { rank: 1, title: 'Grand Theft Auto VI', release: '19 de novembro de 2026', platforms: 'PS5 e Xbox Series X/S', summary: 'Vice City volta ao centro da cultura gamer com narrativa criminal moderna, escala absurda e potencial para se tornar o maior lançamento do ciclo.', query: 'Grand Theft Auto VI official trailer Rockstar', official: 'https://www.rockstargames.com/VI/' },
        { rank: 2, title: 'Resident Evil Requiem', release: '27 de fevereiro de 2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'Capcom mistura horror tenso, dupla de protagonistas e atmosfera chuvosa para recolocar Resident Evil no centro da conversa logo no início do ano.', query: 'Resident Evil Requiem official trailer Capcom', official: 'https://www.capcom-games.com/product/en-uk/' },
        { rank: 3, title: 'Final Fantasy VII Remake – Parte 3', release: '2026', platforms: 'PS5, depois PC e outras plataformas', summary: 'O capítulo final da trilogia deve entregar o clímax contra Sephiroth, escopo maior, Highwind e um encerramento de peso para a releitura de FF7.', query: 'Final Fantasy VII Remake Part 3 trailer', official: 'https://www.square-enix-games.com/' },
        { rank: 4, title: 'Assassin’s Creed Codename Hexe', release: 'Final de 2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'Ubisoft promete um Assassin’s Creed mais sombrio, focado em investigação, ocultismo e perseguição em plena caça às bruxas europeia.', query: 'Assassins Creed Codename Hexe trailer Ubisoft', official: 'https://www.ubisoft.com/' },
        { rank: 5, title: 'Nioh 3', release: '6 de fevereiro de 2026', platforms: 'PS5 e PC', summary: 'Team Ninja leva a série para o Bakumatsu, mistura yokais com pólvora e fecha a trilogia em uma Kyoto corrompida e muito mais agressiva.', query: 'Nioh 3 trailer Team Ninja', official: 'https://teamninja-studio.com/' },
        { rank: 6, title: 'Ace Combat 8: Wings of Theve', release: '2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'A franquia de combate aéreo volta com narrativa cinematográfica, dogfights de nova geração e potencial para reacender a base clássica de Ace Combat.', query: 'Ace Combat 8 Wings of Theve trailer', official: 'https://www.bandainamcoent.com/' },
        { rank: 7, title: 'Control: Resonant', release: '2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'Remedy expande Control para Manhattan e aposta em distúrbios paranaturais em escala urbana, aprofundando ainda mais seu universo conectado.', query: 'Control Resonant trailer Remedy', official: 'https://www.remedygames.com/' },
        { rank: 8, title: 'Dragon Quest VII: Reimagined', release: '5 de fevereiro de 2026', platforms: 'PS5, Xbox Series X/S, Switch, Switch 2 e PC', summary: 'Releitura moderna de um RPG gigantesco, agora com visual diorama, sistema de subclasses e centenas de horas de exploração em múltiplas eras.', query: 'Dragon Quest VII Reimagined trailer', official: 'https://www.square-enix-games.com/' }
      ]
    },
    {
      title: 'Novos títulos AAA e grandes franquias inéditas',
      intro: 'Projetos ambiciosos que representam novas apostas de estúdios gigantes, licenças poderosas e nomes com cara de vitrine premium.',
      items: [
        { rank: 9, title: 'Pragmata', release: '24 de abril de 2026', platforms: 'PS5, Xbox Series X/S, PC e Switch 2', summary: 'A Capcom finalmente coloca no calendário seu sci-fi mais misterioso, misturando shooter, puzzle e uma atmosfera de ficção científica bem autoral.', query: 'Pragmata official trailer Capcom', official: 'https://www.capcom-games.com/' },
        { rank: 10, title: 'Marvel’s Wolverine', release: 'Último trimestre de 2026', platforms: 'PS5', summary: 'A Insomniac tem tudo para transformar Wolverine em um dos blockbusters mais violentos e comentados do ano, com combate brutal e apelo massivo.', query: 'Marvel Wolverine trailer Insomniac', official: 'https://www.playstation.com/' },
        { rank: 11, title: 'Marvel Tokon: Fighting Souls', release: '2026', platforms: 'PS5 e PC', summary: 'Marvel + Arc System Works é combinação explosiva: visual afiado, combate 2D estiloso e potencial real de virar novo fenômeno competitivo.', query: 'Marvel Tokon Fighting Souls trailer', official: 'https://www.marvel.com/games' },
        { rank: 12, title: 'Phantom Blade Zero', release: '9 de setembro de 2026', platforms: 'PS5 e PC', summary: 'Um action RPG de estética kung-fu punk que mistura velocidade, dificuldade e direção de arte forte o bastante para virar um dos assuntos do semestre.', query: 'Phantom Blade Zero trailer', official: 'https://www.playstation.com/' },
        { rank: 13, title: 'Saros', release: '30 de abril de 2026', platforms: 'PS5', summary: 'A Housemarque aposta novamente em ação intensa, visual premium e uma pegada arcade moderna que pode repetir o impacto de Returnal.', query: 'Saros trailer Housemarque', official: 'https://www.playstation.com/' },
        { rank: 14, title: '007: First Light', release: '2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'A IO Interactive tem a chance de entregar um Bond jogável com stealth elegante, liberdade de abordagem e assinatura cinematográfica real.', query: '007 First Light trailer IO Interactive', official: 'https://ioi.dk/' },
        { rank: 15, title: 'Diablo IV: Senhor do Ódio', release: '2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'A expansão centrada em Mephisto reforça o endgame, adiciona nova região e mantém Diablo IV vivo na conversa entre temporadas e conteúdo de longo prazo.', query: 'Diablo IV Lord of Hatred trailer', official: 'https://diablo4.blizzard.com/' },
        { rank: 16, title: 'Duskbloods', release: '2026', platforms: 'Switch 2', summary: 'A FromSoftware volta ao gótico com vampirismo, magia de sangue e conflito entre clãs, misturando densidade narrativa e combate visceral.', query: 'Duskbloods trailer FromSoftware', official: 'https://www.fromsoftware.jp/' },
        { rank: 17, title: 'Pokémon Pokopia', release: '2026', platforms: 'Switch 2', summary: 'A promessa é levar a ideia de mundo aberto da franquia para outro patamar, com mais exploração, ecossistemas vivos e salto técnico perceptível.', query: 'Pokemon Pokopia trailer', official: 'https://www.pokemon.com/' },
        { rank: 18, title: 'Assetto Corsa EVO', release: '2026', platforms: 'PC, PS5 e Xbox Series X/S', summary: 'Simulação pura, motor renovado e clima dinâmico colocam EVO como um dos projetos mais relevantes para quem acompanha corrida e eSports.', query: 'Assetto Corsa EVO trailer', official: 'https://assettocorsa.gg/' },
        { rank: 19, title: 'Forza Horizon 6', release: '2026', platforms: 'Xbox Series X/S e PC', summary: 'A Playground pode renovar a fórmula de mundo aberto da série com novo mapa, eventos mais narrativos e outro salto de espetáculo visual.', query: 'Forza Horizon 6 trailer', official: 'https://forza.net/' },
        { rank: 20, title: 'Halo: Campanha Evoluída', release: '2026', platforms: 'Xbox Series X/S e PC', summary: 'Halo tenta recuperar força no single-player com campanha mais guiada, densidade de eventos maior e IA inimiga mais consistente.', query: 'Halo campaign evolved trailer', official: 'https://www.halowaypoint.com/' },
        { rank: 21, title: 'Tomb Raider Legacy of Atlantis', release: '2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'Uma releitura moderna da essência clássica de Lara Croft, agora reconstruída com tecnologia atual e escopo mais alinhado ao gosto contemporâneo.', query: 'Tomb Raider Legacy of Atlantis trailer', official: 'https://www.tombraider.com/' },
        { rank: 22, title: 'Marvel 1943: A Ascensão da Hydra', release: '2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'Capitão América e Pantera Negra em plena Segunda Guerra Mundial fazem deste um dos projetos narrativos mais atraentes do calendário.', query: 'Marvel 1943 Rise of Hydra trailer', official: 'https://www.marvel.com/games' }
      ]
    },
    {
      title: 'Destaques indie e produções AA de 2026',
      intro: 'Projetos com personalidade forte, potencial de surpresa crítica e espaço real para viralizar entre comunidade, criadores e público hardcore.',
      items: [
        { rank: 23, title: 'High On Life 2', release: '13 de fevereiro de 2026', platforms: 'Xbox Series X/S, PC e PS5', summary: 'O FPS cômico quer ampliar o absurdo do original com mais armas falantes, mundos alienígenas bizarros e um humor ainda mais caótico.', query: 'High On Life 2 trailer', official: 'https://www.squanchgames.com/' },
        { rank: 24, title: 'John Carpenter’s Toxic Commando', release: '12 de março de 2026', platforms: 'PS5, Xbox Series X/S e PC', summary: 'Co-op, zumbis, veículos e vibe de filme B transformam Toxic Commando em um dos lançamentos mais divertidos para audiência de ação em grupo.', query: 'John Carpenter Toxic Commando trailer', official: 'https://www.focus-entmt.com/' },
        { rank: 25, title: 'Ontos', release: '2026', platforms: 'PC e consoles modernos', summary: 'A Frictional volta ao terror filosófico com uma experiência de ficção científica e horror psicológico feita para gerar discussão e interpretação.', query: 'Ontos trailer Frictional Games', official: 'https://frictionalgames.com/' },
        { rank: 26, title: 'Highguard', release: '26 de janeiro de 2026', platforms: 'PC, PS5 e Xbox Series X/S', summary: 'Hero shooter de ex-devs de Apex e Titanfall com mobilidade, armas responsivas e potencial claro para conquistar o público competitivo.', query: 'Highguard trailer Wildlight Entertainment', official: 'https://www.wildlight.gg/' }
      ]
    }
  ];

  const LOCAL_REAL_COVERS = {
    'Control: Resonant': 'assets/img/game-control.png',
    'Marvel’s Wolverine': 'assets/img/game-wolverine.png',
    "Marvel's Wolverine": 'assets/img/game-wolverine.png',
    'Saros': 'assets/img/game-saros.png',
    'Resident Evil Requiem': 'assets/img/game-requiem-real.png',
    'Grand Theft Auto VI': 'assets/img/game-gta6-real.jpg',
    'Crimson Desert': 'assets/img/game-crimson-real.jpg',
    'Pragmata': 'assets/img/game-pragmata-real.png',
    'Duskbloods': 'assets/img/game-duskbloods.png',
    'Pokémon Pokopia': 'assets/img/game-pokopia.jpg',
    'Pokemon Pokopia': 'assets/img/game-pokopia.jpg',
    'Assassin’s Creed Codename Hexe': 'assets/img/game-cover-assassin-s-creed-codename-hexe.png'
  };

  const TRUSTED_API_COVER_SOURCES = new Set(['rawg', 'steamgriddb', 'igdb']);

  function isRemoteHttpUrl(value = '') {
    try {
      const url = new URL(String(value));
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function isAllowedLocalRealCover(value = '') {
    return /^assets\/img\/.+\.(?:png|jpe?g|webp)$/i.test(String(value || '').trim());
  }

  function getLocalRealCover(title = '') {
    if (!title) return null;

    const localRealCover =
      LOCAL_REAL_COVERS[title] ||
      LOCAL_REAL_COVERS[title.replace(/’/g, "'")] ||
      LOCAL_REAL_COVERS[title.replace(/'/g, '’')] ||
      null;

    return isAllowedLocalRealCover(localRealCover) ? localRealCover : null;
  }

  function apiCoverImage(data) {
    return data?.selected?.image || data?.image || data?.cover || '';
  }

  function apiCoverSource(data) {
    return data?.selected?.source || data?.source || '';
  }

  function escapeHtml(value = '') {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function portalListKey(value = '') {
    return String(value)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'grupo';
  }

  function detailsUrl(game, context) {
    const firstItemWithImage = Array.isArray(context?.items)
      ? context.items.find((item) => item?.url && item?.image)
      : null;
    const firstItem = Array.isArray(context?.items) ? context.items.find((item) => item?.url) : null;
    return firstItemWithImage?.url || firstItem?.url || game.official || '#';
  }

  function apiUrl(path = '') {
    if (typeof window.tngApiUrl === 'function') {
      return window.tngApiUrl(path);
    }

    const base = String(
      window.RUNTIME_CONFIG?.API_BASE_URL ||
      window.RUNTIME_CONFIG?.API_URL ||
      window.RUNTIME_CONFIG?.API_BASE ||
      'https://api.technetgame.com.br'
    ).replace(/\/$/, '');
    const normalizedPath = String(path || '').startsWith('/') ? String(path || '') : `/${path || ''}`;
    return `${base}${normalizedPath}`;
  }

  function isValidApiCoverPayload(data) {
    const image = apiCoverImage(data);
    const source = apiCoverSource(data);

    return (
      data?.ok === true &&
      Boolean(data?.selected) &&
      (data.selected.titleMatch === true || data.selected.aliasMatch === true) &&
      Boolean(image) &&
      TRUSTED_API_COVER_SOURCES.has(String(source).toLowerCase()) &&
      isRemoteHttpUrl(image)
    );
  }

  function rawgCreditUrl(value) {
    try {
      const u = new URL(value);
      return u.origin === 'https://rawg.io' && !u.username && !u.password && /^\/games\/[a-z0-9-]+$/.test(u.pathname) && !u.search && !u.hash ? u.href : '';
    } catch (_) { return ''; }
  }

  const APPROVED_PRESS = Object.freeze({
  "Ace Combat 8: Wings of Theve": {
    "image": "/assets/img/ace-combat-8-wings-of-theve.webp",
    "url": "https://en.bandainamcoent.eu/ace-combat/ace-combat-8-wings-of-theve/press",
    "assetSha256": "bc1516363551d4d571c22fb285c9e72f8c99f1d5a8d9f7c47af32763b2b8a98c",
    "sourceSha256": "8a2eed80a01e9976211eca49d19d1ee0561e02e9b205fa784cab3580d87a6055",
    "credit": "ACE COMBAT 8: WINGS OF THEVE™ & © Bandai Namco Entertainment Inc. | Material de divulgação: Bandai Namco Entertainment Europe"
  },
  "Ontos": {
    "image": "/assets/img/ontos.webp",
    "url": "https://www.cosmocover.com/fr/newsroom/frictional-games-x-kepler-interactive-le-thriller-sci-fi-ontos-annonce-aux-game-awards-2025/",
    "assetSha256": "13d3a8f047b72a6d2c99eaca64f3c5ddcc943d298aaded163ea144c514cdfc19",
    "sourceSha256": "770e98ea1748efd3a80ef3fa87b110186f6483cca39d7fa215871bfcb48c5683",
    "credit": "ONTOS | Divulgação: Frictional Games / Kepler Interactive, via Cosmocover"
  },
  "John Carpenter’s Toxic Commando": {
    "image": "/assets/img/john-carpenters-toxic-commando.webp",
    "url": "https://www.focus-entmt.com/en/presskits",
    "assetSha256": "3cb84e166ca6893acde09f2bfdd65726f366574a3b17ad9f27492a1cb3503590",
    "sourceSha256": "6484100db863b84513d9a17d12d082e104ab944ae188bbd10a717e067918ab6f",
    "credit": "©2026 John Carpenter’s Toxic Commando | Divulgação: Saber Interactive / Focus Entertainment"
  },
  "Halo: Campanha Evoluída": {
    "image": "/assets/img/halo-campaign-evolved.webp",
    "url": "https://www.halowaypoint.com/pt-br/news/early-access-begins",
    "assetSha256": "faa67e8c50405c481f03c040632111f18fe8dbd6600a54ca40148ab03cc9059a",
    "sourceSha256": "bf59ff92822c14e4e8b072b4c6a495156a96a73fc1c5c5857400c25ac9697f8c",
    "credit": "Halo: Campaign Evolved | Divulgação: Halo Studios / Xbox Game Studios (Microsoft)"
  }
});
  const EDITORIAL_ILLUSTRATIONS = Object.freeze({
  "Final Fantasy VII Remake – Parte 3": {
    "image": "/assets/img/editorial-games/game-editorial-ffvii-parte-3.webp",
    "url": "https://www.square-enix-games.com/en_US/news/final-fantasy-vii-25th-celebration",
    "assetSha256": "2519c2de3069058ecee538f9250b67e29bb28f8d394ad95d9a091304ff311111",
    "sourceSha256": "9324e75ead2d49b996cc21ee2cd7fbda79f0ac9658bee2282bf9872570445315",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Final Fantasy VII Remake – Parte 3 — Trilogia confirmada; símbolo geométrico dos três capítulos, sem sugerir título ou imagem oficial."
  },
  "Nioh 3": {
    "image": "/assets/img/editorial-games/game-editorial-nioh-3.webp",
    "url": "https://www.teamninja-studio.com/nioh3/us/system/",
    "assetSha256": "b84303524932b82d62465d42f9e4a9581ec1c8d4bbe2e754b778239b71a7c040",
    "sourceSha256": "955e8e46e4182aa19132313e9c232f936cf4962f07f7ae36cf5b110bb62bb252",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Nioh 3 — Dois estilos de combate: samurai e ninja; oposição de formas e movimentos, não personagem."
  },
  "Dragon Quest VII: Reimagined": {
    "image": "/assets/img/editorial-games/game-editorial-dragon-quest-vii.webp",
    "url": "https://www.dragonquest.com/dragon-quest-vii-reimagined/en-us/",
    "assetSha256": "471f896e2695621df1583310f2d30d8ae11e61f6896a6b2c5a48f51a391e09ea",
    "sourceSha256": "a1f59d56992580b066355aab1e21a01b7fd524da93e7ad90b07c07ae4d2cc1d1",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Dragon Quest VII: Reimagined — Aventura entre passado e presente, ilhas e visual diorama; mapa abstrato de ilhas fictícias."
  },
  "Marvel Tokon: Fighting Souls": {
    "image": "/assets/img/editorial-games/game-editorial-marvel-tokon.webp",
    "url": "https://www.playstation.com/en-us/games/marvel-tokon-fighting-souls/",
    "assetSha256": "f05ee24e4dd2dbb81a184fa2d7182e62cdb428cd3334372c3519d24ff93ebf1c",
    "sourceSha256": "bcf8135498cdeb0f05d7d7cb4a575a78da7eefead81fbeec12c1f177de6f4067",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Marvel Tokon: Fighting Souls — Luta em equipes 4v4; oito discos geométricos, sem personagens ou marcas oficiais."
  },
  "Phantom Blade Zero": {
    "image": "/assets/img/editorial-games/game-editorial-phantom-blade-zero.webp",
    "url": "https://www.playstation.com/pt-br/games/phantom-blade-zero/",
    "assetSha256": "f3aa0f63896354fe91e64ad2589dc5ce0a4cfa14f2481e10759a71af2ae7397f",
    "sourceSha256": "636b94c287bc21a328564f3603ad8f29fd1cf5c98222a5c5ded74c8b0a6bccd9",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Phantom Blade Zero — Estética kungfupunk descrita pelo desenvolvedor; engrenagens e movimento abstrato."
  },
  "007: First Light": {
    "image": "/assets/img/editorial-games/game-editorial-007-first-light.webp",
    "url": "https://ioi.dk/007firstlightgame/news/2025/007-first-light-%E5%85%AC%E5%B8%83",
    "assetSha256": "02247172773f6d08e38d6353e532ca418f44ba82d0614750b8fb3d3e7caa173e",
    "sourceSha256": "b4fcf4884a85c48821868d9dde363c51046115a6fe0fd67bd5e761125ea15067",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de 007: First Light — História de origem do jovem James Bond; abstrato de documentos e navegação, sem logotipo ou arma."
  },
  "Diablo IV: Senhor do Ódio": {
    "image": "/assets/img/editorial-games/game-editorial-diablo-iv-senhor-do-odio.webp",
    "url": "https://diablo4.blizzard.com/pt-br/lord-of-hatred",
    "assetSha256": "68f294f03816d8d7af8e2b8db67a2dabf43ade049d9d32e1d7a2c618e3841d2a",
    "sourceSha256": "160156b91b8d326432065b5c641d3b802f947366d0e3e67e36a5289600b4503f",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Diablo IV: Senhor do Ódio — Expansão com Skovos e Mefisto; arco e abstração cromática, sem iconografia ou personagem copiado."
  },
  "Assetto Corsa EVO": {
    "image": "/assets/img/editorial-games/game-editorial-assetto-corsa-evo.webp",
    "url": "https://assettocorsa.gg/assetto-corsa-evo/",
    "assetSha256": "1c083ba1ad0ae1cc99587057de3ed6e4b1c8b6491973c133407259b1bb5977d0",
    "sourceSha256": "ff7c6956688358639321cb7290d499b0c89b348f08a1e9d45678cccdbeaa652b",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Assetto Corsa EVO — Simulação automobilística e comportamento veicular; circuito imaginário não atribuído ao jogo."
  },
  "Forza Horizon 6": {
    "image": "/assets/img/editorial-games/game-editorial-forza-horizon-6.webp",
    "url": "https://support.forza.net/hc/en-us/articles/48409181275539-Forza-Horizon-6-FAQ",
    "assetSha256": "ad4afd2313207d46131d54a7604e63a69417829bed2af9edb9edd644a3da6180",
    "sourceSha256": "2efda07656a50300ad0be18beec218e3076714431c385b4e96801053ee8c591a",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Forza Horizon 6 — Japão e mundo aberto automobilístico; paisagem geométrica imaginária, sem veículo ou screenshot copiado."
  },
  "Tomb Raider Legacy of Atlantis": {
    "image": "/assets/img/editorial-games/game-editorial-tomb-raider-legacy.webp",
    "url": "https://www.tombraider.com/products/games/tomb-raider-legacy-of-atlantis",
    "assetSha256": "c1cf2fcee3c4b699160c653a1029145a8b0682e395e11fdd46be3ace486b2de2",
    "sourceSha256": "6256f0f65387b9754621315c72c92361f698356c152705b9c051152127a736a7",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Tomb Raider Legacy of Atlantis — Reimaginação de 1996, exploração de ruínas em diferentes regiões; ruínas abstratas inventadas, não local do jogo."
  },
  "Marvel 1943: A Ascensão da Hydra": {
    "image": "/assets/img/editorial-games/game-editorial-marvel-1943.webp",
    "url": "https://skydance.com/news/skydance-new-media-and-marvel-entertainment-announce-upcoming-game-at-d23-expo-2022/",
    "assetSha256": "25d7f1317283f12ec55207ecd22d2942b3de555f7e3388d3f8ee20840bcb8124",
    "sourceSha256": "25c6d955db89b25961fd10d10a77b1b8cc7762f01e53515bf7098dd462449e9b",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Marvel 1943: A Ascensão da Hydra — Aventura narrativa na Segunda Guerra, quatro heróis e dois mundos; mapa geométrico fictício, sem personagens ou símbolos de grupo."
  },
  "High On Life 2": {
    "image": "/assets/img/editorial-games/game-editorial-high-on-life-2.webp",
    "url": "https://squanchgames.com/high-on-life-2/",
    "assetSha256": "d735bba92535035e644c46ac768240e7fdc5434ae326c16adfd1dc61ae4600f9",
    "sourceSha256": "1e4909d918b49cf3d7c2adb68821b82c024c0cfeefb17f525aed0de1df2f6e5a",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de High On Life 2 — Armas alienígenas falantes e skate; balões de fala e movimento cósmico abstratos, não arma ou personagem oficial."
  },
  "Highguard": {
    "image": "/assets/img/editorial-games/game-editorial-highguard.webp",
    "url": "https://store.playstation.com/en-us/concept/10012011/",
    "assetSha256": "9d5aa4adb29f443b615aed82111852bf78609149e63e416a244420e15f81fa64",
    "sourceSha256": "afdf74cec9032ae8b3d2396b401b38fadba2518911cf20da2ef66a2b4620766b",
    "credit": "Ilustração editorial própria · TechNetGame",
    "alt": "Ilustração editorial de Highguard — Conceito histórico anunciado: disputa territorial e Shieldbreaker; portais e bases abstratos. Não implica serviço ativo."
  }
});
  let coverInventoryPromise;
  async function resolveApiCover(game) {
    try {
      coverInventoryPromise ||= fetch(apiUrl('/api/games/covers')).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()});
      const inventory = await coverInventoryPromise;
      const data = Array.isArray(inventory?.items) ? inventory.items.find(x=>x.selected?.title===game.title) : null;
      const press=data?.selected;
      const expectedPress=Object.hasOwn(APPROVED_PRESS,game.title)?APPROVED_PRESS[game.title]:null;
      if(press?.source==='publisher-press' && press.title===game.title && press.titleMatch===true && expectedPress && Object.entries(expectedPress).every(([k,v])=>press[k]===v)) return {image:press.image,source:press.source,sourceUrl:press.url,credit:press.credit};


      const expectedEditorial = Object.hasOwn(EDITORIAL_ILLUSTRATIONS, game.title) ? EDITORIAL_ILLUSTRATIONS[game.title] : null;
      if (press?.source === 'editorial-original' && press.title === game.title && press.titleMatch === true && expectedEditorial && ['image', 'url', 'assetSha256', 'sourceSha256', 'credit'].every(k => press[k] === expectedEditorial[k])) {
        return { ...expectedEditorial, sourceUrl: expectedEditorial.url, source: 'editorial-illustration' };
      }
      if (!isValidApiCoverPayload(data)) {
        return null;
      }

      const source = String(apiCoverSource(data)).toLowerCase();
      const sourceUrl = source === 'rawg' ? rawgCreditUrl(data.selected?.url) : '';
      if (source === 'rawg' && !sourceUrl) return null;
      return { image: apiCoverImage(data), source, sourceUrl };
    } catch (error) {
      console.warn('[games-2026] Failed to load API cover for', game.title, error?.message || error);
      return null;
    }
  }

  async function mediaImage(game) {
    const localRealCover = getLocalRealCover(game.title);
    if (localRealCover) {
      return { image: localRealCover, source: 'local-real' };
    }

    if (window.RUNTIME_CONFIG?.GAME_COVERS_API_AVAILABLE === true) {
      const apiCover = await resolveApiCover(game);
      if (apiCover?.image) return apiCover;
    }
    const press = Object.hasOwn(APPROVED_PRESS, game.title) ? APPROVED_PRESS[game.title] : null;
    if (press) return { image: press.image, source: 'publisher-press', sourceUrl: press.url, credit: press.credit };
    const illustration = Object.hasOwn(EDITORIAL_ILLUSTRATIONS, game.title) ? EDITORIAL_ILLUSTRATIONS[game.title] : null;
    return illustration ? { ...illustration, sourceUrl: illustration.url, source: 'editorial-illustration' } : null;
  }

  function skeletonCard(game) {
    return `
      <article class="game-2026-portal-card is-loading" id="game-${game.rank}">
        <div class="game-2026-portal-main">
          <div class="game-2026-cover-wrap shimmer-block"></div>
          <div class="game-2026-portal-copy">
            <div class="game-2026-topline">
              <span class="game-2026-rank">#${game.rank}</span>
              <span class="game-2026-tag">Especial 2026</span>
            </div>
            <h4>${game.title}</h4>
            <p class="game-2026-summary">${game.summary}</p>
            <div class="game-2026-meta">
              <div><span>Lançamento previsto</span><strong>${game.release}</strong></div>
              <div><span>Plataformas</span><strong>${game.platforms}</strong></div>
            </div>
            <div class="game-2026-news-preview shimmer-block"></div>
          </div>
        </div>
        <aside class="game-2026-news-panel">
          <div class="game-2026-news-head">
            <span class="game-2026-news-kicker">Notícias e contexto</span>
            <strong>Carregando cobertura</strong>
          </div>
          <div class="game-2026-news-list">
            <div class="game-news-skeleton shimmer-line"></div>
            <div class="game-news-skeleton shimmer-line"></div>
            <div class="game-news-skeleton shimmer-line"></div>
          </div>
        </aside>
      </article>
    `;
  }

  async function getGameContext(game) {
    try {
      const response = await fetch(apiUrl(`/api/news/game-search?q=${encodeURIComponent(game.title)}&limit=3`));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const payload = await response.json();
      return {
        ok: Boolean(payload?.ok),
        items: Array.isArray(payload?.items) ? payload.items : []
      };
    } catch (error) {
      console.warn('[games-2026] Failed to load context for', game.title, error?.message || error);
      return {
        ok: false,
        items: []
      };
    }
  }

  function getRenderableNewsItems(items = []) {
    return Array.isArray(items)
      ? items.filter((item) => item?.url && item?.image && item?.title)
      : [];
  }

  function renderNewsItems(items = []) {
    const renderableItems = getRenderableNewsItems(items);
    if (!renderableItems.length) {
      return '';
    }

    return renderableItems.map((item) => `
      <a class="game-news-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" width="132" height="88">
        <div class="game-news-copy">
          <span>${escapeHtml(item.source || 'Cobertura externa')}</span>
          <strong>${escapeHtml(item.title)}</strong>
          <p>${escapeHtml((item.description || 'Leia a cobertura completa no link original.').slice(0, 120))}</p>
        </div>
      </a>
    `).join('');
  }

  async function renderMedia(game, context) {
    const link = detailsUrl(game, context);
    const cover = await mediaImage(game);

    if (!cover?.image) {
      return `
        <div class="game-2026-media-link game-2026-cover-wrap cover-missing" aria-label="Capa oficial indisponível para ${escapeHtml(game.title)}">
          <div class="game-2026-cover-missing">
            <span>Aguardando capa oficial</span>
          </div>
          <div class="game-2026-cover-overlay">
            <span class="game-2026-rank">#${game.rank}</span>
            <span class="game-2026-tag">Especial 2026</span>
          </div>
        </div>
      `;
    }

    return `
      <a class="game-2026-media-link game-2026-cover-wrap" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir mais detalhes sobre ${escapeHtml(game.title)}">
        <img class="game-2026-cover" src="${escapeHtml(cover.image)}" alt="${escapeHtml(cover.alt || game.title)}" loading="lazy" decoding="async" width="1280" height="720">
        <div class="game-2026-cover-overlay">
          <span class="game-2026-rank">#${game.rank}</span>
          <span class="game-2026-tag">Especial 2026</span>
        </div>
        <span class="game-2026-media-badge">${cover.source === 'editorial-illustration' ? 'Ilustração editorial' : 'Abrir detalhes ↗'}</span>
      </a>
      ${cover.source === 'editorial-illustration' ? `<small class="game-2026-cover-credit">Ilustração editorial própria · TechNetGame; não é capa oficial nem gameplay. <a href="${escapeHtml(cover.sourceUrl)}" target="_blank" rel="noopener noreferrer">Fonte do conceito</a></small>` : cover.sourceUrl ? `<small class="game-2026-cover-credit">Imagem: <a href="${escapeHtml(cover.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cover.credit||"RAWG")}</a></small>` : ''}
    `;
  }

  function renderFallbackCard(game = {}) {
    const title = escapeHtml(game.title || 'Jogo sem título');
    const release = escapeHtml(game.release || '2026');
    const platforms = escapeHtml(game.platforms || 'Plataformas a confirmar');
    const summary = escapeHtml(game.summary || 'Conteúdo temporariamente indisponível.');
    const link = escapeHtml(game.official || '#');

    return `
      <article class="game-2026-portal-card" id="game-${escapeHtml(game.rank || '0')}">
        <div class="game-2026-portal-main">
          <div class="game-2026-media-link game-2026-cover-wrap cover-missing">
            <div class="game-2026-cover-missing">
              <span>Aguardando capa oficial</span>
            </div>
            <div class="game-2026-cover-overlay">
              <span class="game-2026-rank">#${escapeHtml(game.rank || '0')}</span>
              <span class="game-2026-tag">Especial 2026</span>
            </div>
          </div>
          <div class="game-2026-portal-copy">
            <div class="game-2026-heading-row">
              <div>
                <h4>${title}</h4>
                <p class="game-2026-summary">${summary}</p>
              </div>
            </div>
            <div class="game-2026-meta">
              <div><span>Lançamento previsto</span><strong>${release}</strong></div>
              <div><span>Plataformas</span><strong>${platforms}</strong></div>
            </div>
            <div class="game-2026-links">
              <a class="text-link-strong" href="${link}" target="_blank" rel="noopener noreferrer">Página oficial ↗</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  async function renderGame(game) {
    try {
      const context = await getGameContext(game);
      const link = detailsUrl(game, context);

      return `
        <article class="game-2026-portal-card" id="game-${game.rank}">
          <div class="game-2026-portal-main">
            ${await renderMedia(game, context)}

            <div class="game-2026-portal-copy">
              <div class="game-2026-heading-row">
                <div>
                  <h4>${escapeHtml(game.title)}</h4>
                  <p class="game-2026-summary">${escapeHtml(game.summary)}</p>
                </div>
              </div>

              <div class="game-2026-meta">
                <div><span>Lançamento previsto</span><strong>${escapeHtml(game.release)}</strong></div>
                <div><span>Plataformas</span><strong>${escapeHtml(game.platforms)}</strong></div>
              </div>

              <div class="game-2026-links">
                <a class="text-link-strong" href="${escapeHtml(game.official || '#')}" target="_blank" rel="noopener noreferrer">Página oficial ↗</a>
                <a class="text-link-strong" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Mais detalhes ↗</a>
              </div>
            </div>
          </div>

          ${getRenderableNewsItems(context.items).length ? `
          <aside class="game-2026-news-panel">
            <div class="game-2026-news-head">
              <span class="game-2026-news-kicker">Cobertura ao lado</span>
              <strong>Notícias com foto</strong>
            </div>
            <div class="game-2026-news-list">${renderNewsItems(context.items)}</div>
          </aside>
          ` : ''}
        </article>
      `;
    } catch (error) {
      console.warn('[games-2026] Fallback card for', game?.title, error?.message || error);
      return renderFallbackCard(game);
    }
  }

  mount.innerHTML = groups.map((group) => {
    const key = portalListKey(group.title);
    return `
      <section class="games-2026-group portal-group">
        <header class="games-2026-group-head portal-group-head">
          <div>
            <h3>${group.title}</h3>
            <p>${group.intro}</p>
          </div>
          <span class="games-2026-count">${group.items.length} títulos</span>
        </header>
        <div class="games-2026-portal-list" data-portal-list="${key}">
          ${group.items.map((game) => skeletonCard(game)).join('')}
        </div>
      </section>
    `;
  }).join('');

  for (const group of groups) {
    const key = portalListKey(group.title);
    const list = mount.querySelector(`[data-portal-list="${key}"]`);
    if (!list) continue;

    const cards = await Promise.all(group.items.map(async (game) => {
      try {
        return await renderGame(game);
      } catch (error) {
        console.warn('[games-2026] Group render fallback for', game?.title, error?.message || error);
        return renderFallbackCard(game);
      }
    }));

    list.innerHTML = cards.join('');
  }
});
