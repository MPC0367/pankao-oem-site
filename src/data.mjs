// Every product fact below comes from Pankao's official English pages (pankaothai.com, read 7 Dec 2026).
// Pairings are O2's serving suggestions, stored by id so a renamed product or photo cannot misroute a dish.

export const SOURCE = {
  vermicelli: 'https://www.pankaothai.com/rice_vermicelli_en.html',
  stick: 'https://www.pankaothai.com/rice_stick_en.html',
  flake: 'https://www.pankaothai.com/rice_flake_en.html',
  brown: 'https://www.pankaothai.com/rice_brown_en.html',
  history: 'https://www.pankaothai.com/history_en.html',
  process: 'https://www.pankaothai.com/process_en.html',
  mrnoodles: 'https://www.pankaothai.com/mrnoodles_en.html',
  contact: 'https://www.pankaothai.com/contact_en.html',
};

export const HERO = {
  wide: 'img/hero-paddy-wide.webp', wideSm: 'img/hero-paddy-wide-sm.webp',
  tall: 'img/hero-paddy-tall.webp', tallSm: 'img/hero-paddy-tall-sm.webp',
  alt: 'An earth bund curving through young green rice towards sugar palms in morning mist, Thailand’s Central Plains',
  note: 'Generated illustration of Thai rice fields (Codex, 8 Dec 2026). Not Pankao’s farm.',
};

export const PRODUCTS = [
  {
    id: 'rice-vermicelli', name: 'Rice vermicelli', short: 'Very fine white strands',
    img: 'rice-vermicelli', file: 'vermicelli',
    alt: 'A loose bundle of fine, dry white rice vermicelli',
    lead: 'Very fine white noodles made of rice flour, about the size of Italian angel-hair pasta. Pankao describes them as fine-textured and good eaten with broth.',
    facts: [
      ['Shape', 'Very fine strands, about angel-hair size'],
      ['Made from', 'Rice flour'],
      ['Best known for', 'Eating with broth'],
    ],
    mrNoodles: true, source: SOURCE.vermicelli, dishes: ['clear-broth', 'pad-mee'],
  },
  {
    id: 'rice-stick', name: 'Rice stick (Pad Thai)', short: 'Medium width, chewier',
    file: 'rice-stick',
    alt: 'Dry rice stick noodles of medium width in a loose stack',
    lead: 'Medium-sized rice-flour noodles, chewier than the finer vermicelli. Pankao sells them as Rice Stick / Pad Tai and says they are good with broth or without.',
    facts: [
      ['Shape', 'Medium-sized noodle, chewier than vermicelli'],
      ['Made from', 'Rice flour'],
      ['Best known for', 'Pad Thai; with or without broth'],
    ],
    mrNoodles: true, source: SOURCE.stick, dishes: ['pad-thai'],
  },
  {
    id: 'rice-flake', name: 'Rice flake', short: 'Squares that roll when cooked',
    file: 'rice-flake',
    alt: 'Dry square and triangular rice flakes scattered on a surface',
    lead: 'Square or triangular pieces that roll up when they go into boiling water. Pankao lists them for pad kee mao, pad Thai and other Thai fried noodles, and above all for guay jup, a five-spice pork soup with boiled eggs.',
    facts: [
      ['Shape', 'Squares or triangles that roll up in boiling water'],
      ['Made from', 'Rice'],
      ['Best known for', 'Guay jup soup; pad kee mao and other fried noodles'],
    ],
    mrNoodles: false, source: SOURCE.flake, dishes: ['kuai-chap', 'drunken-flakes'],
  },
  {
    id: 'rice-brown', name: 'Brown rice noodle', short: 'Made from brown rice',
    file: 'brown-rice',
    alt: 'Dry brown rice noodles with a tawny colour',
    lead: 'A rice noodle made from brown rice instead of white. Pankao lists it as Rice Brown and calls it good for healthy dishes. Ask Pankao for its width and cooking directions.',
    facts: [
      ['Shape', 'Not stated by Pankao; ask for a sample'],
      ['Made from', 'Brown rice'],
      ['Pankao’s note', '“Good to cook for healthy dishes”'],
    ],
    mrNoodles: false, source: SOURCE.brown, dishes: ['basil-noodles'],
  },
];

export const DISHES = [
  { id: 'pad-thai', name: 'Prawn pad Thai', product: 'rice-stick', file: 'pad-thai',
    alt: 'Pad Thai with prawns, bean sprouts and lime, the flat rice noodles glossy with tamarind sauce',
    cue: 'Stir-fried with tamarind, prawns and bean sprouts.',
    why: 'A medium noodle is broad enough to carry the tamarind sauce on its surface and firm enough to toss in a hot wok without breaking.' },
  { id: 'clear-broth', name: 'Clear-broth noodle soup', product: 'rice-vermicelli', file: 'clear-broth',
    alt: 'A bowl of clear broth with fine white rice vermicelli, sliced chicken and fresh herbs',
    cue: 'Fine strands in a light chicken broth.',
    why: 'Fine strands soften fast and spread through a light broth, so each spoonful carries noodles and soup together. Pankao itself recommends vermicelli with broth.' },
  { id: 'pad-mee', name: 'Garlic chive pad mee', product: 'rice-vermicelli', file: 'pad-mee',
    alt: 'Dry stir-fried rice vermicelli with garlic chives and bean sprouts',
    cue: 'A dry stir-fry with chives and bean sprouts.',
    why: 'Thin strands take a dry stir-fry seasoning evenly and tangle with the chives, a different use from the soup.' },
  { id: 'kuai-chap', name: 'Five-spice guay jup', product: 'rice-flake', file: 'kuai-chap',
    alt: 'Guay jup: rolled rice flakes in dark five-spice broth with braised pork and a boiled egg',
    cue: 'Rolled flakes in five-spice pork broth with egg.',
    why: 'The flakes roll up as they cook, and the rolls hold the five-spice broth. Pankao names this soup as the flakes’ most common use.' },
  { id: 'drunken-flakes', name: 'Chilli basil rice flakes', product: 'rice-flake', file: 'drunken-flakes',
    alt: 'Folded rice flakes stir-fried with chicken, holy basil and green peppercorns',
    cue: 'Pad kee mao style, with chicken and basil.',
    why: 'Pankao lists rice flakes for pad kee mao; the folded pieces catch chilli and basil in their curls.' },
  { id: 'basil-noodles', name: 'Holy basil mushroom noodles', product: 'rice-brown', file: 'basil-noodles',
    alt: 'Tawny brown rice noodles stir-fried with mushrooms, holy basil and chilli',
    cue: 'Stir-fried with mushrooms, holy basil and chilli.',
    why: 'Brown rice gives the noodle a nutty colour that sits well with mushrooms and basil. Confirm cooking directions with Pankao first.' },
];

export const CONTACT = {
  email: 'pk_pankao@hotmail.com',
  phones: [
    { label: 'Office', show: '+66 2 150 6697', tel: '+6621506697', src: '+66-2150-6697' },
    { label: 'Mobile', show: '+66 84 979 8034', tel: '+66849798034', src: '+66-8-4979-8034' },
  ],
  fax: { show: '+66 2 150 6640', src: '+66-2150-6640' },
  address: ['45 Moo 9, Soi Wat Samosorn', 'Pathum Thani–Bang Len Road', 'Sai Yai, Sai Noi', 'Nonthaburi 11150, Thailand'],
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('45 Moo 9 Soi Wat Samosorn, Sai Yai, Sai Noi, Nonthaburi 11150, Thailand'),
};
