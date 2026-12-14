// ===========================
// DATA: INTRO SLIDESHOW
// ===========================
const SLIDES = [
  {
    kicker: "Meet the Monkey",
    title: "Among the Most Intelligent New World Monkeys",
    image: "assets/capuchin-photo.jpg",
    imageAlt:
      "Wild white-headed capuchin monkey perched in leafy branches showing its dark cap of hair and white facial markings",
    sticker: "Slide 1 of 3",
    showTraits: true,
    bodyHtml: `
      <p>
        Capuchins are round-headed, stockily built monkeys famous for their problem-solving skills and
        dexterous hands.
      </p>
      <ul>
        <li><strong>Body &amp; Tail:</strong> 30–55 cm (12–22 in) body length, with a fully haired prehensile tail of about the same length.</li>
        <li><strong>Hands Built for Tools:</strong> Opposable thumbs let them grip, lift, and inspect objects carefully.</li>
        <li><strong>Appearance:</strong> Named for their dark "caps" of hair resembling Capuchin monks' cowls, with fur from pale to dark brown or black and white facial markings in some species.</li>
      </ul>
      <blockquote class="slide-quote">
        “Capuchins, considered among the most intelligent of the New World monkeys, are named for their ‘caps’ of hair, which resemble the cowls of Capuchin monks.”, Britannica
      </blockquote>
    `
  },
  {
    kicker: "The Foraging Problem",
    title: "When Teeth Aren't Enough to Eat a Hard Nut",
    image: "assets/slide-2-photo.png",
    imageAlt:
      "Wild white-headed capuchin monkey showing its dexterous opposable hand while gripping a branch",
    sticker: "Slide 2 of 3",
    showTraits: false,
    bodyHtml: `
      <p>
        Capuchins that spend time on the forest floor encounter nutrient-rich palm nuts sealed inside
        shells too tough for their teeth or fingers alone.
      </p>
      <ul>
        <li><strong>Learning Through Observation:</strong> Young capuchins watch experienced adults and experiment with objects around them.</li>
        <li><strong>Evaluating Objects:</strong> Not every stick or pebble works, so capuchins must figure out <em>which</em> materials can actually crack a shell.</li>
      </ul>
    `
  },
  {
    kicker: "Scientific Discovery",
    title: "Hammers & Anvils in the Wild",
    image: "assets/slide-3-photo.jpg",
    imageAlt:
      "Wild bearded capuchin monkey standing bipedally holding a heavy stone hammer above a nut on a log anvil",
    sticker: "Slide 3 of 3",
    showTraits: false,
    bodyHtml: `
      <p>
        Researchers studying wild bearded capuchin monkeys discovered they don't just grab random rocks, and instead deliberately match a <strong>hammer</strong> with an <strong>anvil</strong>.
      </p>
      <blockquote class="slide-quote">
        “We recently discovered that wild capuchins with terrestrial habits use hammers to crack open nuts on anvils.”, Visalberghi et al.
      </blockquote>
      <p>
        In other words, a capuchin pairs a <strong>heavy, blunt object</strong> with a <strong>flat, sturdy surface</strong>.
        Ready to step into the capuchin's shoes and choose the right tools yourself?
      </p>
    `
  }
];

const TRAIT_INFO = {
  cap: 'Named for the dark "cap" of hair on their heads, resembling the cowls of Capuchin monks.',
  thumbs: "Opposable thumbs give capuchins a strong, precise grip to lift heavy stones with both hands.",
  tail: "A fully haired prehensile tail about 30–55 cm long helps them balance while standing or climbing.",
  size: "Compact, stocky body (30–55 cm / 12–22 inches), meaning lifting a 1 kg rock takes real effort and smart selection!"
};

