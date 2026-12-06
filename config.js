/* Site settings: edit text and links here, without touching the HTML. */
window.SiteConfig = {
  name: 'Andrea Bellini',
  role: 'Hero Asset Artist',
  tagline: 'High-end hard surface & organic assets for cinematics, real-time and offline.',
  availability: 'Available for remote work',
  location: 'Turin, Italy',
  email: 'andrea.bellinivfx@gmail.com',
  phone: '+39 370 306 7784',
  linkedin: 'https://www.linkedin.com/in/andreabellini-vfx/',
  artstation: 'https://www.artstation.com/maudit',
  imdb: '', /* paste your IMDb profile URL here to show the link */
  vimeoId: '911814359',
  vimeoUrl: 'https://vimeo.com/911814359',
  cvUrl: 'assets/Andrea_Bellini_CV.pdf',
  photoUrl: '', /* e.g. assets/img/about/andrea.webp: leave empty to show initials */
  bio: [
    'Asset artist specialised in high-end hard surface and organic modeling, with lookdev for real-time (Unreal Engine) and offline rendering (Houdini Solaris / Karma, Arnold).',
    '8+ years across VFX, games and product: hero vehicles for <em>Gran Turismo</em>, assets for Netflix and Apple TV+ productions, and vehicles for a AAA Unreal Engine game.'
  ],
  software: [
    ['Modeling & sculpting', 'ZBrush · Maya · Blender'],
    ['Texturing', 'Substance Painter · TexturingXYZ'],
    ['Lookdev & rendering', 'Houdini Solaris / Karma · Arnold · Unreal Engine']
  ],
  credits: [
    ['Gran Turismo', 'Sony Pictures', 'Hero vehicle assets'],
    ['Extraction 2', 'Netflix', 'Assets'],
    ['Carry-On', 'Netflix', 'Assets'],
    ['Conclave', 'Focus Features', 'Assets'],
    ['Five Days at Memorial', 'Apple TV+', 'Assets'],
    ['The Rig · Season 2', 'Prime Video', 'Assets, lighting support'],
    ['AAA game (unannounced)', 'Forge Studios', 'Vehicles, Unreal Engine']
  ]
};

/* ─────────────────────────────────────────────────────────────
   PROJECTS — edit here to add, hide or reorder work.
   order      lower = higher on the page
   featured   true = main grid on the home, false = "More work"
   hidden     true = not shown anywhere (e.g. work not yet released)
   role       what YOU did (required — every project states it)
   software   only what was actually used; leave '' if unsure
   studio     client / studio for production work ('' for personal)
   concept    concept artist or source, if any
   turntables Vimeo ids: [{ vimeo: '123456789', label: 'Neutral light' }]
   images     kind 'render' = shown large, 'breakdown' = wireframe/UV/maps grid
   Production work under NDA: add it here with studio + role, and only
   images you are allowed to show.
   ───────────────────────────────────────────────────────────── */
