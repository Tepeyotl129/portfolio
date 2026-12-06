/* Site settings: edit text, links and credits here, without touching the HTML. */
window.SiteConfig = {
  name: 'Andrea Bellini',
  tagline: '3D Generalist · VFX & Real-Time Assets',
  location: 'Turin, Italy',
  email: 'andrea.bellinivfx@gmail.com',
  phone: '+39 370 306 7784',
  linkedin: 'https://www.linkedin.com/in/andreabellini-vfx/',
  artstation: 'https://www.artstation.com/maudit',
  vimeoId: '911814359',
  vimeoUrl: 'https://vimeo.com/911814359',
  reelPoster: 'assets/img/reel-poster.jpg',
  cvUrl: 'assets/Andrea_Bellini_CV.pdf',
  photoUrl: '', /* e.g. assets/img/andrea.jpg: leave empty to show initials */
  bio: [
    '3D Generalist with 8+ years in VFX and real-time production. I specialise in hard-surface and organic modeling, lighting and look-development for film, TV and interactive media.',
    'I have built hero assets for Netflix originals and major studio features, from photoreal vehicles for <em>Gran Turismo</em> to sets and environments for animation, and I currently model and texture vehicles for a AAA Unreal Engine game.'
  ],
  software: ['Blender', 'ZBrush', 'Houdini · Solaris/USD', 'Maya', 'Unreal Engine', 'Substance Painter', 'Marvelous Designer', 'Arnold', 'Karma', 'Nuke'],
  credits: [
    ['Gran Turismo', 'Sony Pictures', 'UPP'],
    ['Conclave', 'Focus Features', 'UPP'],
    ['Extraction 2', 'Netflix', 'UPP'],
    ['Carry-On', 'Netflix', 'UPP'],
    ['Five Days at Memorial', 'Apple TV+', 'UPP'],
    ['The Rig · Season 2', 'Prime Video', 'Alps Studios'],
    ['Those About to Die · titles', 'Peacock', 'Alps Studios'],
    ['Woodwalkers', 'Feature film', 'Alps Studios']
  ],
  experience: [
    ['2026 —', 'Senior Asset Artist', 'Forge Studios'],
    ['2025', 'Senior Environment / Set Artist', 'DogHead Animation'],
    ['2024 —', 'Freelance 3D Generalist', 'Turin'],
    ['2024', '3D Generalist', 'Alps Studios'],
    ['2022 – 24', 'Mid Asset Artist', 'UPP, Prague'],
    ['2020 – 21', 'Junior 3D Modeler', 'Rainbow CGI']
  ]
};
window.PortfolioProjects = [
  {
    "id": "elf",
    "title": "Elf",
    "type": "Character · Real-time",
    "year": 2025,
    "cover": "assets/img/elf/01.jpg",
    "coverPos": "4% center",
    "tools": "ZBrush · Substance Painter · Unreal Engine 5",
    "description": [
      "Thrilled to share my latest personal project! As a huge Harry Potter fan, I was instantly captivated by this amazing concept from Rob Bliss (https://www.robbliss.com/images/RB-Film-Gallery/Rob-Bliss-Film-107.jpeg) and knew I had to bring this character to life.",
      "While initially planned for Arnold, I decided to challenge myself by transitioning the project to Unreal Engine as part of my learning journey. To my pleasant surprise, the transfer was smoother than expected!",
      "I'm incredibly satisfied with the outcome for my first Unreal Engine project and already eager to dive into my next. The real-time look development stage and Path Tracing render for greater quality were game-changers for me.",
      "Hope you like it!",
      "https://www.artstation.com/robbliss"
    ],
    "artstation": "https://www.artstation.com/artwork/zxqP66",
    "images": [
      {
        "src": "assets/img/elf/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/04.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/05.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/06.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/07.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/elf/08.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "jewelry-box",
    "title": "Jewelry Box",
    "type": "Real-time asset",
    "year": 2026,
    "cover": "assets/img/jewelry-box/02.jpg",
    "coverPos": "72% center",
    "tools": "Blender · ZBrush · Marmoset Toolbag · Substance Painter · Unreal Engine 5 · DaVinci Resolve",
    "description": [
      "Hello! I’m happy to share my latest personal project.",
      "This project started as a test of a full high-poly to low-poly workflow for real-time.",
      "I made a simple blockout in Blender, then sculpted the high-poly elements in ZBrush. I created the low poly (2,500 tris) and UVs in Blender, baked the utility maps in Marmoset Toolbag, and textured the asset in Substance Painter.",
      "I then rigged the asset with a simple armature in Blender, created a basic opening animation, and imported it into Unreal Engine 5 as a skeletal mesh. In Unreal, I did some look-dev, including a subtle fuzz mask for the velvet material, and set everything up for rendering.",
      "Finally, I did some compositing and grading in DaVinci Resolve for the first beauty shot."
    ],
    "artstation": "https://www.artstation.com/artwork/zzzdb2",
    "images": [
      {
        "src": "assets/img/jewelry-box/01.jpg",
        "caption": "Still – Unreal Engine 5 (Lumen)"
      },
      {
        "src": "assets/img/jewelry-box/02.jpg",
        "caption": "Still – Unreal Engine 5 (Lumen)"
      },
      {
        "src": "assets/img/jewelry-box/03.jpg",
        "caption": "Still – Unreal Engine 5 (Lumen)"
      },
      {
        "src": "assets/img/jewelry-box/04.jpg",
        "caption": "Breakdown: 2,500 tris · 1 material · 1 texture set 2K"
      },
      {
        "src": "assets/img/jewelry-box/05.jpg",
        "caption": "High-poly sculpt – ZBrush"
      },
      {
        "src": "assets/img/jewelry-box/06.jpg",
        "caption": "High-poly sculpt – ZBrush"
      }
    ]
  },
  {
    "id": "hakkerskaldyr",
    "title": "Hakkerskaldyr",
    "type": "Creature",
    "year": 2024,
    "cover": "assets/img/hakkerskaldyr/05.jpg",
    "coverPos": "center 25%",
    "tools": "ZBrush · Substance Painter",
    "description": [
      "Hello! i'm really happy to finally post this character. The goal was to design a creature that would belong in the world of LOTR."
    ],
    "artstation": "https://www.artstation.com/artwork/wrJ6BZ",
    "images": [
      {
        "src": "assets/img/hakkerskaldyr/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/hakkerskaldyr/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/hakkerskaldyr/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/hakkerskaldyr/04.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/hakkerskaldyr/05.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/hakkerskaldyr/06.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "portrait",
    "title": "Portrait",
    "type": "Likeness · Grooming",
    "year": 2022,
    "cover": "assets/img/portrait/01.jpg",
    "coverPos": "center 35%",
    "tools": "ZBrush · TexturingXYZ · XGen · Maya · Arnold",
    "description": [
      "Hi! Here's my latest personal work. This was an exercise to get more familiar using TexturingXYZ workflow and get better with xgen. Modeled in Zbrush and rendered in Arnold. Hope you like it!"
    ],
    "artstation": "https://www.artstation.com/artwork/NG2qkq",
    "images": [
      {
        "src": "assets/img/portrait/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/portrait/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/portrait/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/portrait/04.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "mountain",
    "title": "Mountain",
    "type": "Environment · USD",
    "year": 2026,
    "cover": "assets/img/mountain/cover.jpg",
    "coverPos": "45% center",
    "tools": "Houdini (Solaris / USD) · Karma · Megascans · Fusion",
    "description": [
      "Hello! I’m excited to share my first personal environment project. To push myself even further, this was also my first time working with a USD-based workflow in Houdini.",
      "The project was made entirely in Houdini and Fusion (DaVinci Resolve) for comp. For the scattering, i used Megascan assets. Unfortunately i had to render with low samples because my machine was begging for mercy and I didn't want the renders to take more than a night's sleep , but I'm still satisfied with the result.",
      "Anyway, i put some time to put together a small breakdown of the process. Hope you guys like it!"
    ],
    "artstation": "https://www.artstation.com/artwork/zxZ006",
    "images": [
      {
        "src": "assets/img/mountain/01.jpg",
        "caption": "References"
      },
      {
        "src": "assets/img/mountain/02.jpg",
        "caption": "Background Breakdown"
      },
      {
        "src": "assets/img/mountain/03.jpg",
        "caption": "Foreground Breakdown"
      },
      {
        "src": "assets/img/mountain/04.jpg",
        "caption": "Foreground Material Setup"
      },
      {
        "src": "assets/img/mountain/05.jpg",
        "caption": "Procedural House Setup"
      },
      {
        "src": "assets/img/mountain/06.jpg",
        "caption": "Solaris Setup"
      },
      {
        "src": "assets/img/mountain/07.jpg",
        "caption": "Grass Component Builder with Variants"
      }
    ]
  },
  {
    "id": "ichigo",
    "title": "Ichigo",
    "type": "Character · Work in progress",
    "year": 2024,
    "cover": "assets/img/ichigo/01.jpg",
    "coverPos": "center 15%",
    "tools": "ZBrush · Maya · Substance Painter",
    "description": [
      "Bleach: Ichigo - WIP This project is inspired by one of my all-time favorite anime series, Bleach, specifically based on Ichigo. For this project, my goal is to create a highly realistic version of Ichigo that could fit seamlessly into a live-action Bleach movie. It’s been a fun challenge trying to reimagine the anime aesthetic in a way that feels believable in a real-world setting. I’ll keep you posted as the project evolves."
    ],
    "artstation": "https://www.artstation.com/artwork/P6Gm8L",
    "images": [
      {
        "src": "assets/img/ichigo/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/ichigo/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/ichigo/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/ichigo/04.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "mordred",
    "title": "Mordred",
    "type": "Stylized character",
    "year": 2019,
    "cover": "assets/img/mordred/02.jpg",
    "coverPos": "center 40%",
    "tools": "ZBrush · Maya · Substance Painter",
    "description": [
      "Hi! This is a project started for the last AS challenge that i didn't bring till the end, however, i've decided to finish it anyway and i'm very happy for that because i've learned a lot during the process. The concept is from the amazing Tony Sart: https://www.artstation.com/artwork/oOd3Kz Enjoy!"
    ],
    "artstation": "https://www.artstation.com/artwork/BmLVm4",
    "images": [
      {
        "src": "assets/img/mordred/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/mordred/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/mordred/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/mordred/04.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/mordred/05.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/mordred/06.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/mordred/07.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "gebaur-storer",
    "title": "Gebaur Störer",
    "type": "Hard-surface",
    "year": 2019,
    "cover": "assets/img/gebaur-storer/03.jpg",
    "coverPos": "center",
    "tools": "Maya (Sub-D) · Substance Painter",
    "description": [
      "Hi! New personal project to exercise my sub-d modeling skill. The model is based on the amazing concept by Lars Sowig: https://www.artstation.com/artwork/XB1Km0"
    ],
    "artstation": "https://www.artstation.com/artwork/XB8WVD",
    "images": [
      {
        "src": "assets/img/gebaur-storer/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/gebaur-storer/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/gebaur-storer/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/gebaur-storer/04.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/gebaur-storer/05.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "faun",
    "title": "Pan's Labyrinth Faun",
    "type": "Stylized character",
    "year": 2018,
    "cover": "assets/img/faun/01.jpg",
    "coverPos": "center",
    "tools": "ZBrush",
    "description": [
      "Hi! This is the faun of the movie Pan's Labyrinth. This character is based on a concept by Piper Thibodeau. https://www.artstation.com/artwork/QXP5l Started as a speed sculpt exercise, i decided to finalyze the model because i was really liking the aesthetics that Piper gave to this character!"
    ],
    "artstation": "https://www.artstation.com/artwork/XBew0a",
    "images": [
      {
        "src": "assets/img/faun/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/faun/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/faun/03.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "minotaur",
    "title": "Minotaur",
    "type": "Anatomy study",
    "year": 2024,
    "cover": "assets/img/minotaur/01.jpg",
    "coverPos": "58% 30%",
    "tools": "ZBrush",
    "description": [
      "Quick Anatomy study."
    ],
    "artstation": "https://www.artstation.com/artwork/5W18AA",
    "images": [
      {
        "src": "assets/img/minotaur/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/minotaur/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/minotaur/03.jpg",
        "caption": ""
      }
    ]
  },
  {
    "id": "anatomy-study",
    "title": "Anatomy Study",
    "type": "Anatomy study",
    "year": 2020,
    "cover": "assets/img/anatomy-study/06.jpg",
    "coverPos": "58% center",
    "tools": "ZBrush",
    "description": [
      "Small project to get better at anatomy."
    ],
    "artstation": "https://www.artstation.com/artwork/e0bwWP",
    "images": [
      {
        "src": "assets/img/anatomy-study/01.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/anatomy-study/02.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/anatomy-study/03.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/anatomy-study/04.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/anatomy-study/05.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/anatomy-study/06.jpg",
        "caption": ""
      },
      {
        "src": "assets/img/anatomy-study/07.jpg",
        "caption": ""
      }
    ]
  }
];