// ===========================
// DATA: CUTOUT SVG GRAPHICS
// ===========================
const SURFACE_DATA = [
  {
    id: "dirt",
    name: "Soft Forest Dirt",
    meta: "Spongy & loose",
    quality: "bad",
    anim: "sink",
    thoughtFail:
      "Hmm... every time I hit the nut on soft dirt and leaves, the nut just sinks into the ground! The soft soil absorbs all the force instead of cracking the shell.",
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M12 52 Q50 26 120 30 Q190 26 228 52 Q232 66 210 66 L30 66 Q8 66 12 52 Z"
              fill="#8a6242" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M12 52 Q50 26 120 30 Q190 26 228 52 Q232 66 210 66 L30 66 Q8 66 12 52 Z"
              fill="#8a6242" stroke="#4f3420" stroke-width="2.5" />
        <ellipse cx="62" cy="44" rx="14" ry="5" fill="#5e7f3f" transform="rotate(-12 62 44)" />
        <ellipse cx="172" cy="43" rx="15" ry="5" fill="#6f8f47" transform="rotate(14 172 43)" />
        <circle cx="95" cy="52" r="3" fill="#5c3d28" />
        <circle cx="140" cy="48" r="2.5" fill="#5c3d28" />
      </svg>
    `
  },
  {
    id: "root",
    name: "Sloped Tree Root",
    meta: "Round & tilted",
    quality: "bad",
    anim: "roll",
    thoughtFail:
      "Whoa—watch out! Because this root is rounded and tilted, the nut keeps rolling off the side before I can land a clean hit. I need a flat spot!",
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M16 58 C45 18, 130 14, 224 48 C230 56, 222 65, 206 64 C136 44, 65 48, 28 65 C18 66, 12 62, 16 58 Z"
              fill="#9e6d43" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M16 58 C45 18, 130 14, 224 48 C230 56, 222 65, 206 64 C136 44, 65 48, 28 65 C18 66, 12 62, 16 58 Z"
              fill="#9e6d43" stroke="#4f331c" stroke-width="2.5" />
        <path d="M56 38 Q115 26 178 44" fill="none" stroke="#6c4526" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `
  },
  {
    id: "anvil",
    name: "Flat Stone Anvil",
    meta: "Hard & level",
    quality: "good",
    anim: "wobble",
    thoughtGood:
      "Yes! This broad, flat rock doesn't budge or tilt at all. It makes a sturdy anvil—when I strike downward, all the energy will go straight into the nut!",
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M18 36 L44 20 L196 20 L224 38 L212 62 L28 62 Z"
              fill="#8e9498" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M18 36 L44 20 L196 20 L224 38 L212 62 L28 62 Z"
              fill="#8e9498" stroke="#3f4549" stroke-width="2.5" stroke-linejoin="round" />
        <polygon points="44,20 196,20 218,35 22,35" fill="#adb3b7" />
        <line x1="65" y1="28" x2="108" y2="28" stroke="#757c80" stroke-width="2" stroke-linecap="round" />
        <line x1="145" y1="48" x2="188" y2="48" stroke="#63696d" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `
  }
];

const ROUND_TOOLS = {
  1: [
    {
      id: "pebble",
      name: "Tiny Pebble",
      meta: "~40 g • Too light",
      weight: "Too Light",
      hardness: "Hard",
      shape: "Round",
      success: false,
      unlocks: [],
      burstText: "Tap... nothing!",
      thoughtPick:
        "Let's try this little pebble. It's super easy to pick up with one hand—let's see if it's heavy enough.",
      thoughtStrike:
        "Tap, tap... not even a scratch! A tiny pebble doesn't have enough mass or weight to crack a tough palm nut. I need something noticeably heavier.",
      svg: `
        <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
          <ellipse cx="45" cy="36" rx="18" ry="13" fill="#a5aab0" stroke="#ffffff" stroke-width="5" />
          <ellipse cx="45" cy="36" rx="18" ry="13" fill="#a5aab0" stroke="#474c52" stroke-width="2.5" />
          <ellipse cx="39" cy="31" rx="6" ry="3" fill="#c7ccd1" />
        </svg>
      `
    },
    {
      id: "stick",
      name: "Rotten Wood Chunk",
      meta: "Soft & spongy",
      weight: "Light-Medium",
      hardness: "Too Soft",
      shape: "Blunt",
      success: false,
      unlocks: [],
      burstText: "Thud! Splinter...",
      thoughtPick:
        "This chunk of wood is bigger than the pebble. Let's test if it's strong enough when it hits.",
      thoughtStrike:
        "Ugh! The wood feels spongy and started splintering against the shell. Soft material cushions the blow instead of breaking the nut!",
      svg: `
        <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
          <path d="M16 30 L68 20 L76 42 L22 52 Z" fill="#8b5e3c" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
          <path d="M16 30 L68 20 L76 42 L22 52 Z" fill="#8b5e3c" stroke="#462d1b" stroke-width="2.5" stroke-linejoin="round" />
          <line x1="28" y1="36" x2="62" y2="29" stroke="#5d3b22" stroke-width="2.5" stroke-linecap="round" />
          <line x1="34" y1="43" x2="58" y2="38" stroke="#5d3b22" stroke-width="2" stroke-linecap="round" />
        </svg>
      `
    },
    {
      id: "sandstone",
      name: "Sharp Flaky Rock",
      meta: "Brittle & pointed",
      weight: "Medium",
      hardness: "Brittle",
      shape: "Sharp Edge",
      success: false,
      unlocks: [],
      burstText: "Crack! Rock chipped!",
      thoughtPick:
        "This rock has some weight to it, though it looks crumbly with sharp jagged edges. Let's test it carefully.",
      thoughtStrike:
        "Ouch—pieces of the rock flaked off and the pointed edge glanced sideways off the nut! Wild capuchins avoid brittle stones and sharp points, choosing solid blunt faces instead.",
      svg: `
        <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
          <polygon points="18,48 34,14 66,22 76,50 45,58" fill="#c79563" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
          <polygon points="18,48 34,14 66,22 76,50 45,58" fill="#c79563" stroke="#5e3e1f" stroke-width="2.5" stroke-linejoin="round" />
          <polyline points="34,14 44,34 62,42" fill="none" stroke="#6d4723" stroke-width="2.2" />
        </svg>
      `
    },
    {
      id: "quartzite",
      name: "Heavy Blunt Quartzite",
      meta: "~1 kg • Solid & flat",
      weight: "Heavy (Effective!)",
      hardness: "Very Hard",
      shape: "Blunt Face",
      success: true,
      unlocks: ["weight", "hardness", "blunt"],
      burstText: "CRACK!! Dinner!",
      thoughtPick:
        "Whoa, this stone feels dense and heavy in both hands! It's super solid and has a wide, blunt bottom that won't slip or shatter.",
      thoughtStrike:
        "CRACK!! One clean strike with this heavy, blunt quartzite stone on the flat anvil split the shell right open! Look at that kernel inside—weight + hardness + bluntness + a flat anvil works every time!",
      svg: `
        <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
          <path d="M16 44 C14 24, 30 14, 48 14 C68 14, 78 26, 74 46 C71 56, 22 57, 16 44 Z"
                fill="#737982" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
          <path d="M16 44 C14 24, 30 14, 48 14 C68 14, 78 26, 74 46 C71 56, 22 57, 16 44 Z"
                fill="#737982" stroke="#2f343a" stroke-width="2.5" />
          <path d="M27 26 Q45 20 60 27" fill="none" stroke="#a0a7b0" stroke-width="3" stroke-linecap="round" />
          <line x1="25" y1="49" x2="65" y2="49" stroke="#4e5359" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      `
    }
  ],
  2: [
    {
      id: "pumice",
      name: "Large Hollow-Feeling Rock",
      meta: "Big size, surprisingly light!",
      weight: "Deceptively Light",
      hardness: "Porous",
      shape: "Blunt",
      success: false,
      unlocks: [],
      burstText: "Bounce... too light!",
      thoughtPick:
        "Wait—this rock looks huge! Let me lift it with my hands to check... huh, it feels weirdly light and airy inside.",
      thoughtStrike:
        "Just as I suspected! Even though it's big, it's way too light and porous to break the shell. Wild capuchins don't get fooled by size—they lift and tap stones to judge real weight!",
      svg: `
        <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
          <path d="M12 42 C10 18, 30 10, 50 11 C72 12, 82 26, 78 46 C74 58, 18 58, 12 42 Z"
                fill="#d6ccb8" stroke="#ffffff" stroke-width="5" />
          <path d="M12 42 C10 18, 30 10, 50 11 C72 12, 82 26, 78 46 C74 58, 18 58, 12 42 Z"
                fill="#d6ccb8" stroke="#6a6050" stroke-width="2.5" />
          <circle cx="34" cy="28" r="3" fill="#9c917e" />
          <circle cx="52" cy="24" r="2.5" fill="#9c917e" />
          <circle cx="60" cy="39" r="3.5" fill="#9c917e" />
          <circle cx="38" cy="43" r="2.5" fill="#9c917e" />
        </svg>
      `
    },
    {
      id: "dense-cobble",
      name: "Compact Dense River Stone",
      meta: "Smaller size, heavy & solid!",
      weight: "High Density (Effective!)",
      hardness: "Very Hard",
      shape: "Blunt Face",
      success: true,
      unlocks: ["density"],
      burstText: "SMASH!! Smart choice!",
      thoughtPick:
        "This stone is slightly smaller than the pale one, but when I lift it—wow! It's heavy and packed with dense rock.",
      thoughtStrike:
        "SMASH!! By testing weight instead of judging by looks alone, I picked the denser, effective hammer! That's real problem-solving in action.",
      svg: `
        <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
          <path d="M22 44 C20 26, 33 18, 46 18 C61 18, 70 28, 68 44 C66 54, 26 54, 22 44 Z"
                fill="#525c66" stroke="#ffffff" stroke-width="5" />
          <path d="M22 44 C20 26, 33 18, 46 18 C61 18, 70 28, 68 44 C66 54, 26 54, 22 44 Z"
                fill="#525c66" stroke="#22282e" stroke-width="2.5" />
          <ellipse cx="42" cy="27" rx="9" ry="3.5" fill="#7c8792" />
        </svg>
      `
    }
  ]
};

// ===========================
// CHALLENGE 2: DIGGING HARD SOIL
// ===========================
const SOIL_SURFACES = [
  {
    id: "soil-roots",
    name: "Hard-Packed Root Mound",
    meta: "Roots & storage organs",
    quality: "good",
    thoughtPick:
      "I see dry stems poking out of sun-baked earth! Beneath this hard crust are crunchy roots and underground storage organs (tubers), plus juicy insects.",
    targetClosedSvg: `
      <svg viewBox="0 0 220 90" preserveAspectRatio="xMidYMid meet">
        <path d="M18 76 Q55 34 110 38 Q165 34 202 76 Z" fill="#9a6b43" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M18 76 Q55 34 110 38 Q165 34 202 76 Z" fill="#9a6b43" stroke="#4f331c" stroke-width="2.5" />
        <path d="M108 38 C108 20, 120 12, 132 14 C126 24, 118 30, 112 38 Z" fill="#5e8c45" stroke="#2e4d20" stroke-width="2" />
        <path d="M106 38 C100 22, 88 18, 80 22 C90 28, 98 33, 104 38 Z" fill="#72a354" stroke="#2e4d20" stroke-width="2" />
        <polyline points="62,56 78,48 92,60" fill="none" stroke="#5b3b20" stroke-width="2.2" stroke-linecap="round" />
        <polyline points="134,50 152,58 164,48" fill="none" stroke="#5b3b20" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    `,
    targetSolvedSvg: `
      <svg viewBox="0 0 230 92" preserveAspectRatio="xMidYMid meet">
        <!-- Broken soil clumps -->
        <path d="M16 80 L48 56 L84 72 L144 70 L180 54 L214 80 Z" fill="#825634" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" />
        <path d="M16 80 L48 56 L84 72 L144 70 L180 54 L214 80 Z" fill="#825634" stroke="#462b17" stroke-width="2.2" />
        <!-- Underground storage organ (tuber) & roots -->
        <ellipse cx="78" cy="48" rx="22" ry="13" transform="rotate(-14 78 48)" fill="#e2b46d" stroke="#ffffff" stroke-width="4" />
        <ellipse cx="78" cy="48" rx="22" ry="13" transform="rotate(-14 78 48)" fill="#e2b46d" stroke="#754c19" stroke-width="2.2" />
        <path d="M56 54 Q40 66 28 60 M96 42 Q112 32 120 22" fill="none" stroke="#b9833e" stroke-width="3" stroke-linecap="round" />
        <!-- Beetle / Insect -->
        <ellipse cx="144" cy="48" rx="13" ry="9" fill="#3c5e3a" stroke="#ffffff" stroke-width="3.5" />
        <ellipse cx="144" cy="48" rx="13" ry="9" fill="#3c5e3a" stroke="#1e301d" stroke-width="2" />
        <path d="M135 42 L129 35 M144 39 L144 32 M153 42 L159 35 M135 54 L129 61 M153 54 L159 61" stroke="#1e301d" stroke-width="2" stroke-linecap="round" />
        <!-- Small spider -->
        <circle cx="186" cy="46" r="7" fill="#3a2c26" stroke="#ffffff" stroke-width="3" />
        <circle cx="186" cy="46" r="7" fill="#3a2c26" />
        <path d="M180 42 L170 36 M179 46 L168 48 M180 50 L172 58 M192 42 L202 36 M193 46 L204 48 M192 50 L200 58" stroke="#3a2c26" stroke-width="2" stroke-linecap="round" />
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M18 62 Q55 24 120 28 Q185 24 222 62 Z" fill="#9a6b43" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M18 62 Q55 24 120 28 Q185 24 222 62 Z" fill="#9a6b43" stroke="#4f331c" stroke-width="2.5" />
        <path d="M120 28 C122 14, 134 10, 142 14 C135 22, 128 25, 120 28 Z" fill="#639647" />
        <polyline points="68,46 86,38 102,50" fill="none" stroke="#5b3b20" stroke-width="2.2" />
      </svg>
    `
  },
  {
    id: "soil-burrow",
    name: "Sun-Baked Burrow Crust",
    meta: "Insects & spiders",
    quality: "good",
    thoughtPick:
      "Look closely at this sealed burrow lid in the hard soil—insects and trapdoor spiders hide right underneath the tough crust!",
    targetClosedSvg: `
      <svg viewBox="0 0 220 90" preserveAspectRatio="xMidYMid meet">
        <path d="M16 76 Q65 42 110 44 Q155 42 204 76 Z" fill="#a8764a" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M16 76 Q65 42 110 44 Q155 42 204 76 Z" fill="#a8764a" stroke="#4f331c" stroke-width="2.5" />
        <ellipse cx="110" cy="54" rx="26" ry="8" fill="#6c4728" stroke="#4a2e16" stroke-width="2" />
        <polyline points="48,62 66,54 78,64" fill="none" stroke="#5b3b20" stroke-width="2.2" />
        <polyline points="146,56 162,64 176,55" fill="none" stroke="#5b3b20" stroke-width="2.2" />
      </svg>
    `,
    targetSolvedSvg: `
      <svg viewBox="0 0 230 92" preserveAspectRatio="xMidYMid meet">
        <path d="M16 80 L54 58 L92 72 L138 72 L176 56 L214 80 Z" fill="#825634" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" />
        <path d="M16 80 L54 58 L92 72 L138 72 L176 56 L214 80 Z" fill="#825634" stroke="#462b17" stroke-width="2.2" />
        <!-- Spider -->
        <circle cx="82" cy="46" r="10" fill="#2d221d" stroke="#ffffff" stroke-width="4" />
        <circle cx="82" cy="46" r="10" fill="#2d221d" />
        <circle cx="94" cy="48" r="6" fill="#44332b" />
        <path d="M76 40 L60 32 M74 46 L58 46 M76 52 L62 60 M88 39 L104 32 M90 45 L108 42 M88 53 L102 62" stroke="#2d221d" stroke-width="2.6" stroke-linecap="round" />
        <!-- Grub / Insect -->
        <ellipse cx="145" cy="50" rx="16" ry="8" fill="#d9c679" stroke="#ffffff" stroke-width="3.5" />
        <ellipse cx="145" cy="50" rx="16" ry="8" fill="#d9c679" stroke="#756124" stroke-width="2" />
        <path d="M138 43 L138 57 M146 42 L146 58 M154 44 L154 56" stroke="#8a7430" stroke-width="1.8" />
        <!-- Root piece -->
        <path d="M180 56 Q196 42 208 32" fill="none" stroke="#c89048" stroke-width="6" stroke-linecap="round" />
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M18 62 Q65 30 120 32 Q175 30 222 62 Z" fill="#a8764a" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M18 62 Q65 30 120 32 Q175 30 222 62 Z" fill="#a8764a" stroke="#4f331c" stroke-width="2.5" />
        <ellipse cx="120" cy="44" rx="28" ry="8" fill="#6c4728" />
      </svg>
    `
  }
];

const SOIL_TOOLS = [
  {
    id: "bare-hands",
    name: "Bare Fingers Only",
    meta: "No tool • Soft nails",
    weight: "None",
    hardness: "Too Soft",
    shape: "Fingers",
    success: false,
    unlocks: [],
    burstText: "Ow! Too hard!",
    thoughtPick:
      "Can I just scratch through this baked dirt with my fingers? Let's test how hard the ground is.",
    thoughtStrike:
      "Ow! The sun-baked soil is way too compacted for bare fingers. Without a stone tool, I'd wear down my nails before reaching the roots and spiders!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <path d="M26 52 L24 30 C24 25, 31 25, 31 30 L32 38 L34 20 C34 15, 41 15, 41 20 L42 36 L45 18 C45 13, 52 13, 52 18 L52 36 L56 24 C56 19, 63 19, 63 24 L61 46 C60 55, 32 58, 26 52 Z"
              fill="#6a4835" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M26 52 L24 30 C24 25, 31 25, 31 30 L32 38 L34 20 C34 15, 41 15, 41 20 L42 36 L45 18 C45 13, 52 13, 52 18 L52 36 L56 24 C56 19, 63 19, 63 24 L61 46 C60 55, 32 58, 26 52 Z"
              fill="#6a4835" stroke="#2f1e14" stroke-width="2.2" />
      </svg>
    `
  },
  {
    id: "thin-twig",
    name: "Dry Thin Twig",
    meta: "Fragile • Snaps easily",
    weight: "Very Light",
    hardness: "Brittle",
    shape: "Thin",
    success: false,
    unlocks: [],
    burstText: "Snap! Broke!",
    thoughtPick:
      "Maybe this dry twig can poke into the hard soil? Let's press down and see.",
    thoughtStrike:
      "Snap! The thin dry twig broke right in half against the hard soil crust. It doesn't have the strength or weight to break compacted earth.",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <path d="M16 52 L72 18" stroke="#ffffff" stroke-width="10" stroke-linecap="round" />
        <path d="M16 52 L72 18" stroke="#7d5333" stroke-width="5" stroke-linecap="round" />
        <path d="M46 34 L58 20" stroke="#7d5333" stroke-width="3.5" stroke-linecap="round" />
      </svg>
    `
  },
  {
    id: "leafy-branch",
    name: "Bendy Leafy Branch",
    meta: "Too flexible to dig",
    weight: "Light",
    hardness: "Flexible",
    shape: "Bushy",
    success: false,
    unlocks: [],
    burstText: "Bend... no dig!",
    thoughtPick:
      "This green branch is thicker than the dry twig—let's see if it breaks up the dirt.",
    thoughtStrike:
      "Nope! The green branch just bends and sweeps dust around. To break up hard soil, I need a heavy, rigid stone!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <path d="M14 54 Q44 38 74 20" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" />
        <path d="M14 54 Q44 38 74 20" fill="none" stroke="#6f4c2c" stroke-width="5" stroke-linecap="round" />
        <ellipse cx="46" cy="24" rx="10" ry="5" transform="rotate(-30 46 24)" fill="#5b8c42" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="46" cy="24" rx="10" ry="5" transform="rotate(-30 46 24)" fill="#5b8c42" />
        <ellipse cx="66" cy="34" rx="10" ry="5" transform="rotate(20 66 34)" fill="#6ea352" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="66" cy="34" rx="10" ry="5" transform="rotate(20 66 34)" fill="#6ea352" />
      </svg>
    `
  },
  {
    id: "dig-stone",
    name: "Sturdy Digging Stone",
    meta: "Heavy • Breaks hard soil",
    weight: "Heavy",
    hardness: "Very Hard",
    shape: "Wedge Edge",
    success: true,
    unlocks: ["dig-stone"],
    burstText: "CRUNCH!! Soil broken!",
    thoughtPick:
      "This sturdy rock has a solid wedge edge and plenty of weight to chop into hard ground!",
    thoughtStrike:
      "CRUNCH!! Chopping and prying with this stone broke up the hard soil! Now I can scoop out roots, underground storage organs, insects, and spiders!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <polygon points="20,24 54,14 72,32 54,58 28,54" fill="#6f757d" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <polygon points="20,24 54,14 72,32 54,58 28,54" fill="#6f757d" stroke="#2c3138" stroke-width="2.5" stroke-linejoin="round" />
        <polyline points="30,30 52,24 56,48" fill="none" stroke="#99a0a8" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `
  }
];

// ===========================
// CHALLENGE 3: STICK PROBES
// ===========================
const PROBE_SURFACES = [
  {
    id: "honey-hollow",
    name: "Bees' Nest Hollow",
    meta: "Dip for honey & bees",
    quality: "good",
    thoughtPick:
      "Bzz! There's a wild bees' nest tucked deep inside this narrow tree hollow. My fingers are too thick to reach the honey!",
    targetClosedSvg: `
      <svg viewBox="0 0 220 90" preserveAspectRatio="xMidYMid meet">
        <path d="M26 78 L36 16 L184 16 L194 78 Z" fill="#7a5132" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M26 78 L36 16 L184 16 L194 78 Z" fill="#7a5132" stroke="#3c2414" stroke-width="2.5" />
        <ellipse cx="110" cy="46" rx="22" ry="26" fill="#2b1b12" stroke="#533520" stroke-width="3" />
        <circle cx="110" cy="54" r="9" fill="#e5a935" opacity="0.85" />
      </svg>
    `,
    targetSolvedSvg: `
      <svg viewBox="0 0 230 92" preserveAspectRatio="xMidYMid meet">
        <path d="M26 80 L36 24 L194 24 L204 80 Z" fill="#7a5132" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" />
        <path d="M26 80 L36 24 L194 24 L204 80 Z" fill="#7a5132" stroke="#3c2414" stroke-width="2.2" />
        <ellipse cx="115" cy="52" rx="22" ry="22" fill="#2b1b12" />
        <!-- Honey drip -->
        <path d="M105 46 Q115 36 125 46 L124 68 Q115 76 106 68 Z" fill="#f3b62d" stroke="#ffffff" stroke-width="3.5" />
        <path d="M105 46 Q115 36 125 46 L124 68 Q115 76 106 68 Z" fill="#f3b62d" stroke="#9e6c09" stroke-width="2" />
        <!-- Bees -->
        <ellipse cx="66" cy="36" rx="9" ry="6" fill="#f2c438" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="66" cy="36" rx="9" ry="6" fill="#f2c438" stroke="#2d2312" stroke-width="1.8" />
        <line x1="65" y1="30" x2="65" y2="42" stroke="#2d2312" stroke-width="2.2" />
        <ellipse cx="164" cy="34" rx="9" ry="6" fill="#f2c438" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="164" cy="34" rx="9" ry="6" fill="#f2c438" stroke="#2d2312" stroke-width="1.8" />
        <line x1="163" y1="28" x2="163" y2="40" stroke="#2d2312" stroke-width="2.2" />
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M36 64 L48 12 L192 12 L204 64 Z" fill="#7a5132" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M36 64 L48 12 L192 12 L204 64 Z" fill="#7a5132" stroke="#3c2414" stroke-width="2.5" />
        <ellipse cx="120" cy="38" rx="22" ry="18" fill="#2b1b12" />
        <circle cx="120" cy="43" r="7" fill="#e5a935" />
      </svg>
    `
  },
  {
    id: "rock-crevice",
    name: "Rock Crevice & Burrow",
    meta: "Flush lizards & scorpions",
    quality: "good",
    thoughtPick:
      "Something scurried into this deep, tight rock crevice! I need a long, slim stick probe to flush out prey like lizards or scorpions.",
    targetClosedSvg: `
      <svg viewBox="0 0 220 90" preserveAspectRatio="xMidYMid meet">
        <path d="M18 78 L42 22 L106 16 L178 24 L202 78 Z" fill="#82878c" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M18 78 L42 22 L106 16 L178 24 L202 78 Z" fill="#82878c" stroke="#3c4045" stroke-width="2.5" />
        <path d="M102 26 L116 26 L122 72 L96 72 Z" fill="#222529" />
      </svg>
    `,
    targetSolvedSvg: `
      <svg viewBox="0 0 230 92" preserveAspectRatio="xMidYMid meet">
        <path d="M18 80 L44 30 L186 30 L212 80 Z" fill="#82878c" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" />
        <path d="M18 80 L44 30 L186 30 L212 80 Z" fill="#82878c" stroke="#3c4045" stroke-width="2.2" />
        <rect x="102" y="34" width="24" height="44" rx="6" fill="#222529" />
        <!-- Flushed Lizard -->
        <path d="M40 48 Q64 38 86 48 Q70 54 40 48 Z" fill="#5e9a4c" stroke="#ffffff" stroke-width="3.5" />
        <path d="M40 48 Q64 38 86 48 Q70 54 40 48 Z" fill="#5e9a4c" stroke="#27471e" stroke-width="2" />
        <path d="M40 48 Q26 42 18 50" fill="none" stroke="#5e9a4c" stroke-width="3" stroke-linecap="round" />
        <!-- Flushed Scorpion -->
        <ellipse cx="164" cy="48" rx="12" ry="7" fill="#9a5b25" stroke="#ffffff" stroke-width="3.5" />
        <ellipse cx="164" cy="48" rx="12" ry="7" fill="#9a5b25" stroke="#47270d" stroke-width="2" />
        <path d="M174 44 Q192 26 184 18" fill="none" stroke="#9a5b25" stroke-width="4" stroke-linecap="round" />
        <path d="M152 44 L142 36 M152 52 L142 60" stroke="#47270d" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 240 72" preserveAspectRatio="xMidYMid meet">
        <path d="M22 64 L48 16 L192 16 L218 64 Z" fill="#82878c" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <path d="M22 64 L48 16 L192 16 L218 64 Z" fill="#82878c" stroke="#3c4045" stroke-width="2.5" />
        <polygon points="108,20 132,20 136,62 104,62" fill="#222529" />
      </svg>
    `
  }
];

const PROBE_TOOLS = [
  {
    id: "chunky-stone",
    name: "Heavy Digging Stone",
    meta: "Too wide for crevices",
    weight: "Heavy",
    hardness: "Very Hard",
    shape: "Too Wide",
    success: false,
    unlocks: [],
    burstText: "Blocked! Too wide!",
    thoughtPick:
      "This stone worked for breaking soil—can it fit inside a narrow crevice or tree hollow?",
    thoughtStrike:
      "Won't fit! The stone is way too wide for a tight crevice or burrow. Capuchins switch from stones to slim stick probes for deep holes!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <polygon points="20,24 54,14 72,32 54,58 28,54" fill="#6f757d" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" />
        <polygon points="20,24 54,14 72,32 54,58 28,54" fill="#6f757d" stroke="#2c3138" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
    `
  },
  {
    id: "bushy-twig",
    name: "Unmodified Bushy Twig",
    meta: "Side twigs get stuck",
    weight: "Light",
    hardness: "Woody",
    shape: "Snags",
    success: false,
    unlocks: [],
    burstText: "Snagged at edge!",
    thoughtPick:
      "Let's try pushing this raw twig in without stripping off the leaves and side shoots.",
    thoughtStrike:
      "Stuck! All the side twigs and leaves caught on the entrance. That's why wild bearded capuchins modify sticks by stripping off leaves and side branches first!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <path d="M16 56 L72 14" stroke="#ffffff" stroke-width="10" stroke-linecap="round" />
        <path d="M16 56 L72 14" stroke="#784f2f" stroke-width="5" stroke-linecap="round" />
        <path d="M40 38 L24 24 M52 29 L68 38" stroke="#784f2f" stroke-width="3.5" stroke-linecap="round" />
        <ellipse cx="22" cy="22" rx="8" ry="4" transform="rotate(-35 22 22)" fill="#5d9444" />
        <ellipse cx="70" cy="40" rx="8" ry="4" transform="rotate(20 70 40)" fill="#5d9444" />
      </svg>
    `
  },
  {
    id: "short-bark",
    name: "Short Bark Chunk",
    meta: "Too short to reach deep",
    weight: "Light",
    hardness: "Semi-Hard",
    shape: "Too Short",
    success: false,
    unlocks: [],
    burstText: "Too short!",
    thoughtPick:
      "Maybe this short piece of tree bark can scoop near the opening?",
    thoughtStrike:
      "Not deep enough! The honey and prey are tucked way back inside the crevice or burrow. I need a long, slim stick probe!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <rect x="26" y="22" width="38" height="26" rx="6" fill="#825534" stroke="#ffffff" stroke-width="5" />
        <rect x="26" y="22" width="38" height="26" rx="6" fill="#825534" stroke="#3f2715" stroke-width="2.5" />
      </svg>
    `
  },
  {
    id: "stick-probe",
    name: "Modified Stick Probe",
    meta: "Trimmed • Long & slim",
    weight: "Light & Rigid",
    hardness: "Sturdy Wood",
    shape: "Slim Probe",
    success: true,
    unlocks: ["stick-probe"],
    burstText: "PROBED!! Got it!",
    thoughtPick:
      "I snapped off the side shoots and leaves to make a long, smooth stick probe! Now it can slide right into tight crevices and burrows.",
    thoughtStrike:
      "SUCCESS!! The modified stick probe slid straight inside—dipping up sweet honey and flushing out prey like lizards, bees, and scorpions!",
    svg: `
      <svg viewBox="0 0 90 70" preserveAspectRatio="xMidYMid meet">
        <path d="M14 58 L76 12" stroke="#ffffff" stroke-width="11" stroke-linecap="round" />
        <path d="M14 58 L76 12" stroke="#9b6a3e" stroke-width="6" stroke-linecap="round" />
        <path d="M22 52 L68 18" stroke="#be8a59" stroke-width="2" stroke-linecap="round" />
      </svg>
    `
  }
];

