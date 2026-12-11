/* Site settings: edit text and links here, without touching the HTML. */
window.SiteConfig = {
  name: 'Andrea Bellini',
  role: 'Asset Artist',
  tagline: 'Hard surface & organic for VFX and real-time.',
  availability: 'Available for remote work',
  /* Latest release: featured right under the hero. Remove or set to null to hide. */
  latest: {
    kicker: 'Just announced',
    title: 'The Simpsons: Hit & Run',
    meta: 'AAA game · Forge Studios · Unreal Engine',
    youtube: 'fQPzGObO_pY',
    text: 'I modeled and textured four hero vehicles and implemented them in Unreal Engine, along with many secondary vehicles and props. The challenge was translating Disney\u2019s 2D concepts into 3D while staying faithful to the unmistakable Simpsons style.'
  },
  location: 'Turin, Italy',
  email: 'andrea.bellinivfx@gmail.com',
  phone: '+39 370 306 7784',
  linkedin: 'https://www.linkedin.com/in/andreabellini-vfx/',
  artstation: 'https://www.artstation.com/maudit',
  imdb: 'https://www.imdb.com/name/nm13406880/',
  vimeoId: '911814359',
  vimeoUrl: 'https://vimeo.com/911814359',
  cvUrl: 'assets/Andrea_Bellini_CV.pdf',
  photoUrl: 'assets/img/about/andrea.webp',
  photoCaption: 'Actually, my real dream job.',
  bio: [
    'I\'m an asset artist based in Turin. Assets are the core of what I do: hard surface and organic, for film, series, games and real-time. But I love every side of 3D, and I\'ve been lucky enough to work across almost the whole pipeline, from modeling and texturing to lookdev, lighting and rendering.',
    'That range is what makes my assets better: I know what lookdev, lighting and the final shot will ask of a model, and I build with that in mind. I\'ve worked on vehicles for <em>Gran Turismo</em> and the AAA game <em>The Simpsons: Hit &amp; Run</em>, on assets for Netflix and Apple TV+ productions at UPP and Alps Studios, and on retail, AR, archviz and product projects for brands such as Oakley and Nexi.',
    'Self-taught in 3D after a degree in industrial design, I pick up new software and workflows quickly, and years of remote and freelance work have made me independent and well organised.'
  ],
  software: ['Maya', 'ZBrush', 'Blender', 'Houdini (Solaris / USD)', 'Substance Painter', 'Marvelous Designer', 'Arnold', 'Karma', 'Cycles', 'Unreal Engine', 'Nuke', 'ShotGrid'],
  /* What I do: skills shown under Film & series */
  skills: [
    { title: 'Hard surface modeling', text: 'Vehicles, props and environments with clean topology and accurate shapes, from hero film cars to game-ready assets.' },
    { title: 'Organic sculpting', text: 'Characters and creatures built on anatomy, with skin and surface detail that holds up in close-up.' },
    { title: 'Texturing, lookdev & lighting', text: 'PBR texturing in Substance Painter and lookdev in Karma, Arnold and Unreal Engine, so every asset reads right in its shot.' },
    { title: 'Games & real-time', text: 'Game-ready hero vehicles and props in Unreal Engine for the AAA title The Simpsons: Hit & Run, plus real-time environments, AR-ready assets and product visualisation.' }
  ],
  /* Film & series: shown right under the hero. still = optional frame (assets/img/film/...), reelAt = optional reel timecode in seconds, project = id of its breakdown page */
  productions: [
    { title: 'Gran Turismo', network: 'Sony Pictures', year: 2023, studio: 'UPP', role: 'Hero GT-R refinement, helicopter, blue car, podium and background buildings', still: 'assets/img/film/gran-turismo.webp', reelAt: 16, project: 'gran-turismo' },
    { title: 'Conclave', network: 'Focus Features', year: 2024, studio: 'UPP', role: 'Assets — modeling, texturing, lookdev', still: 'assets/img/film/conclave.webp', reelAt: null },
    { title: 'Extraction 2', network: 'Netflix', year: 2023, studio: 'UPP', role: 'Assets — modeling, texturing, lookdev', still: 'assets/img/film/extraction-2.webp', reelAt: null },
    { title: 'Carry-On', network: 'Netflix', year: 2024, studio: 'UPP', role: 'Airport baggage train, carts and part of the airport environment', still: 'assets/img/film/carry-on.webp', reelAt: 92, project: 'carry-on' },
    { title: 'Five Days at Memorial', network: 'Apple TV+', year: 2022, studio: 'UPP', role: 'Hospital building and surrounding houses for full-CG aerials', still: 'assets/img/film/five-days-at-memorial.webp', reelAt: 48, project: 'five-days-at-memorial' },
    { title: 'The Rig · Season 2', network: 'Prime Video', year: 2025, studio: 'Alps Studios', role: 'Rig interior (model, texture, lookdev, lighting), ice environment', still: 'assets/img/the-rig-s2/01-sm.webp', reelAt: 80, project: 'the-rig-s2' },
    { title: 'Those About to Die', network: 'Peacock', year: 2024, studio: 'Alps Studios', role: 'Title sequence assets', still: '', reelAt: null },
    { title: 'Woodwalkers', network: 'Feature film', year: 2024, studio: 'Alps Studios', role: 'Assets', still: '', reelAt: null }
  ],
  credits: [
    ['Gran Turismo', 'Sony Pictures', 'Hero vehicle assets'],
    ['Extraction 2', 'Netflix', 'Assets'],
    ['Carry-On', 'Netflix', 'Assets'],
    ['Conclave', 'Focus Features', 'Assets'],
    ['Five Days at Memorial', 'Apple TV+', 'Assets'],
    ['The Rig · Season 2', 'Prime Video', 'Assets, lighting support'],
    ['The Simpsons: Hit & Run', 'Forge Studios', 'Hero vehicles, vehicles & props, Unreal Engine']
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
              or Google Drive files shared by link: [{ drive: 'FILE_ID', label: '...' }]
   section    'film' = production breakdown page, opened from the Film & series cards
              (showInWork: true also lists it in Selected work)
   section    'beyond' = Beyond film & games section (work for other industries)
   link       external case-study page, linkLabel = its button text
   heroVideo  short silent loop shown at the top of the project page (heroPoster = its first frame)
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
    "heroVideo": "assets/video/jewelry-box/beauty.mp4",
    "heroPoster": "assets/img/jewelry-box/beauty-poster.webp",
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
    "software": "ZBrush · Maya XGen · Arnold",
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
  },
  {
    "id": "oakley-san-babila",
    "title": "Oakley — San Babila Flagship Store",
    "order": 101,
    "section": "beyond",
    "featured": false,
    "hidden": false,
    "category": "Retail experience",
    "year": 2026,
    "role": "3D artist — wireframe eyewear assets for the interactive Museum, part of the environment modeling for the Unreal Engine bike ride",
    "software": "Unreal Engine",
    "concept": "",
    "studio": "MONOGRID for Oakley / EssilorLuxottica",
    "summary": [
      "Permanent interactive installations for Oakley's flagship store in Milan. I built the wireframe eyewear assets shown as holograms in the Museum cases, and modeled part of the environment for the immersive bike ride, where a real bike drives a virtual course in Unreal Engine."
    ],
    "cover": "assets/img/oakley-san-babila/01.webp",
    "coverPos": "center",
    "turntables": [
      {
        "vimeo": "1095524197",
        "label": "Case film — MONOGRID"
      },
      {
        "vimeo": "1084904873",
        "label": "Museum — wireframe eyewear holograms"
      }
    ],
    "images": [
      {
        "src": "assets/img/oakley-san-babila/01.webp",
        "caption": "Immersive bike ride — Unreal Engine environment",
        "kind": "render"
      },
      {
        "src": "assets/img/oakley-san-babila/02.webp",
        "caption": "Museum — wireframe eyewear holograms",
        "kind": "render"
      },
      {
        "src": "assets/img/oakley-san-babila/03.webp",
        "caption": "Museum case in store",
        "kind": "render"
      },
      {
        "src": "assets/img/oakley-san-babila/04.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "link": "https://monogrid.com/en/project/oakley-flagship-store-milano/",
    "linkLabel": "Case study on MONOGRID"
  },
  {
    "id": "acorns",
    "title": "Acorns — Compounding Vending Machine",
    "order": 102,
    "section": "beyond",
    "featured": false,
    "hidden": false,
    "category": "AR / installation",
    "year": 2026,
    "role": "3D artist — modeling and real-time optimisation of the AR tree",
    "software": "",
    "concept": "",
    "studio": "MONOGRID for Acorns",
    "summary": [
      "An interactive installation in Chicago that turns compound investing into a physical experience: insert money, wait, watch it grow. I modeled and optimised the oak tree that grows in the AR layer of the experience."
    ],
    "cover": "assets/img/acorns/01.webp",
    "coverPos": "center",
    "turntables": [
      {
        "vimeo": "1231220746",
        "label": "Case film — MONOGRID"
      }
    ],
    "images": [
      {
        "src": "assets/img/acorns/01.webp",
        "caption": "The installation in Chicago",
        "kind": "render"
      }
    ],
    "link": "https://monogrid.com/en/project/acorns-compounding-vending-machine/",
    "linkLabel": "Case study on MONOGRID"
  },
  {
    "id": "villa-gelendzhik",
    "title": "Private Villa — Gelendzhik",
    "order": 103,
    "section": "beyond",
    "featured": false,
    "hidden": false,
    "category": "Archviz",
    "year": 2026,
    "role": "Archviz artist — every aspect: modeling, set dressing, landscaping, lighting, rendering",
    "software": "",
    "concept": "",
    "studio": "Pasquale Mariani Architetto",
    "summary": [
      "Exterior and garden visualisation of a private villa in the Krasnodar region, for the architect Pasquale Mariani. I handled the whole project, from modeling to final images."
    ],
    "cover": "assets/img/villa-gelendzhik/01.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/villa-gelendzhik/01.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/02.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/03.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/04.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/05.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/06.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/07.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/08.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/09.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/10.webp",
        "caption": "",
        "kind": "render"
      },
      {
        "src": "assets/img/villa-gelendzhik/11.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "link": "",
    "linkLabel": ""
  },
  {
    "id": "nexi-smartpos",
    "title": "Nexi — SmartPOS terminals",
    "order": 104,
    "section": "beyond",
    "featured": false,
    "hidden": false,
    "category": "Product",
    "year": "",
    "role": "3D artist — product modeling and rendering",
    "software": "",
    "concept": "",
    "studio": "Nexi",
    "summary": [
      "Product modeling and rendering of Nexi SmartPOS payment terminals (SmartPOS Cordless N950K and SmartPOS Mini N750), with 360° turntables, used across Nexi's product pages and communication."
    ],
    "cover": "assets/img/nexi-smartpos/02.webp",
    "coverPos": "center 40%",
    "turnLabel": "360° turntables",
    "turntables": [
      {
        "drive": "1JbRPeF4grCQJtgxpErHF5n3BV2AtSoCi",
        "label": "360° — SmartPOS Cordless N950K"
      },
      {
        "drive": "17pGZKZOVokor_13pvk2fB8_WpDp5Pq8D",
        "label": "360° — SmartPOS Mini N750"
      }
    ],
    "images": [
      {
        "src": "assets/img/nexi-smartpos/02.webp",
        "caption": "SmartPOS Cordless (N950K)",
        "kind": "render"
      },
      {
        "src": "assets/img/nexi-smartpos/03.webp",
        "caption": "SmartPOS Mini (N750)",
        "kind": "render"
      },
      {
        "src": "assets/img/nexi-smartpos/04.webp",
        "caption": "SmartPOS Mini (N750)",
        "kind": "render"
      },
      {
        "src": "assets/img/nexi-smartpos/01.webp",
        "caption": "SmartPOS Cordless (N950K)",
        "kind": "render"
      }
    ],
    "link": "https://www.nexi.it/it/pos/smartpos-cordless",
    "link2": "https://www.nexi.it/it/pos/smartpos-mini",
    "link2Label": "SmartPOS Mini on Nexi",
    "linkLabel": "SmartPOS Cordless on Nexi"
  },
  {
    "id": "sneaker",
    "title": "Sneaker — Product Visualisation",
    "order": 105,
    "section": "beyond",
    "featured": false,
    "hidden": false,
    "category": "Fashion · Product",
    "year": "",
    "role": "Texturing, lookdev, rendering and animation",
    "software": "",
    "concept": "",
    "studio": "",
    "summary": [
      "Full-CG product visualisation of a sneaker for fashion e-commerce and social content: material-accurate texturing of mesh, suede, leather and rubber, studio lookdev, a complete set of catalogue angles and a short product animation."
    ],
    "cover": "assets/img/sneaker/08.webp",
    "coverPos": "center",
    "heroVideo": "assets/video/sneaker/animation.mp4",
    "heroPoster": "assets/img/sneaker/anim-poster.webp",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/sneaker/01.webp",
        "caption": "Three-quarter view",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/02.webp",
        "caption": "Lateral",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/03.webp",
        "caption": "Medial",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/04.webp",
        "caption": "Back",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/05.webp",
        "caption": "Top",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/06.webp",
        "caption": "Outsole",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/07.webp",
        "caption": "Detail",
        "kind": "render"
      },
      {
        "src": "assets/img/sneaker/08.webp",
        "caption": "",
        "kind": "render"
      }
    ],
    "link": "",
    "linkLabel": ""
  },
  {
    "id": "gran-turismo",
    "title": "Gran Turismo",
    "order": 3.5,
    "section": "film",
    "featured": true,
    "hidden": false,
    "category": "Film · Hard surface",
    "year": 2023,
    "role": "Asset artist — hero vehicle refinement (tyres, brakes, back bumper), blue car, helicopter, podium and background buildings: modeling, UVs, texture, lookdev",
    "software": "",
    "concept": "",
    "studio": "UPP for Sony Pictures",
    "summary": [
      "Hero vehicle and environment assets for Neill Blomkamp's Gran Turismo at UPP, Prague.",
      "Final frames and wireframe or clay breakdowns from my reel. Each caption states my part of the shot."
    ],
    "cover": "assets/img/gran-turismo/01.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/gran-turismo/01.webp",
        "caption": "Hero GT-R — final shot",
        "kind": "render"
      },
      {
        "src": "assets/img/gran-turismo/02.webp",
        "caption": "Hero GT-R — tyres, brakes and back bumper refinement, wireframe",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/gran-turismo/03.webp",
        "caption": "Sim-rig car — final",
        "kind": "render"
      },
      {
        "src": "assets/img/gran-turismo/04.webp",
        "caption": "Sim-rig car — wireframe",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/gran-turismo/05.webp",
        "caption": "Helicopter — model & UVs",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/gran-turismo/06.webp",
        "caption": "Blue car — model & UVs",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/gran-turismo/07.webp",
        "caption": "Podium and background buildings — final",
        "kind": "render"
      },
      {
        "src": "assets/img/gran-turismo/08.webp",
        "caption": "Podium and background buildings — model, texture, lookdev",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/gran-turismo/09.webp",
        "caption": "Race-day environment — final",
        "kind": "render"
      },
      {
        "src": "assets/img/gran-turismo/10.webp",
        "caption": "Race-day environment — clay",
        "kind": "breakdown"
      }
    ],
    "reelAt": 16,
    "link": "",
    "linkLabel": "",
    "showInWork": true,
    "wide": true
  },
  {
    "id": "five-days-at-memorial",
    "title": "Five Days at Memorial",
    "order": 202,
    "section": "film",
    "featured": false,
    "hidden": false,
    "category": "Limited series · Hard surface",
    "year": 2022,
    "role": "Asset artist — main hospital building and surrounding houses: modeling and UVs",
    "software": "",
    "concept": "",
    "studio": "UPP for Apple TV+",
    "summary": [
      "Memorial Medical Center and the flooded New Orleans neighbourhood around it, built for the full-CG aerial shots of the series at UPP, Prague."
    ],
    "cover": "assets/img/five-days-at-memorial/01.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/five-days-at-memorial/01.webp",
        "caption": "Main building and houses — final",
        "kind": "render"
      },
      {
        "src": "assets/img/five-days-at-memorial/02.webp",
        "caption": "Main building and houses — clay",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/five-days-at-memorial/03.webp",
        "caption": "Flooded neighbourhood — final",
        "kind": "render"
      },
      {
        "src": "assets/img/five-days-at-memorial/04.webp",
        "caption": "Flooded neighbourhood — clay",
        "kind": "breakdown"
      }
    ],
    "reelAt": 48,
    "link": "",
    "linkLabel": ""
  },
  {
    "id": "the-rig-s2",
    "title": "The Rig · Season 2",
    "order": 203,
    "section": "film",
    "featured": false,
    "hidden": false,
    "category": "Series · Hard surface & environment",
    "year": 2025,
    "role": "3D generalist — rig interior: model, texture, lookdev and lighting (everything except the ice FX); ice environment sculpting",
    "software": "",
    "concept": "",
    "studio": "Alps Studios for Prime Video",
    "summary": [
      "Ice environment and the interior of the rig for Season 2 of The Rig, at Alps Studios, Turin."
    ],
    "cover": "assets/img/the-rig-s2/01.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/the-rig-s2/01.webp",
        "caption": "Rig interior — model, texture, lookdev, lighting (everything except ice FX)",
        "kind": "render"
      },
      {
        "src": "assets/img/the-rig-s2/02.webp",
        "caption": "Rig interior — clay with ice",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/the-rig-s2/03.webp",
        "caption": "Ice environment — sculpting",
        "kind": "render"
      },
      {
        "src": "assets/img/the-rig-s2/04.webp",
        "caption": "Ice environment — shot",
        "kind": "render"
      },
      {
        "src": "assets/img/the-rig-s2/05.webp",
        "caption": "Rig on the ice — top view",
        "kind": "breakdown"
      }
    ],
    "reelAt": 80,
    "link": "",
    "linkLabel": ""
  },
  {
    "id": "carry-on",
    "title": "Carry-On",
    "order": 204,
    "section": "film",
    "featured": false,
    "hidden": false,
    "category": "Feature film · Hard surface",
    "year": 2024,
    "role": "Asset artist — airport baggage train, carts and part of the airport environment: model and texture",
    "software": "",
    "concept": "",
    "studio": "UPP for Netflix",
    "summary": [
      "Airport apron assets for the Netflix thriller Carry-On at UPP, Prague: the baggage train, carts and part of the surrounding airport environment."
    ],
    "cover": "assets/img/carry-on/01.webp",
    "coverPos": "center",
    "turntables": [],
    "images": [
      {
        "src": "assets/img/carry-on/01.webp",
        "caption": "Airport apron — train, cart and environment, final",
        "kind": "render"
      },
      {
        "src": "assets/img/carry-on/02.webp",
        "caption": "Train and cart — clay",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/carry-on/03.webp",
        "caption": "Asset breakdown — plane, train, carts, vehicles",
        "kind": "breakdown"
      },
      {
        "src": "assets/img/carry-on/04.webp",
        "caption": "Airport environment — clay",
        "kind": "breakdown"
      }
    ],
    "reelAt": 92,
    "link": "",
    "linkLabel": ""
  }
];