window.PortfolioProjects = [
  {
    "id": "lancia-037",
    "title": "Lancia 037 Martini",
    "order": 1,
    "featured": true,
    "hidden": true,
    "category": "Hard surface",
    "year": 2027,
    "role": "Personal project — modeling, USD asset, lookdev",
    "software": "Houdini (Solaris / USD) · Karma",
    "concept": "",
    "studio": "",
    "summary": [
      "Hero asset in progress. A cinematic shot, \"L'accensione\", in Unreal Engine follows."
    ],
    "cover": "",
    "coverPos": "center",
    "turntables": [],
    "images": [],
    "artstation": ""
  },
  {
    "id": "elf",
    "title": "Elf",
    "order": 2,
    "featured": true,
    "hidden": false,
    "category": "Organic",
    "year": 2025,
    "role": "Personal project",
    "software": "ZBrush · Unreal Engine 5 (Path Tracing)",
    "concept": "Rob Bliss",
    "studio": "",
    "summary": [
      "Character from a 2D concept. Sculpted in ZBrush; lookdev and final frames in Unreal Engine 5 with Path Tracing."
    ],
    "cover": "assets/img/elf/01.webp",
    "coverPos": "18% center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/elf/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/elf/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/elf/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/elf/04.webp",
        "caption": "",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/elf/05.webp",
        "caption": "",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/elf/06.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/elf/07.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/elf/08.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/zxqP66"
  },
  {
    "id": "hakkerskaldyr",
    "title": "Hakkerskaldyr",
    "order": 3,
    "featured": true,
    "hidden": false,
    "category": "Organic",
    "year": 2024,
    "role": "Personal project — own design",
    "software": "",
    "concept": "",
    "studio": "",
    "summary": [
      "Creature designed to belong in the world of The Lord of the Rings."
    ],
    "cover": "assets/img/hakkerskaldyr/02.webp",
    "coverPos": "center 30%",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/hakkerskaldyr/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/hakkerskaldyr/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/hakkerskaldyr/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/hakkerskaldyr/04.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/hakkerskaldyr/05.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/hakkerskaldyr/06.webp",
        "caption": "",
        "kind": "breakdown"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/wrJ6BZ"
  },
  {
    "id": "jewelry-box",
    "title": "Jewelry Box",
    "order": 5,
    "featured": true,
    "hidden": false,
    "category": "Hard surface · Real-time",
    "year": 2026,
    "role": "Personal project",
    "software": "Blender · ZBrush · Marmoset Toolbag · Substance Painter · Unreal Engine 5 · DaVinci Resolve",
    "concept": "",
    "studio": "",
    "summary": [
      "High-to-low poly real-time asset: 2,500 tris, one material, one texture set.",
      "Rigged opening animation; lookdev in Unreal Engine 5 with a fuzz mask for the velvet."
    ],
    "cover": "assets/img/jewelry-box/02.webp",
    "coverPos": "72% center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/jewelry-box/01.webp",
        "caption": "Still – Unreal Engine 5 (Lumen)",
        "kind": "render"
      },
      {
        "src": "assets/img/jewelry-box/02.webp",
        "caption": "Still – Unreal Engine 5 (Lumen)",
        "kind": "render"
      },
      {
        "src": "assets/img/jewelry-box/03.webp",
        "caption": "Still – Unreal Engine 5 (Lumen)",
        "kind": "render"
      },
      {
        "src": "assets/img/jewelry-box/04.webp",
        "caption": "Breakdown: 2,500 tris · 1 material · 1 texture set 2K",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/jewelry-box/05.webp",
        "caption": "High-poly sculpt – ZBrush",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/jewelry-box/06.webp",
        "caption": "High-poly sculpt – ZBrush",
        "kind": "breakdown"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/zzzdb2"
  },
  {
    "id": "gebaur-storer",
    "title": "Gebaur Störer",
    "order": 6,
    "featured": true,
    "hidden": false,
    "category": "Hard surface",
    "year": 2019,
    "role": "Personal project — sub-d modeling",
    "software": "",
    "concept": "Lars Sowig",
    "studio": "",
    "summary": [
      "Sub-d hard surface modeling study."
    ],
    "cover": "assets/img/gebaur-storer/03.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/gebaur-storer/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/gebaur-storer/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/gebaur-storer/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/gebaur-storer/04.webp",
        "caption": "",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/gebaur-storer/05.webp",
        "caption": "",
        "kind": "breakdown"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/XB8WVD"
  },
  {
    "id": "portrait",
    "title": "Portrait",
    "order": 7,
    "featured": true,
    "hidden": false,
    "category": "Organic",
    "year": 2022,
    "role": "Personal project — skin (TexturingXYZ), grooming (XGen)",
    "software": "ZBrush · TexturingXYZ · Maya XGen · Arnold",
    "concept": "",
    "studio": "",
    "summary": [
      "Skin with the TexturingXYZ workflow and XGen grooming. Sculpted in ZBrush, rendered in Arnold."
    ],
    "cover": "assets/img/portrait/01.webp",
    "coverPos": "center 35%",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/portrait/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/portrait/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/portrait/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/portrait/04.webp",
        "caption": "",
        "kind": "breakdown"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/NG2qkq"
  },
  {
    "id": "ichigo",
    "title": "Ichigo",
    "order": 20,
    "featured": false,
    "hidden": false,
    "category": "Organic · WIP",
    "year": 2024,
    "role": "Personal project",
    "software": "",
    "concept": "Based on Bleach",
    "studio": "",
    "summary": [
      "Work in progress: a photoreal Ichigo meant to fit a live-action film."
    ],
    "cover": "assets/img/ichigo/01.webp",
    "coverPos": "center 15%",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/ichigo/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/ichigo/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/ichigo/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/ichigo/04.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/P6Gm8L"
  },
  {
    "id": "mountain",
    "title": "Mountain",
    "order": 21,
    "featured": false,
    "hidden": false,
    "category": "Environment · USD",
    "year": 2026,
    "role": "Personal project",
    "software": "Houdini (Solaris / USD) · Megascans · Fusion",
    "concept": "",
    "studio": "",
    "summary": [
      "Environment built entirely in Houdini with a USD workflow; Megascans scattering, comp in Fusion."
    ],
    "cover": "assets/img/mountain/cover.webp",
    "coverPos": "45% center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/mountain/01.webp",
        "caption": "References",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mountain/02.webp",
        "caption": "Background Breakdown",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mountain/03.webp",
        "caption": "Foreground Breakdown",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mountain/04.webp",
        "caption": "Foreground Material Setup",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mountain/05.webp",
        "caption": "Procedural House Setup",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mountain/06.webp",
        "caption": "Solaris Setup",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mountain/07.webp",
        "caption": "Grass Component Builder with Variants",
        "kind": "breakdown"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/zxZ006"
  },
  {
    "id": "mordred",
    "title": "Mordred",
    "order": 22,
    "featured": false,
    "hidden": false,
    "category": "Stylized character",
    "year": 2019,
    "role": "Personal project",
    "software": "",
    "concept": "Tony Sart",
    "studio": "",
    "summary": [
      "Stylized character."
    ],
    "cover": "assets/img/mordred/02.webp",
    "coverPos": "center 40%",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/mordred/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/mordred/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/mordred/03.webp",
        "caption": "",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/mordred/04.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/mordred/05.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/mordred/06.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/mordred/07.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/BmLVm4"
  },
  {
    "id": "faun",
    "title": "Pan's Labyrinth Faun",
    "order": 23,
    "featured": false,
    "hidden": false,
    "category": "Stylized character",
    "year": 2018,
    "role": "Personal project",
    "software": "",
    "concept": "Piper Thibodeau",
    "studio": "",
    "summary": [
      "Speed sculpt taken to a finished model."
    ],
    "cover": "assets/img/faun/01.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/faun/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/faun/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/faun/03.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/XBew0a"
  },
  {
    "id": "minotaur",
    "title": "Minotaur",
    "order": 24,
    "featured": false,
    "hidden": false,
    "category": "Anatomy study",
    "year": 2024,
    "role": "Personal project",
    "software": "",
    "concept": "",
    "studio": "",
    "summary": [
      "Quick anatomy study."
    ],
    "cover": "assets/img/minotaur/01.webp",
    "coverPos": "58% 30%",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/minotaur/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/minotaur/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/minotaur/03.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/5W18AA"
  },
  {
    "id": "anatomy-study",
    "title": "Anatomy Study",
    "order": 25,
    "featured": false,
    "hidden": false,
    "category": "Anatomy study",
    "year": 2020,
    "role": "Personal project",
    "software": "",
    "concept": "",
    "studio": "",
    "summary": [
      "Anatomy study."
    ],
    "cover": "assets/img/anatomy-study/06.webp",
    "coverPos": "58% center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/anatomy-study/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/anatomy-study/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/anatomy-study/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/anatomy-study/04.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/anatomy-study/05.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/anatomy-study/06.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/anatomy-study/07.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "artstation": "https://www.artstation.com/artwork/e0bwWP"
  }
];