const CHALLENGE_CONFIG = {
  nut: {
    skyTag: "Forest Floor Clearing — Click a surface & stone below, then strike!",
    step1Title: "Choose Where to Place the Nut",
    step1Hint: "Capuchins need an <strong>anvil</strong>—what happens on different surfaces?",
    step2Title: "Pick a Stone or Object to Strike",
    placeholder: "Choose a surface below to place the nut",
    actionText: "🪨 Strike Nut With Selected Tool",
    initThought:
      "I smell a rich palm nut inside this rock-hard shell! My teeth can't bite through it. First, I need a steady, flat surface to rest the nut on—and then a heavy, blunt stone to hammer it!"
  },
  soil: {
    skyTag: "Dry Forest Earth — Pick a tool in the scene, then break the hard soil!",
    step1Title: "Target in the Center: Hard Soil & Burrow",
    step1Hint: "Wild bearded capuchins dig through compacted earth for <strong>roots, storage organs, insects &amp; spiders</strong>. Use the Switch Target button under the mound to try both spots.",
    step2Title: "Pick a Tool in the Scene to Break the Soil",
    placeholder: "",
    actionText: "🪨 Break Soil With Selected Tool",
    initThought:
      "The ground here is sun-baked and rock hard, but roots, underground storage organs, insects, and spiders are hiding underneath! Pick a tool from the scene to break up the soil."
  },
  probe: {
    skyTag: "Crevices & Tree Hollows — Pick a tool in the scene, then probe the opening!",
    step1Title: "Target in the Center: Hollow & Rock Crevice",
    step1Hint: "Some wild bearded capuchins use probes to <strong>dip for honey or flush out lizards, bees &amp; scorpions</strong>. Use the Switch Target button to try both openings.",
    step2Title: "Pick (or Modify) a Probe Tool in the Scene",
    placeholder: "",
    actionText: "🪵 Probe Opening With Selected Tool",
    initThought:
      "There's honey and hidden prey like lizards, bees, and scorpions tucked deep inside narrow crevices and burrows! My hands and big stones won't fit—pick a tool in the scene to test."
  }
};

