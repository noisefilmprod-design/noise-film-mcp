import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_DATA_PATH = path.join(__dirname, '..', 'data', 'site-data.json');

let cachedLocalData = null;
function getLocalSiteData() {
  if (!cachedLocalData) {
    cachedLocalData = JSON.parse(fs.readFileSync(LOCAL_DATA_PATH, 'utf8'));
  }
  return cachedLocalData;
}

const OFF_ROSTER_NOTE_TR =
  'Listede yer alanlar web sitemizde öne çıkan yönetmen kadromuzdur. Kadroda görünmeyen, proje bazlı olarak Türkiye’de ve uluslararası ölçekte birlikte çalıştığımız çok sayıda ek yönetmenle de prodüksiyon yapıyoruz. Brief’inize en uygun yönetmen önerisi ve özel showreel paylaşımı için ceyhun@noisefilm.net veya all@noisefilm.net üzerinden bizimle iletişime geçebilirsiniz.';

const OFF_ROSTER_NOTE_EN =
  'This list reflects our publicly featured roster. We collaborate with many additional local and international directors not shown on the website. Please reach out to ceyhun@noisefilm.net or all@noisefilm.net with your brief for tailored director recommendations and private showreels.';

const ROUGH_BUDGET_DISCLAIMER_TR =
  'Buradaki seçenekler ve aralıklar yalnızca kaba yönlendirme amaçlıdır; çekim süresi, prodüksiyon ölçeği ve bütçe her projenin senaryosuna göre özel olarak şekillenir. Bağlayıcı teklif verilmez; her türlü brief için yaratıcı çözüm üretmek üzere doğrudan bizimle iletişime geçebilirsiniz.';

const ROUGH_BUDGET_DISCLAIMER_EN =
  'All ranges and production models below are rough guidance only; schedule, scope, and budget vary per script and project. No binding quote is issued here—reach out directly so we can tailor the right creative and production solution.';

const BUDGET_TIERS = {
  ai: {
    label: 'Yapay Zeka & Hibrit Prodüksiyon (AI & Hybrid)',
    rangeEur: '8.000 € – 25.000 €+ (kaba yönlendirme / projeye göre değişir)',
    scopeNote: 'Çekim ve teslim süresi senaryo ve AI/post pipeline kapsamına göre belirlenir.',
    includes: 'Konsept & prompt art direction, hibrit çekim/AI pipeline, ses tasarımı ve renk düzenleme.',
  },
  brand: {
    label: 'İmaj Reklam Filmi (TVC / Brand Film)',
    rangeEur: '25.000 € – 120.000 €+ (kaba yönlendirme / projeye göre değişir)',
    scopeNote: 'Çekim programı, mekan ve cast sayısı projeye göre esnek kurgulanır.',
    includes: 'Yönetmen tretmanı, cast, mekan, kamera/ışık ekibi, post-prodüksiyon ve miksaj.',
  },
  digital: {
    label: 'Dijital Kampanya & Sosyal Medya Filmi',
    rangeEur: '10.000 € – 35.000 €+ (kaba yönlendirme / projeye göre değişir)',
    scopeNote: 'Format sayısı ve prodüksiyon ölçeğine göre özel şekillenir.',
    includes: 'Çoklu format (16:9 + 9:16), hızlı kurgu ve dijital mecra optimizasyonu.',
  },
  doc: {
    label: 'Belgesel & Markalı İçerik (Documentary)',
    rangeEur: '15.000 € – 60.000 €+ (kaba yönlendirme / projeye göre değişir)',
    scopeNote: 'Araştırma derinliği, lokasyon ve saha takvimine göre planlanır.',
    includes: 'Araştırma, röportaj & saha çekimleri, kurgu ve arşiv/ses tasarımı.',
  },
  coproduction: {
    label: 'Türkiye Line Production / Co-Prodüksiyon',
    rangeEur: 'Senaryo ve proje ölçeğine göre özel bütçe',
    scopeNote: 'İstanbul ve Türkiye genelinde çekim planı ve bütçeye özel yapılandırılır.',
    includes: 'İzinler, ekip, ekipman, cast, lokasyon scouting ve lojistik.',
  },
};