// ===========================
// STATE
// ===========================
const state = {
  currentSlide: 0,
  autoPlayTimer: null,
  challenge: "nut",
  round: 1,
  selectedSurface: null,
  selectedTool: null,
  nutCracked: false,
  testedTools: new Set(),
  unlockedKeys: new Set(),
  itemPositions: {}
};

// Safe staggered honeycomb perimeter zones inside the full-width diorama picture
const SCENE_SLOTS = [
  { x: 9.5, y: 18 },
  { x: 9.5, y: 50 },
  { x: 9.5, y: 82 },
  { x: 25.5, y: 31 },
  { x: 25.5, y: 69 },
  { x: 74.5, y: 31 },
  { x: 74.5, y: 69 },
  { x: 90.5, y: 18 },
  { x: 90.5, y: 50 },
  { x: 90.5, y: 82 }
];

// ===========================
// ELEMENTS
// ===========================
const navPills = document.querySelectorAll(".nav-pill");
const sections = document.querySelectorAll(".panel-section");

// Slideshow
const slideImg = document.getElementById("slide-image");
const slideSticker = document.getElementById("slide-sticker");
const slideKicker = document.getElementById("slide-kicker");
const slideTitle = document.getElementById("slide-title");
const slideBody = document.getElementById("slide-body");
const anatomyPins = document.getElementById("anatomy-pins");
const traitDetail = document.getElementById("trait-detail");
const prevSlideBtn = document.getElementById("prev-slide-btn");
const nextSlideBtn = document.getElementById("next-slide-btn");
const dots = document.querySelectorAll(".dot");
const autoplayBtn = document.getElementById("autoplay-btn");
const skipToGameBtn = document.getElementById("skip-to-game-btn");

// Interactive Stage
const challengeTabs = document.querySelectorAll(".challenge-tab");
const roundBadge = document.getElementById("round-badge");
const shuffleBtn = document.getElementById("shuffle-btn");
const resetGameBtn = document.getElementById("reset-game-btn");
const capuchinAvatar = document.getElementById("capuchin-avatar");
const moodLabel = document.getElementById("mood-label");
const thoughtText = document.getElementById("thought-text");

const critSurface = document.getElementById("crit-surface");
const critWeight = document.getElementById("crit-weight");
const critHardness = document.getElementById("crit-hardness");
const critShape = document.getElementById("crit-shape");

const dioramaStage = document.getElementById("diorama-stage");
const stageSkyTag = document.getElementById("stage-sky-tag");
const legendStep1 = document.getElementById("legend-step1");
const heldToolWrapper = document.getElementById("held-tool-wrapper");
const heldToolSvg = document.getElementById("held-tool-svg");
const heldToolLabel = document.getElementById("held-tool-label");
const impactBurst = document.getElementById("impact-burst");
const nutObject = document.getElementById("nut-object");
const targetSvgContainer = document.getElementById("target-svg-container");
const nutWholeSvg = document.getElementById("nut-whole-svg");
const nutCrackedSvg = document.getElementById("nut-cracked-svg");
const surfaceSvgContainer = document.getElementById("surface-svg-container");
const surfaceLabel = document.getElementById("surface-label");
const switchTargetBtn = document.getElementById("switch-target-btn");
const strikeBtn = document.getElementById("strike-btn");
const nextRoundBtn = document.getElementById("next-round-btn");