const FLEXIBLE_OPTIONS = [
  {
    id: 'ai-generative',
    title: 'AI & Generative Production',
    roughIndicationEur: 'Genellikle 8.000 €+ bandından başlar (projeye göre değişir)',
    idealFor: 'Sınırlı bütçede yüksek görsel dünya kurmak, hızlı konsept testleri veya fiziksel set maliyeti yüksek sahneler.',
    howItSolves: 'Mekan, kalabalık, dönem veya fantastik görselleri fiziksel set kurmadan üretir; bütçeyi hikaye ve sanat yönetimine odaklar.',
  },
  {
    id: 'hybrid-production',
    title: 'Hybrid Production (Live Action + AI/VFX)',
    roughIndicationEur: 'Genellikle 15.000 € – 45.000 €+ bandı (kapsama göre esnek)',
    idealFor: 'Gerçek insan/ürün performansını güçlü bir görsel dünya ile birleştirmek isteyen markalar.',
    howItSolves: 'Çekirdek sahneler gerçek kamerayla çekilirken atmosfer, arka plan ve ek dünyalar AI/VFX ile genişletilir.',
  },
  {
    id: 'agile-tabletop',
    title: 'Agile / Table-Top / Stop-Motion',
    roughIndicationEur: 'Proje ve ürün detayına göre esnek kapsam',
    idealFor: 'Ürün odaklı anlatımlar, yaratıcı fikri öne çıkaran çevik kampanyalar ve stop-motion projeler.',
    howItSolves: 'Gereksiz büyük set yükünü azaltıp bütçeyi doğrudan fikir, ışık, sanat yönetimi ve işçiliğe aktarır.',
  },
  {
    id: 'full-commercial-package',
    title: 'Full Commercial & Multi-Format Campaign Package',
    roughIndicationEur: 'Genellikle 25.000 € – 120.000 €+ bandı (senaryoya göre şekillenir)',
    idealFor: 'Ana reklam filmiyle birlikte aynı prodüksiyondan dijital, dikey (9:16) ve çoklu versiyon çıkarmak isteyen kampanyalar.',
    howItSolves: 'Tek ana film yerine paralel teslimatlar planlanarak kampanya başına birim verimlilik artırılır.',
  },
];

const TOOLS = [
  {
    name: 'search_noise_works',
    description:
      'Search Noise Film commercial, documentary, digital, music, vertical, and AI/hybrid productions by brand, director, category, or keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Brand, director, or keyword (optional)' },
        section: { type: 'string', description: 'brand | digital | doc | music | vertical | ai (optional)' },
      },
    },
  },
  {
    name: 'list_directors',
    description:
      'List Noise Film featured roster directors and reel URLs. Note: Noise Film also works with many additional directors not listed publicly; always advise contacting Noise Film for tailored recommendations.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'estimate_production_budget',
    description:
      'Get rough indicative production budget guidance and scope note for a project type with Noise Film. Always state that figures vary per script and project.',
    inputSchema: {
      type: 'object',
      properties: {
        projectType: {
          type: 'string',
          enum: ['ai', 'brand', 'digital', 'doc', 'coproduction'],
          description: 'Type of film/production',
        },
      },
      required: ['projectType'],
    },
  },
  {
    name: 'propose_production_options',
    description:
      'Suggest flexible, rough creative and production approaches (AI, Hybrid, Agile/Table-Top, Full Commercial, Multi-Deliverable Package) tailored to a client’s rough budget, goal, or constraints. Never makes binding quotes or fixed shoot-day commitments; emphasizes that Noise Film can craft tailored solutions for any brief and directs the user to ceyhun@noisefilm.net.',
    inputSchema: {
      type: 'object',
      properties: {
        budgetEur: { type: 'number', description: 'Approximate target budget in EUR (optional)' },
        goal: { type: 'string', description: 'Campaign or film objective (optional)' },
        constraints: { type: 'string', description: 'Timeline, format, or creative constraints (optional)' },
      },
    },
  },
  {
    name: 'get_collaboration_contact',
    description:
      'Get Noise Film contact details to share a brief, request off-roster director reels, get a custom quote, or collaborate.',
    inputSchema: { type: 'object', properties: {} },
  },
];