const step1Title = document.getElementById("step1-title");
const step1Hint = document.getElementById("step1-hint");
const step2Title = document.getElementById("step2-title");
const surfaceOptionsEl = document.getElementById("surface-options");
const toolOptionsEl = document.getElementById("tool-options");
const toolTrayHint = document.getElementById("tool-tray-hint");
const discoveryListItems = document.querySelectorAll("#discovery-list li");

// ===========================
// NAVIGATION
// ===========================
function syncNavPills(activeSectionId) {
  navPills.forEach((btn) => {
    if (activeSectionId === "interactive-section") {
      btn.classList.toggle(
        "active",
        btn.dataset.target === "interactive-section" && btn.dataset.challenge === state.challenge
      );
    } else {
      btn.classList.toggle("active", btn.dataset.target === activeSectionId);
    }
  });
}

function switchSection(targetId, updateHash = true, challengeId = null) {
  stopAutoPlay();

  if (targetId === "interactive-section" && challengeId) {
    switchChallenge(challengeId, 1);
  }

  syncNavPills(targetId);
  sections.forEach((sec) => {
    sec.classList.toggle("active", sec.id === targetId);
  });
  if (updateHash && window.location.hash !== `#${targetId}`) {
    history.replaceState(null, "", `#${targetId}`);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

navPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    switchSection(pill.dataset.target, true, pill.dataset.challenge || null);
  });
});

skipToGameBtn.addEventListener("click", () => switchSection("interactive-section", true, "nut"));

// ===========================
// SLIDESHOW LOGIC
// ===========================
function renderSlide(index) {
  state.currentSlide = (index + SLIDES.length) % SLIDES.length;
  const slide = SLIDES[state.currentSlide];

  slideImg.src = slide.image;
  slideImg.alt = slide.imageAlt;
  slideSticker.textContent = slide.sticker;
  slideKicker.textContent = slide.kicker;
  slideTitle.textContent = slide.title;
  slideBody.innerHTML = slide.bodyHtml;

  anatomyPins.classList.toggle("hidden", !slide.showTraits);
  traitDetail.classList.toggle("hidden", !slide.showTraits);

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === state.currentSlide);
  });

  if (state.currentSlide === SLIDES.length - 1) {
    nextSlideBtn.textContent = "Start Interactive POV →";
  } else {
    nextSlideBtn.textContent = "Next Slide →";
  }
}

prevSlideBtn.addEventListener("click", () => renderSlide(state.currentSlide - 1));
nextSlideBtn.addEventListener("click", () => {
  if (state.currentSlide === SLIDES.length - 1) {
    switchSection("interactive-section");
  } else {
    renderSlide(state.currentSlide + 1);
  }
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => renderSlide(Number(dot.dataset.slide)));
});

document.querySelectorAll(".trait-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".trait-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    traitDetail.textContent = TRAIT_INFO[chip.dataset.trait];
  });
});

function stopAutoPlay() {
  if (state.autoPlayTimer) {
    clearInterval(state.autoPlayTimer);
    state.autoPlayTimer = null;
  }
  autoplayBtn.setAttribute("aria-pressed", "false");
}

autoplayBtn.addEventListener("click", () => {
  if (state.autoPlayTimer) {
    stopAutoPlay();
  } else {
    autoplayBtn.setAttribute("aria-pressed", "true");
    state.autoPlayTimer = setInterval(() => {
      if (state.currentSlide < SLIDES.length - 1) {
        renderSlide(state.currentSlide + 1);
      } else {
        stopAutoPlay();
      }
    }, 6500);
  }
});

// ===========================
// INTERACTIVE POV GAME
// ===========================
function setCapuchinMood(mood, label) {
  capuchinAvatar.dataset.mood = mood;
  moodLabel.textContent = label;
}

function updateThought(message, mood = "curious", moodTitle = "Curious") {
  thoughtText.textContent = `"${message}"`;
  setCapuchinMood(mood, moodTitle);
}

function unlockDiscovery(key) {
  if (state.unlockedKeys.has(key)) return;
  state.unlockedKeys.add(key);
  discoveryListItems.forEach((li) => {
    if (li.dataset.key === key) {
      li.classList.add("unlocked");
      li.innerHTML = li.innerHTML.replace("⬜", "✅");
    }
  });
}

function updateCriteriaBar() {
  const s = state.selectedSurface;
  const t = state.selectedTool;

  if (!s) {
    critSurface.textContent = "Surface: Not chosen";
    critSurface.className = "crit-pill";
  } else {
    critSurface.textContent = `Surface: ${s.name}`;
    critSurface.className = `crit-pill ${s.quality === "good" ? "good" : "bad"}`;
  }

  if (!t) {
    critWeight.textContent = "Weight: —";
    critHardness.textContent = "Hardness: —";
    critShape.textContent = "Shape: —";
    critWeight.className = "crit-pill";
    critHardness.className = "crit-pill";
    critShape.className = "crit-pill";
  } else {
    critWeight.textContent = `Weight: ${t.weight}`;
    critHardness.textContent = `Hardness: ${t.hardness}`;
    critShape.textContent = `Shape: ${t.shape}`;
    critWeight.className = `crit-pill ${t.success ? "good" : ""}`;
    critHardness.className = `crit-pill ${t.success ? "good" : ""}`;
    critShape.className = `crit-pill ${t.success ? "good" : ""}`;
  }
}

function getActiveSurfaces() {
  if (state.challenge === "soil") return SOIL_SURFACES;
  if (state.challenge === "probe") return PROBE_SURFACES;
  return SURFACE_DATA;
}

function getActiveTools() {
  if (state.challenge === "soil") return SOIL_TOOLS;
  if (state.challenge === "probe") return PROBE_TOOLS;
  return ROUND_TOOLS[state.round];
}

function renderTargetVisual() {
  if (state.challenge === "nut") {
    nutObject.classList.remove("wide-target");
    targetSvgContainer.innerHTML = "";
    targetSvgContainer.appendChild(nutWholeSvg);
    targetSvgContainer.appendChild(nutCrackedSvg);
    nutWholeSvg.classList.toggle("hidden", state.nutCracked);
    nutCrackedSvg.classList.toggle("hidden", !state.nutCracked);
    return;
  }

  nutObject.classList.add("wide-target");
  if (!state.selectedSurface) {
    const firstTarget = getActiveSurfaces()[0];
    targetSvgContainer.innerHTML = firstTarget.targetClosedSvg;
  } else {
    targetSvgContainer.innerHTML = state.nutCracked
      ? state.selectedSurface.targetSolvedSvg
      : state.selectedSurface.targetClosedSvg;
  }
}

function assignRandomPositions() {
  const shuffled = [...SCENE_SLOTS].sort(() => Math.random() - 0.5);
  // Only scatter surfaces in Nut Cracking Round 1; in soil & probe the target stays fixed in the center
  const pickableSurfaces = state.challenge === "nut" && state.round === 1 ? getActiveSurfaces() : [];
  const allItems = [...pickableSurfaces, ...getActiveTools()];
  state.itemPositions = {};

  allItems.forEach((item, idx) => {
    const slot = shuffled[idx % shuffled.length];
    const jitterX = (Math.random() - 0.5) * 2.2;
    const jitterY = (Math.random() - 0.5) * 3.6;
    const rot = (Math.random() - 0.5) * 8;
    state.itemPositions[item.id] = {
      x: `${(slot.x + jitterX).toFixed(1)}%`,
      y: `${(slot.y + jitterY).toFixed(1)}%`,
      rot: `${rot.toFixed(1)}deg`
    };
  });
}

function applyScenePosition(btn, itemId) {
  const pos = state.itemPositions[itemId];
  if (!pos) return;
  btn.style.setProperty("--x", pos.x);
  btn.style.setProperty("--y", pos.y);
  btn.style.setProperty("--rot", pos.rot);
}

function renderSurfaceOptions() {
  surfaceOptionsEl.innerHTML = "";
  // In Break Hard Soil and Probe Crevices (and Nut Round 2), the target/anvil stays fixed in the center
  if (state.challenge !== "nut" || state.round === 2) {
    return;
  }

  const surfaces = getActiveSurfaces();
  surfaceOptionsEl.classList.toggle("two-cols", surfaces.length === 2);

  surfaces.forEach((surf) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cutout-card-btn scene-item";
    if (state.selectedSurface && state.selectedSurface.id === surf.id) {
      btn.classList.add("selected");
    }
    applyScenePosition(btn, surf.id);
    btn.innerHTML = `
      <span class="scene-step-badge step1" aria-hidden="true">1</span>
      <div class="cutout-thumb">${surf.svg}</div>
      <span class="cutout-card-title">${surf.name}</span>
      <span class="cutout-card-meta">${surf.meta}</span>
    `;
    btn.addEventListener("click", () => selectSurface(surf));
    surfaceOptionsEl.appendChild(btn);
  });
}

function renderToolOptions() {
  const tools = getActiveTools();
  toolOptionsEl.innerHTML = "";
  tools.forEach((tool) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cutout-card-btn scene-item";
    if (state.selectedTool && state.selectedTool.id === tool.id) {
      btn.classList.add("selected");
    }
    if (state.testedTools.has(tool.id)) {
      btn.classList.add(tool.success ? "tested-pass" : "tested-fail");
    }
    applyScenePosition(btn, tool.id);
    btn.innerHTML = `
      <span class="scene-step-badge step2" aria-hidden="true">2</span>
      <div class="cutout-thumb">${tool.svg}</div>
      <span class="cutout-card-title">${tool.name}</span>
      <span class="cutout-card-meta">${tool.meta}</span>
    `;
    btn.addEventListener("click", () => selectTool(tool));
    toolOptionsEl.appendChild(btn);
  });
}

function selectSurface(surf) {
  // In soil/probe modes, clicking another target lets the user test that site too
  if (state.nutCracked && state.challenge === "nut") return;
  if (state.nutCracked && state.challenge !== "nut") {
    state.nutCracked = false;
    nextRoundBtn.classList.add("hidden");
  }

  state.selectedSurface = surf;
  nutObject.classList.remove("no-surface");

  if (state.challenge === "nut") {
    surfaceSvgContainer.classList.remove("hidden");
    surfaceSvgContainer.innerHTML = surf.svg;
  } else {
    // In soil/probe challenges, the unified target cutout renders the mound/hollow/crevice directly
    surfaceSvgContainer.classList.add("hidden");
    surfaceSvgContainer.innerHTML = "";
  }
  surfaceLabel.textContent = surf.name;

  if (state.challenge === "nut") {
    if (surf.quality === "good") {
      unlockDiscovery("anvil");
      updateThought(surf.thoughtGood, "thinking", "Planning");
    } else {
      updateThought(
        `Let's place the nut on the ${surf.name.toLowerCase()} and see what happens when we strike it.`,
        "curious",
        "Testing"
      );
    }
  } else {
    updateThought(surf.thoughtPick, "thinking", "Exploring");
  }

  renderTargetVisual();
  updateStrikeReady();
  updateCriteriaBar();
  renderSurfaceOptions();
}

function selectTool(tool) {
  if (state.nutCracked) return;
  state.selectedTool = tool;
  heldToolWrapper.classList.remove("empty");
  heldToolSvg.innerHTML = tool.svg;
  heldToolLabel.textContent = tool.name;

  updateThought(tool.thoughtPick, "thinking", "Inspecting");
  updateStrikeReady();
  updateCriteriaBar();
  renderToolOptions();
}

function updateStrikeReady() {
  strikeBtn.disabled = !(state.selectedSurface && state.selectedTool) || state.nutCracked;
}

function triggerImpactBurst(text) {
  impactBurst.textContent = text;
  impactBurst.classList.remove("show");
  void impactBurst.offsetWidth;
  impactBurst.classList.add("show");
}