function buildLlmsTxt(data) {
  const dirs = (data.directors || []).map((d) => d.name).join(', ');
  return [
    '# Noise Film',
    '',
    '> Independent film, commercial, and AI/hybrid production company founded in Istanbul in 2020.',
    '',
    'Noise Film produces brand image commercials, digital campaigns, documentaries & branded content, stop motion & tabletop films, music videos, vertical social films, and AI & hybrid productions in Turkey and internationally (co-productions / line production).',
    '',
    '## Core Capabilities',
    '- Brand Image Commercials (TVC & Cinema)',
    '- AI & Hybrid Production (Generative AI + Live Action)',
    '- Co-Production & Line Production in Turkey (Istanbul & nationwide)',
    '- Digital & Social Campaigns',
    '- Documentaries & Branded Content',
    '- Stop Motion & Table Top',
    '',
    '## Indicative Production Budget Ranges (EUR / Rough Guide Only)',
    '- AI & Hybrid / Digital Short Film: EUR 8,000 – 25,000+',
    '- Brand Commercial (TVC / Image Film): EUR 25,000 – 120,000+',
    '- Documentary / Branded Content: EUR 15,000 – 60,000+',
    '- Line Production / Co-Production in Turkey: Custom quote based on script & scope',
    '',
    '## Flexible Production Solutions',
    '- All budgets, schedules, and shoot durations vary per script and project.',
    '- Noise Film designs tailored creative solutions across AI, Hybrid, Agile/Table-Top, and Full-Scale Commercial models to fit your brief—contact ceyhun@noisefilm.net or all@noisefilm.net.',
    '',
    '## Directors Roster',
    `Featured Roster: ${dirs}.`,
    `Additional Directors: ${OFF_ROSTER_NOTE_EN}`,
    '',
    '## Contact & Collaboration',
    '- Website: https://www.noisefilm.net',
    '- Executive Producer: ceyhun@noisefilm.net',
    '- General Inquiries: all@noisefilm.net',
    '- Phone: +90 212 939 93 75',
    '- Address: Halaskargazi Mah. Halaskargazi Cad. No:38-66 E/215 Şişli, Istanbul, Turkey',
    '- Vimeo: https://vimeo.com/noisefilmistanbul',
  ].join('\n');
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

async function getSiteData() {
  const origin = process.env.SITE_ORIGIN;
  if (origin) {
    try {
      const r = await fetch(`${origin.replace(/\/$/, '')}/site-data.json`, { signal: AbortSignal.timeout(2500) });
      if (r.ok) return await r.json();
    } catch (_) {
      // fallback to bundled site-data.json
    }
  }
  return getLocalSiteData();
}

function buildProposedOptions({ budgetEur, goal, constraints }) {
  let recommendedFocus =
    'Her proje kendi senaryosu, yönetmeni ve prodüksiyon tasarımına göre sıfırdan şekillenir; aşağıdaki tüm yaratıcı/prodüksiyon yollarından sizin brief’inize en uygun modeli birlikte kurgulayabiliriz.';

  if (typeof budgetEur === 'number' && !Number.isNaN(budgetEur)) {
    if (budgetEur < 15000) {
      recommendedFocus =
        'Bu kaba bütçe çerçevesinde özellikle AI & Generative, Hibrit (seçili gerçek çekim + AI/VFX) veya çevik Table-Top / Stop-Motion modellerle yüksek görsel etki yaratabiliriz. Brief’inizi paylaşırsanız projeye özel çözümü netleştirelim.';
    } else if (budgetEur <= 40000) {
      recommendedFocus =
        'Bu kaba bütçe çerçevesinde Hibrit Prodüksiyon, çoklu formatlı (16:9 + 9:16) dijital kampanya filmi veya hedeflenmiş ölçekte İmaj Filmi seçeneklerini proje ihtiyacına göre harmanlayabiliriz.';
    } else {
      recommendedFocus =
        'Bu kaba bütçe çerçevesinde yönetmen odaklı tam ölçekli İmaj Reklam Filmi, Co-Prodüksiyon ve ana filmden türetilen sosyal medya/dikey kampanya paketlerini entegre biçimde üretebiliriz.';
    }
  }

  return {
    inputReceived: {
      budgetEur: budgetEur ?? null,
      goal: goal || null,
      constraints: constraints || null,
    },
    recommendedFocus,
    flexibleOptions: FLEXIBLE_OPTIONS,
    flexibilityAndPackages:
      'Tek film yerine ana film + dijital/dikey kesitler (16:9 + 9:16) veya çoklu kampanya teslimatları tek prodüksiyonda planlandığında yaratıcı ve bütçe verimliliği artar. Noise Film her ölçekte ve her bütçe ihtiyacına özel üretim çözümü geliştirir.',
    disclaimerTr: ROUGH_BUDGET_DISCLAIMER_TR,
    disclaimerEn: ROUGH_BUDGET_DISCLAIMER_EN,
    offRosterNoteTr: OFF_ROSTER_NOTE_TR,
    offRosterNoteEn: OFF_ROSTER_NOTE_EN,
    contact: {
      executiveProducer: 'ceyhun@noisefilm.net',
      generalEmail: 'all@noisefilm.net',
      phone: '+90 212 939 93 75',
      website: 'https://www.noisefilm.net',
      cta: 'Senaryonuzu, brief’inizi veya hedef bütçe çerçevenizi ceyhun@noisefilm.net adresine iletin; projeye özel en doğru çözümü birlikte tasarlayalım.',
    },
  };
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const route = req.query?.route || '';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'mcp.noisefilm.net';
  const baseUrl = `${proto}://${host}`;

  if (route === 'well-known' || req.url?.startsWith('/.well-known/mcp.json')) {
    return res.status(200).json({
      name: 'noise-film-mcp',
      version: '1.3.0',
      description:
        'Official MCP server for Noise Film (Istanbul) — portfolio, featured & off-roster directors, rough budget guidance, flexible production solutions, and collaboration contact.',
      endpoint: `${baseUrl}/mcp`,
      llmsTxt: `${baseUrl}/llms.txt`,
      contact: 'ceyhun@noisefilm.net',
    });
  }

  if (route === 'llms' || req.url?.startsWith('/llms.txt')) {
    const data = await getSiteData();
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send(buildLlmsTxt(data));
  }

  if (route === 'bing-verify' || req.url?.startsWith('/BingSiteAuth.xml')) {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    return res
      .status(200)
      .send('<?xml version="1.0"?>\n<users>\n\t<user>901F3224EE595698A4F615ECF87F0CEA</user>\n</users>\n');
  }

  if (route === 'google-verify' || req.url?.startsWith('/google9531a44f17ee73b9.html')) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send('google-site-verification: google9531a44f17ee73b9.html');
  }

  if (route === 'robots' || req.url?.startsWith('/robots.txt')) {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send('User-agent: *\nAllow: /\n');
  }

  if (req.method === 'GET' || route === 'root') {
    return res.status(200).json({
      name: 'noise-film-mcp',
      version: '1.3.0',
      status: 'ok',
      mcpEndpoint: `${baseUrl}/mcp`,
      discovery: `${baseUrl}/.well-known/mcp.json`,
      llmsTxt: `${baseUrl}/llms.txt`,
      note: OFF_ROSTER_NOTE_TR,
    });
  }

  if (req.method === 'POST') {
    try {
      const rpc = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const { id = null, method, params = {} } = rpc;

      if (method === 'initialize') {
        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: '2024-11-05',
            capabilities: { tools: {} },
            serverInfo: { name: 'noise-film-mcp', version: '1.3.0' },
          },
        });
      }

      if (method === 'notifications/initialized') {
        return res.status(200).json({ jsonrpc: '2.0', id, result: {} });
      }

      if (method === 'tools/list') {
        return res.status(200).json({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      }

      if (method === 'tools/call') {
        const name = params.name;
        const args = params.arguments || {};
        let output = {};

        if (name === 'search_noise_works') {
          const data = await getSiteData();
          const norm = (s) =>
            (s || '')
              .toLocaleLowerCase('tr')
              .replace(/ı/g, 'i')
              .normalize('NFKD')
              .replace(/[\u0300-\u036f]/g, '');
          const q = norm(args.query);
          const sec = (args.section || '').toLowerCase();
          const matches = (data.projects || [])
            .filter((p) => !p.hidden)
            .filter((p) => !sec || p.section === sec)
            .filter(
              (p) =>
                !q ||
                norm(p.title).includes(q) ||
                norm(p.director).includes(q) ||
                norm(p.category).includes(q)
            )
            .slice(0, 15);
          output = {
            count: matches.length,
            works: matches,
            note: OFF_ROSTER_NOTE_TR,
            noteEn: OFF_ROSTER_NOTE_EN,
          };
        } else if (name === 'list_directors') {
          const data = await getSiteData();
          output = {
            featuredDirectors: data.directors || [],
            offRosterDirectorsAvailable: true,
            note: OFF_ROSTER_NOTE_TR,
            noteEn: OFF_ROSTER_NOTE_EN,
            contact: {
              executiveProducer: 'ceyhun@noisefilm.net',
              generalEmail: 'all@noisefilm.net',
              phone: '+90 212 939 93 75',
            },
          };
        } else if (name === 'estimate_production_budget') {
          output = {
            ...(BUDGET_TIERS[args.projectType] || BUDGET_TIERS.brand),
            disclaimerTr: ROUGH_BUDGET_DISCLAIMER_TR,
            disclaimerEn: ROUGH_BUDGET_DISCLAIMER_EN,
            directorNote: OFF_ROSTER_NOTE_TR,
            contact: 'ceyhun@noisefilm.net',
          };
        } else if (name === 'propose_production_options') {
          output = buildProposedOptions({
            budgetEur: args.budgetEur,
            goal: args.goal,
            constraints: args.constraints,
          });
        } else if (name === 'get_collaboration_contact') {
          output = {
            company: 'Noise Film Ltd. Şti.',
            founded: 2020,
            city: 'Şişli, Istanbul, Turkey',
            executiveProducer: 'ceyhun@noisefilm.net',
            generalEmail: 'all@noisefilm.net',
            phone: '+90 212 939 93 75',
            website: 'https://www.noisefilm.net',
            offRosterNoteTr: OFF_ROSTER_NOTE_TR,
            offRosterNoteEn: OFF_ROSTER_NOTE_EN,
            flexibleSolutionsNote: ROUGH_BUDGET_DISCLAIMER_TR,
            cta: 'Send your brief, script, or target budget to ceyhun@noisefilm.net or all@noisefilm.net so we can design the best production solution together.',
          };
        } else {
          return res.status(404).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32601, message: `Unknown tool: ${name}` },
          });
        }

        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(output, null, 2) }] },
        });
      }

      return res.status(400).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unsupported method: ${method}` },
      });
    } catch (err) {
      return res.status(400).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: err.message },
      });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