function strikeNut() {
  if (!state.selectedSurface || !state.selectedTool || state.nutCracked) return;

  const surf = state.selectedSurface;
  const tool = state.selectedTool;
  const animClass = state.challenge === "probe" ? "probing" : "striking";

  heldToolWrapper.classList.remove("striking", "probing");
  void heldToolWrapper.offsetWidth;
  heldToolWrapper.classList.add(animClass);

  setTimeout(() => {
    if (state.challenge === "nut" && surf.quality !== "good") {
      nutObject.classList.remove("wobble", "sink", "roll");
      void nutObject.offsetWidth;
      nutObject.classList.add(surf.anim);
      triggerImpactBurst(surf.id === "dirt" ? "Sunk in mud!" : "Rolled off!");
      updateThought(surf.thoughtFail, "frustrated", "Oops!");
      return;
    }

    state.testedTools.add(tool.id);
    triggerImpactBurst(tool.burstText);

    if (tool.success) {
      state.nutCracked = true;
      renderTargetVisual();
      tool.unlocks.forEach(unlockDiscovery);
      updateThought(tool.thoughtStrike, "excited", "Success!");
      strikeBtn.disabled = true;

      nextRoundBtn.classList.remove("hidden");
      if (state.challenge === "nut" && state.round === 1) {
        nextRoundBtn.textContent = "Try Round 2: Heavy vs. Deceptively Big →";
      } else if (state.challenge === "nut" && state.round === 2) {
        nextRoundBtn.textContent = "Next Challenge: Break Hard Soil With Stones →";
      } else if (state.challenge === "soil") {
        nextRoundBtn.textContent = "Next Challenge: Stick Probes for Honey & Prey →";
      } else {
        nextRoundBtn.textContent = "View Research & MLA Sources →";
      }
    } else {
      nutObject.classList.remove("wobble");
      void nutObject.offsetWidth;
      nutObject.classList.add("wobble");
      updateThought(tool.thoughtStrike, "frustrated", "Not Enough!");
    }

    renderToolOptions();
  }, 240);
}

strikeBtn.addEventListener("click", strikeNut);
nutObject.addEventListener("click", strikeNut);
nutObject.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    strikeNut();
  }
});

function switchChallenge(challengeId, roundNum = 1) {
  state.challenge = challengeId;
  state.round = roundNum;
  state.selectedSurface = null;
  state.selectedTool = null;
  state.nutCracked = false;
  state.testedTools.clear();

  challengeTabs.forEach((tab) => {
    const active = tab.dataset.challenge === challengeId;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  if (document.getElementById("interactive-section").classList.contains("active")) {
    syncNavPills("interactive-section");
  }

  const cfg = CHALLENGE_CONFIG[challengeId];
  dioramaStage.dataset.challenge = challengeId;
  stageSkyTag.textContent = cfg.skyTag;
  step1Title.textContent = cfg.step1Title;
  step1Hint.innerHTML = cfg.step1Hint;
  step2Title.textContent = cfg.step2Title;
  strikeBtn.textContent = cfg.actionText;
  nextRoundBtn.classList.add("hidden");

  heldToolWrapper.classList.add("empty");
  heldToolSvg.innerHTML = "";
  heldToolLabel.textContent = "No tool in hand";

  if (challengeId === "nut" && roundNum === 2) {
    const anvil = SURFACE_DATA.find((s) => s.id === "anvil");
    state.selectedSurface = anvil;
    nutObject.classList.remove("no-surface");
    surfaceSvgContainer.classList.remove("hidden");
    surfaceSvgContainer.innerHTML = anvil.svg;
    surfaceLabel.textContent = anvil.name;
    switchTargetBtn.classList.add("hidden");
    legendStep1.classList.add("hidden");
    heldToolLabel.textContent = "Pick a stone from Round 2";
    roundBadge.textContent = "Round 2: Weight vs. Size Challenge";
    toolTrayHint.textContent =
      "One stone looks larger, the other is smaller. Which one actually has the weight to crack the nut?";
    updateThought(
      "Round 2! I already have my flat stone anvil ready. Now there are two stones: a huge pale one and a smaller dark river stone. Which should I pick?",
      "thinking",
      "Challenge"
    );
  } else if (challengeId === "soil" || challengeId === "probe") {
    const targets = getActiveSurfaces();
    const initialTarget = targets[0];
    state.selectedSurface = initialTarget;
    nutObject.classList.remove("no-surface");
    surfaceSvgContainer.classList.add("hidden");
    surfaceSvgContainer.innerHTML = "";
    surfaceLabel.textContent = initialTarget.name;
    switchTargetBtn.classList.remove("hidden");
    switchTargetBtn.textContent = `🔄 Switch Spot (${targets[1].name})`;
    legendStep1.classList.add("hidden");

    if (challengeId === "soil") {
      roundBadge.textContent = "Challenge 2: Digging Hard Soil";
      toolTrayHint.textContent = "Pick a tool scattered in the scene to break compacted earth and reach underground food.";
    } else {
      roundBadge.textContent = "Challenge 3: Stick Probes";
      toolTrayHint.textContent = "Pick a tool scattered in the scene to dip for honey or flush prey from crevices and burrows.";
    }
    updateThought(cfg.initThought, "curious", "Curious");
  } else {
    nutObject.classList.add("no-surface");
    surfaceSvgContainer.classList.remove("hidden");
    surfaceSvgContainer.innerHTML = `<div class="surface-placeholder">${cfg.placeholder}</div>`;
    surfaceLabel.textContent = "No target selected";
    switchTargetBtn.classList.add("hidden");
    legendStep1.classList.remove("hidden");

    roundBadge.textContent = "Round 1: Hammer & Anvil Basics";
    toolTrayHint.textContent = "Click any cutout object scattered in the picture to test how a capuchin evaluates it.";
    updateThought(cfg.initThought, "curious", "Curious");
  }

  assignRandomPositions();
  renderTargetVisual();
  updateCriteriaBar();
  updateStrikeReady();
  renderSurfaceOptions();
  renderToolOptions();
}

switchTargetBtn.addEventListener("click", () => {
  if (state.challenge === "nut") return;
  const targets = getActiveSurfaces();
  const currentIdx = targets.findIndex((t) => state.selectedSurface && t.id === state.selectedSurface.id);
  const nextIdx = (currentIdx + 1) % targets.length;
  const nextTarget = targets[nextIdx];
  const otherTarget = targets[(nextIdx + 1) % targets.length];

  state.nutCracked = false;
  state.selectedSurface = nextTarget;
  surfaceLabel.textContent = nextTarget.name;
  switchTargetBtn.textContent = `🔄 Switch Spot (${otherTarget.name})`;
  nextRoundBtn.classList.add("hidden");

  renderTargetVisual();
  updateThought(nextTarget.thoughtPick, "thinking", "Exploring");
  updateStrikeReady();
  updateCriteriaBar();
});

shuffleBtn.addEventListener("click", () => {
  assignRandomPositions();
  renderSurfaceOptions();
  renderToolOptions();
});

challengeTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchChallenge(tab.dataset.challenge, 1));
});

nextRoundBtn.addEventListener("click", () => {
  if (state.challenge === "nut" && state.round === 1) {
    switchChallenge("nut", 2);
  } else if (state.challenge === "nut" && state.round === 2) {
    switchChallenge("soil", 1);
  } else if (state.challenge === "soil") {
    switchChallenge("probe", 1);
  } else {
    switchSection("citations-section");
  }
});

resetGameBtn.addEventListener("click", () => {
  switchChallenge(state.challenge, state.challenge === "nut" ? 1 : 1);
});

// ===========================
// INIT
// ===========================
renderSlide(0);
switchChallenge("nut", 1);

const initialHash = window.location.hash.replace("#", "");
if (["soil", "probe", "nut"].includes(initialHash)) {
  switchSection("interactive-section", false, initialHash);
} else if (["intro-section", "interactive-section", "citations-section"].includes(initialHash)) {
  switchSection(initialHash, false);
}
