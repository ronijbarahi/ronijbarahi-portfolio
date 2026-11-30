/* ==========================================================================
   YOUR WORK — the only file you need to edit to change the portfolio.

   Every project here appears:
     • on the Work page (in this order)
     • on the home page, in "Featured work", if  featured: true
     • on its own case study page:  case.html#<slug>

   IMAGES live in  /work/<slug>/  (01.jpg, 02.jpg, …).
     cover        the image used on the home page and Work page (shown 16:9)
     chapters[].rows   the case study gallery. Each row lists 1 or 2 files.
                       Files can be .jpg / .png / .webp or .mp4 (auto-plays, muted).
     hoverVideo   optional .mp4 that plays when someone hovers the cover
   swatch colours tint the small square next to the client name.
   ========================================================================== */

window.PROJECTS = [
  {
    slug: "the-nepali-kitchen",
    featured: true,
    seoDescription: "Logo and brand identity for The Nepali Kitchen: an English and Chinese lockup, a mountain mark and a red and cream pattern for the whole restaurant.",
    client: "The Nepali Kitchen",
    title: "A taste of Nepal, in two languages",
    year: "2026",
    category: "Restaurant",
    summary: "A bilingual identity for a Nepali restaurant: a mountain triangle mark, an English and Chinese lockup, a red and cream palette and a geometric pattern for napkins, banners, walls and bags.",
    cover: "13.jpg",
    swatch: { bg: "#D02622", fg: "#FFE1C4" },
    alt: {
      "13.jpg": "The Nepali Kitchen table number stand on a dark wooden table beside a red napkin",
      "01.jpg": "The Nepali Kitchen logo with its Chinese name above a Nepali thali",
      "02.jpg": "The Nepali Kitchen poster with a black and white mountain and a zigzag border",
      "03.jpg": "The Nepali Kitchen red napkin wrapped around cutlery",
      "04.jpg": "The Nepali Kitchen red business cards on a stone plate",
      "05.jpg": "The Nepali Kitchen napkin folded on a plate",
      "06.jpg": "The Nepali Kitchen table tent menu stand with the pattern along its base",
      "07.jpg": "Hello Zhejiang, see you soon, a social post with the Nepali Kitchen pattern",
      "08.jpg": "The Nepali Kitchen red tote bag leaning on a stone wall",
      "09.jpg": "Two The Nepali Kitchen street banners, one red and one cream, on a lamp post",
      "10.jpg": "Hands holding a cup with The Nepali Kitchen logo over the photograph",
      "11.jpg": "The Nepali Kitchen geometric pattern as a restaurant wall mural",
      "12.jpg": "The Nepali Kitchen mountain poster held against a white wall"
    },
    chapters: [
      { label: "Brief", body: "The Nepali Kitchen is a Nepali restaurant with a name in two languages. The English name carries its Chinese name, 尼泊尔味道, beneath it, and a launch post that says 'Hello Zhejiang, see you soon' shows who it is talking to. The brand had to feel like Nepal and read easily in both languages.", rows: [["01.jpg", "02.jpg"]] },
      { label: "Identity", body: "A triangle becomes a mountain peak above a stacked wordmark, with the Chinese name set below in a lighter weight so the two names sit together as one lockup. Red, cream and a deep maroon give it warmth and appetite, and a pattern of triangles and diamonds builds peaks and zigzags that can border a poster or fill a whole wall.", rows: [["09.jpg", "11.jpg"]] },
      { label: "Applications", body: "Napkins, cutlery wraps, business cards, a table tent menu stand, a tote bag and a printed poster put the mark and the pattern on everything a guest sees or holds. The lockup runs cream on red and red on cream, so it holds on every surface.", rows: [["03.jpg", "04.jpg"], ["05.jpg", "06.jpg"], ["08.jpg", "12.jpg"]] },
      { label: "Social", body: "Warm, direct lines like 'Hello Zhejiang, see you soon' sit beside the pattern with the Chinese line below. Close, human photography of food and hands, with mountains behind it all, gives the brand its heart.", rows: [["07.jpg", "10.jpg"]] }
    ]
  },
  {
    slug: "olivias-wine-bar",
    featured: true,
    seoDescription: "Logo and brand identity for Olivia's Wine Bar in Queens, New York: a script wordmark, a burgundy and gold palette and a warm, never stuffy tone.",
    client: "Olivia's Wine Bar",
    title: "Pour something worth remembering",
    year: "2026",
    category: "Wine bar",
    summary: "Identity, voice and brand guidelines for a new neighbourhood wine bar in Whitestone, Queens: a script wordmark, a burgundy and gold palette and a tone that is elegant but never stuffy.",
    cover: "08.jpg",
    swatch: { bg: "#4D111C", fg: "#F0E6C2" },
    alt: {
      "08.jpg": "Olivia's Wine Bar projecting sign on a brick building at dusk",
      "03.jpg": "Olivia's Wine Bar campaign with a coupe glass and the line Pour decisions, perfect evenings",
      "01.jpg": "Olivia's script wordmark in cream over warm low light photography",
      "02.jpg": "Olivia's colour palette of Velvet Burgundy, Antique Gold, Candle Cream, white and black",
      "09.jpg": "Olivia's invitation card held against a burgundy velvet curtain beside the matching poster",
      "11.jpg": "Olivia's hand drawn illustration beside a gold foil kraft paper bag",
      "12.jpg": "Olivia's brand personality sheet: elegant but never stuffy, cool but never cold, warm but never cheesy, approachable but never careless",
      "13.jpg": "Olivia's logo construction diagram showing the rising baseline, 2.74 to 1 proportion and WINE BAR descriptor",
      "14.jpg": "Olivia's logo versions: gold on burgundy, burgundy on cream, cream on photography and black on white",
      "15.jpg": "Olivia's logo clear space and minimum size, with the script only version for small sizes",
      "17.jpg": "Merriweather, the primary typeface for Olivia's headlines, menus and body copy",
      "18.jpg": "Plus Jakarta Sans, the secondary typeface for Olivia's labels, dates and prices",
      "19.jpg": "Olivia's type weights: Merriweather Light and Regular, Plus Jakarta Sans Regular and Medium",
      "20.jpg": "Olivia's type hierarchy with label, headline, body and details for a Guest Chef Series poster",
      "21.jpg": "Olivia's colour balance: 55 percent Velvet Burgundy, 25 percent Candle Cream, 10 percent Antique Gold, 10 percent black and white",
      "22.jpg": "Olivia's colour pairings with measured contrast ratios"
    },
    chapters: [
      { label: "Brief", body: "Whitestone is a family neighbourhood with no wine bars nearby, so locals aged 30 to 50 often take an Uber far from home for a night out. Olivia's is a stylish, welcoming place close to home, with an extensive wine list and an Italian fusion menu from the chef at Mario's Pizza. The goal is a community gathering place with a busy calendar of wine tastings, guest chef nights and sports nights.", rows: [["03.jpg"]] },
      { label: "Identity", body: "A flowing script wordmark, signed like a host's name on a reservation and rising about ten degrees from left to right, like an evening getting better. Wide set WINE BAR capitals give it a modern counterweight. The palette comes from the room itself: Velvet Burgundy, Candle Cream and a touch of Antique Gold, with Merriweather and Plus Jakarta Sans carrying the words.", rows: [["01.jpg", "02.jpg"], ["05.jpg"]] },
      { label: "Voice", body: "Elegant but never stuffy, warm but never cheesy. One rule keeps it balanced: if a choice feels stuffy, make it warmer, and if it feels too casual, make it more refined. Lines like 'Every evening deserves a little Italian' and 'La dolce vita, one glass at a time' keep it local, playful and a little Italian.", rows: [["06.jpg", "07.jpg"], ["12.jpg"]] },
      { label: "Logo", body: "The wordmark is drawn on a rising baseline of about ten degrees, with WINE BAR set flush right beneath it at roughly a fifth of the logo height. The proportion is fixed at 2.74 to 1 and the clear space is half the height of the lowercase a on every side. It never goes below 30 mm in print or 140 px on screen, and below that the script works alone. Four colour versions cover every background.", rows: [["13.jpg"], ["14.jpg"], ["15.jpg"]] },
      { label: "Typography", body: "Two typefaces with two jobs. Merriweather, a warm serif with soft, slightly old world shapes, carries the feeling in headlines, taglines and menus. Plus Jakarta Sans, a clean geometric sans that echoes the WINE BAR lettering, carries the details: labels, dates and prices, set small and spaced out. Hierarchy comes from size and weight, never from italics, and both fonts are free for commercial use.", rows: [["17.jpg", "18.jpg"], ["19.jpg"], ["20.jpg"]] },
      { label: "Colour", body: "Velvet Burgundy leads at about 55 percent, Candle Cream supports at 25, Antique Gold finishes at 10 and black and white make up the rest. Cream on burgundy and burgundy on cream pass accessibility at every text size, and gold on burgundy is kept for the logo and large headlines.", rows: [["21.jpg"], ["22.jpg"]] },
      { label: "Photography", body: "Warm, low light and close, like being inside Olivia's after dark. Real moments, deep shadows with room for type, and burgundy always somewhere in the frame.", rows: [["04.jpg"]] },
      { label: "Applications", body: "From the street to the table: a projecting sign with an inviting line, invitation cards, hand drawn illustration and gold foil kraft paper bags.", rows: [["08.jpg"], ["09.jpg", "10.jpg"], ["11.jpg"]] }
    ]
  },
  {
    slug: "bakehouse-ny",
    featured: true,
    client: "Bakehouse NY",
    title: "Baked from scratch since 2016",
    year: "2026",
    category: "Bakery",
    summary: "Identity, voice and a full brand book for a New York wholesale bakery that makes over a thousand breads, pastries, cakes, cookies and pies.",
    cover: "01.jpg",
    swatch: { bg: "#211F5C", fg: "#F9F8E8" },
    alt: {
      "10.jpg": "Bakehouse NY logo overview: the BH monogram in a double ringed seal above the BAKEHOUSE wordmark",
      "11.jpg": "Bakehouse NY logo versions: the full logo, the logo mark and the wordmark",
      "12.jpg": "Bakehouse NY logo safe zone, one quarter of the mark width on every side",
      "13.jpg": "Bakehouse NY logo colours: Bakehouse blue, cream and black with their values",
      "14.jpg": "Bakehouse NY logo on cream, light tints, blue and black backgrounds",
      "15.jpg": "Bakehouse NY primary colours: Bakehouse blue 211F5C, cream F9F8E8 and black 060611",
      "16.jpg": "Bakehouse NY colour contrast examples with measured ratios",
      "17.jpg": "Caslon Ionic Light and Satoshi, the Bakehouse NY brand typefaces",
      "18.jpg": "Bakehouse NY basic type hierarchy for headlines, body copy and editorial copy",
      "19.jpg": "Bakehouse NY pull quote hierarchy with eyebrow, quote and speaker name"
    },
    chapters: [
      { label: "Brief", body: "Bakehouse NY bakes for restaurants, cafés, hotels and caterers across New York, alongside its own neighbourhood café. Most of the business, 75% or more, is wholesale.", rows: [["02.jpg"]] },
      { label: "Positioning", body: "Plenty of wholesale suppliers sound cold and transactional. Bakehouse NY is the warm one: the same bakery, the same founders and the same products made from scratch, whoever it is talking to. One line carries it everywhere: baked from scratch since 2016.", rows: [["03.jpg"], ["04.jpg"]] },
      { label: "Identity", body: "A BH monogram set inside a seal with a double ring, paired with the BAKEHOUSE wordmark. The seal works on its own as a stamp, sticker or profile picture, and the type pairs Caslon Ionic with Satoshi on blue, cream and black.", rows: [["06.jpg", "07.jpg"], ["08.jpg", "09.jpg"]] },
      { label: "Logo", body: "The logo pairs the BH monogram, set inside a double ringed seal, with the BAKEHOUSE wordmark. Three versions come from the master files: the full logo for signage, packaging and documents, the logo mark for small or square spaces, and the wordmark for wide, short spaces. The clear space around it is one quarter of the mark's width, and it appears in Bakehouse blue on light backgrounds and in cream on blue or black.", rows: [["10.jpg"], ["11.jpg"], ["12.jpg"], ["13.jpg"], ["14.jpg"]] },
      { label: "Colour", body: "Three colours taken from the master palette: Bakehouse Blue 211F5C, Cream F9F8E8 and Black 060611. Blue carries the brand, cream gives it warmth and black is for text. Contrast is measured, with 4.5 to 1 as the minimum for body text. Cream on blue reaches 13.9 to 1 and black on cream 18.8 to 1.", rows: [["15.jpg"], ["16.jpg"]] },
      { label: "Typography", body: "Caslon Ionic Light is the primary typeface, for headlines, titles and key statements. Satoshi is the secondary typeface, for body text, labels and supporting information. Caslon Ionic is for anything people should remember, and Satoshi is for anything they need to read quickly. Type is left aligned and in sentence case, and pull quotes follow the same system.", rows: [["17.jpg"], ["18.jpg"], ["19.jpg"]] },
      { label: "Voice", body: "A master baker's voice: confident, warm and expert without pretension. No hype, never snobbish, never corporate. The book shows it line by line, so 'Croissants made from scratch, baked fresh daily' goes out and 'next level croissants you'll crave' never does.", rows: [["05.jpg", "01.jpg"]] }
    ]
  },
  {
    slug: "nu-cosmetics",
    featured: true,
    client: "nü cosmetics",
    title: "Nothing to hide",
    year: "2026",
    category: "Beauty",
    summary: "Strategy, identity and guidelines for a Nepali beauty brand built on one promise: every claim the customer can check.",
    cover: "04.jpg",
    swatch: { bg: "#5C0711", fg: "#D8E9F3" },
    chapters: [
      { label: "Story", body: "The founders spent years selling other people's beauty brands and watched the market hide what went into its products and overcharge for it. nü is the brand they wished existed: luxury grade quality, priced honestly, with every ingredient open to check.", rows: [["01.jpg"], ["07.jpg", "08.jpg"]] },
      { label: "Strategy", body: "Mission: luxury grade manufacturing without the luxury markup. Vision: to become the trust standard in Nepal's beauty market. The rule behind every line: if we can't prove it, we don't say it. 'Contains 5% niacinamide,' never 'miracle glow formula.'", rows: [["09.jpg"], ["10.jpg", "12.jpg"]] },
      { label: "Colour and type", body: "Maroon is the voice and pale blue is the canvas, carrying the two feelings the brand must always land: trust and calm. Tobias sets headlines, Noir Pro in wide caps handles labels, and Noto Sans covers digital and multilingual content, including Devanagari.", rows: [["13.jpg", "19.jpg"]] },
      { label: "Pattern", body: "The pattern is built from the nü mark itself, repeating in an even, offset grid. The flamingo always appears in rose gold and is never recoloured to match its background.", rows: [["03.jpg"], ["11.jpg", "14.jpg"]] },
      { label: "Applications", body: "Packaging, social, mobile and merchandise, all held to the same claim rule: every claim points to proof the customer can access, from a full ingredient list to a batch record.", rows: [["05.jpg"], ["16.jpg", "17.jpg"], ["18.jpg", "20.jpg"]] }
    ]
  },
  {
    slug: "the-second-plate",
    featured: true,
    client: "The Second Plate",
    title: "Some meals bring you back",
    year: "2026",
    category: "Restaurant",
    summary: "A restaurant identity built on one idea: the first plate feeds you, the second plate is the one you come back for.",
    cover: "02.jpg",
    swatch: { bg: "#C62026", fg: "#F3F3F3" },
    chapters: [
      { label: "Idea", body: "The first plate is just the start. The second plate is the commitment: to return, continue and build with belief. The brand is built by young Nepali minds, slowly and patiently, plate by plate. Tagline: Where the Second Plate Begins.", rows: [["01.jpg"], ["09.jpg", "07.jpg"]] },
      { label: "Voice", body: "Calm, confident and optimistic. Copy follows four patterns: cause and effect, contrast, motivation, and short lines like 'One more plate.' Words to use: build, return, continue, grow. Words to avoid: overhype, rush, loud.", rows: [["11.jpg", "16.jpg"], ["17.jpg", "18.jpg"]] },
      { label: "Identity", body: "A bowl shaped mark in one red (#C62026) with black and off white, set in Value Serif Pro. Imagery stays warm and human: food, hands and the motion of serving.", rows: [["03.jpg", "05.jpg"], ["08.jpg", "10.jpg"]] },
      { label: "Applications", body: "Signage, packaging, cups, receipts, aprons and staff tees, each carrying a line from the voice: 'Always ready for your Second Plate.'", rows: [["14.jpg", "15.jpg"], ["19.jpg", "20.jpg"], ["12.jpg", "21.jpg"], ["06.jpg", "13.jpg"]] }
    ]
  },
  {
    slug: "casa-gioia",
    featured: true,
    client: "Casa Gioia",
    title: "Baked for beautiful moments",
    year: "2026",
    category: "Bakery & café",
    summary: "A hand lettered identity for a bakery and café: script wordmark, CG monogram, packaging, cups and pattern in sky blue and orange.",
    cover: "01.jpg",
    swatch: { bg: "#9EDDF7", fg: "#3A1E0C" },
    chapters: [
      { label: "Identity", body: "A hand lettered Casa Gioia script, a CG monogram in an orange oval, and the line 'Baked for beautiful moments' on a sticker that travels across every piece.", rows: [["10.jpg", "09.jpg"]] },
      { label: "Palette and pattern", body: "Chocolate, cream, sky blue and orange, with a CG repeat pattern for wraps and bags.", rows: [["12.jpg", "02.jpg"], ["07.jpg", "11.jpg"]] },
      { label: "Packaging", body: "Bags, cups, cookie boxes, cake boxes and counter signs, including the Dolce Gioia line for sweets.", rows: [["03.jpg", "04.jpg"], ["05.jpg", "06.jpg"], ["08.jpg", "14.jpg"], ["13.jpg", "15.jpg"]] }
    ]
  },
  {
    slug: "ghumgham",
    featured: true,
    client: "Ghumgham.com",
    title: "Nepal's smarter way to travel",
    year: "2026",
    category: "Travel platform",
    summary: "Identity and logo system for a Nepali travel platform, with an English and Devanagari lockup and a monogram built for app icons.",
    cover: "01.jpg",
    swatch: { bg: "#F15A22", fg: "#FFFFFF" },
    chapters: [
      { label: "Identity", body: "A G monogram that reads as a smiling face, locked up with the Ghumgham.com wordmark, plus an equal Devanagari version, घुमघाम.com, for Nepali audiences.", rows: [["04.jpg"], ["11.jpg"], ["03.jpg"]] },
      { label: "Logo system", body: "A full guide: construction grid, protection areas, monochrome and colour reproduction, misuse rules, partner lockups and placement on photography.", rows: [["05.jpg"], ["06.jpg"], ["09.jpg"], ["10.jpg"], ["12.jpg"], ["14.jpg"]] },
      { label: "Applications", body: "Taxi toppers, bags, bottles, luggage tags, caps and launch posts: 'Nepal's smarter way to travel.' 'See more. Feel more.'", rows: [["02.jpg"], ["15.jpg", "16.jpg"], ["18.jpg", "19.jpg"]] }
    ]
  },
  {
    slug: "eggs-and-more",
    featured: true,
    client: "Eggs & More",
    title: "More and more",
    year: "2026",
    category: "Restaurant",
    summary: "Identity for a restaurant built around eggs: a chunky wordmark, egg shaped frames, packaging and menus in sunny yellow.",
    cover: "02.jpg",
    swatch: { bg: "#FFD400", fg: "#141414" },
    chapters: [
      { label: "Identity", body: "A chunky Eggs & More wordmark with an egg sitting in the o, egg shaped photo frames, and a single sunny yellow that makes the food the hero.", rows: [["01.jpg", "03.jpg"], ["04.jpg", "06.jpg"]] },
      { label: "Applications", body: "Aprons, stickers, food containers, menus, loyalty cards and even an egg shaped mirror for the restaurant.", rows: [["05.jpg", "07.jpg"], ["09.jpg", "10.jpg"], ["08.jpg", "11.jpg"]] }
    ]
  },
  {
    slug: "potala-kitchen",
    featured: true,
    client: "Potala Kitchen",
    title: "Nepali street fuel",
    year: "2026",
    category: "Street food",
    summary: "Identity for a Nepali street food kitchen: a cheeky mascot in sunglasses, food truck livery, takeaway packaging and menus.",
    cover: "01.jpg",
    swatch: { bg: "#D6202A", fg: "#FBB415" },
    chapters: [
      { label: "Identity", body: "A playful Potala Kitchen wordmark with a colour block underline, and a mascot in sunglasses who gives the brand its attitude.", rows: [["02.jpg", "10.jpg"]] },
      { label: "Truck and packaging", body: "Food truck livery, bags, boxes, bowls and cups in red, yellow and cream, framed with a key pattern border.", rows: [["04.jpg", "05.jpg"], ["06.jpg", "07.jpg"], ["13.jpg", "14.jpg"]] },
      { label: "Menu and merch", body: "A street fuel menu, cups, aprons, caps and an event tent built from the same parts.", rows: [["03.jpg", "08.jpg"], ["09.jpg", "12.jpg"], ["15.jpg"]] }
    ]
  },
  {
    slug: "ruby-homes",
    client: "Ruby Homes",
    title: "We build home, not house",
    year: "2026",
    category: "Home builder",
    summary: "Identity and launch campaign for a home builder: a gem shaped house mark, a confident magenta palette, signage, uniforms and sales material.",
    cover: "22.jpg",
    swatch: { bg: "#E5156E", fg: "#FFFFFF" },
    chapters: [
      { label: "Identity", body: "A house mark cut like a gem, the Ruby Homes wordmark, and a magenta and plum palette that stands out on a building site.", rows: [["21.jpg", "01.jpg"]] },
      { label: "Campaign", body: "Bold headlines tagged Smarter, Stronger and Iconic: 'Lived better.' 'Brilliance in every Ruby.' 'What sets us apart is built into every home.'", rows: [["04.jpg", "07.jpg"], ["08.jpg", "18.jpg"], ["02.jpg", "10.jpg"]] },
      { label: "Applications", body: "Hard hats, ID cards, uniforms, stationery, brochures, a sales presentation and office interiors.", rows: [["09.jpg", "11.jpg"], ["12.jpg", "13.jpg"], ["14.jpg", "05.jpg"], ["15.jpg", "16.jpg"], ["19.jpg", "20.jpg"]] }
    ]
  },
  {
    slug: "zabardast-biryani",
    client: "Zabardast Biryani",
    title: "Rooted, rich and bold",
    year: "2025",
    category: "Restaurant",
    summary: "An ornamental identity for a Hyderabadi biryani brand, carried through the interior, menus, packaging, uniforms and an illustrated tee line.",
    cover: "01.jpg",
    swatch: { bg: "#6A1B9A", fg: "#FFD31A" },
    chapters: [
      { label: "Concept", body: "The logo draws on traditional South Indian temple and food signage, shaped into a bold, ornamental emblem that reflects biryani's cultural roots.", rows: [["02.jpg"]] },
      { label: "Values", body: "Five values guide the brand: authenticity, quality first, made with passion, value for money and community connection. The vision is to become the most loved Hyderabadi biryani brand.", rows: [["04.jpg"], ["03.jpg"]] },
      { label: "Applications", body: "Menus in English and Devanagari, a menu board for TV screens, packaging, uniforms and an illustrated tee line.", rows: [["12.jpg"], ["06.jpg"], ["08.jpg"], ["09.jpg", "10.jpg"]] }
    ]
  },
  {
    slug: "yak-and-yeti",
    client: "Yak & Yeti",
    title: "Yak gotta do what yak gotta do",
    year: "2026",
    category: "Himalayan kitchen",
    summary: "Identity for a Himalayan kitchen: yak and yeti mascots, menus, takeaway packaging, street banners and merch.",
    cover: "01.jpg",
    swatch: { bg: "#3A55A6", fg: "#F5EFD9" },
    chapters: [
      { label: "Identity", body: "A yak and yeti duo, drawn with Nepali textile detail, in a blue, red and cream palette.", rows: [["05.jpg", "02.jpg"]] },
      { label: "Applications", body: "Menus, takeaway packaging, street banners ('Every sip a little खुशी'), bags and a campaign announcing the opening.", rows: [["04.jpg", "06.jpg"], ["07.jpg", "09.jpg"], ["03.jpg", "08.jpg"]] }
    ]
  },
  {
    slug: "empower-kind",
    client: "Empower Kind",
    title: "It's connection",
    year: "2026",
    category: "Support services",
    summary: "Identity for a disability support service: a looping ribbon that reads as connection, in a bright four colour system.",
    cover: "09.jpg",
    swatch: { bg: "#7B2CBF", fg: "#FFFFFF" },
    chapters: [
      { label: "Identity", body: "A looping ribbon runs through the logo and every layout, standing for the connection at the heart of support.", rows: [["05.jpg"], ["10.jpg"], ["11.jpg"]] },
      { label: "Campaign", body: "Warm, direct lines like 'Our bond is built on trust' and 'Connected to everything around us', each set in one of four colourways: purple, pink, blue and green.", rows: [["01.jpg", "02.jpg"], ["03.jpg", "04.jpg"], ["06.jpg", "07.jpg"]] }
    ]
  },
  {
    slug: "frogging-nook",
    client: "Frogging Nook",
    title: "Connection over competition",
    year: "2026",
    category: "Crochet community",
    summary: "Identity for a crochet platform driven by its community built on the belief that connection is more powerful than competition.",
    cover: "09.jpg",
    swatch: { bg: "#E0318F", fg: "#FFFFFF" },
    chapters: [
      { label: "Idea", body: "Frogging Nook is more than a crochet brand: it is a shared space for creativity, connection and new beginnings.", rows: [["01.jpg", "02.jpg"]] },
      { label: "Identity", body: "Each rounded form in the mark is a maker, a learner or a creator, separate but connected, together making the Nook. The typeface is bold yet gentle, carrying the rhythm of creating, undoing and growing together.", rows: [["04.jpg", "05.jpg"], ["06.jpg", "07.jpg"]] },
      { label: "Applications", body: "Tote bags, yarn bands, swing tags, stickers, woven labels and the Bloom & Stitch workshop poster.", rows: [["03.jpg", "08.jpg"]] }
    ]
  },
  {
    slug: "mr-gole",
    client: "Mr Gole",
    title: "Mr Gole. Approved.",
    year: "2026",
    category: "Creator brand",
    summary: "A personal brand for a food and travel vlogger: a bold wordmark, a yellow and blue palette, a character illustration, stickers and merch.",
    cover: "01.jpg",
    swatch: { bg: "#FCE45B", fg: "#141414" },
    chapters: [
      { label: "Brief", body: "Mr Gole is a food and travel vlogger who brings the flavours, culture and stories of every place he visits to life across YouTube, Instagram and TikTok. The goal: strengthen his identity as a food and travel creator.", rows: [["02.jpg"]] },
      { label: "Identity", body: "A simple, bold Mr Gole. wordmark, with the full stop making the name feel finished and brand ready. Yellow and black give instant contrast, and blue balances it with calm.", rows: [["04.jpg", "05.jpg"]] },
      { label: "Applications", body: "Stickers, takeaway packaging, caps and social templates that mix English and Nepali to reach a wider audience.", rows: [["03.jpg"], ["06.jpg", "05.jpg"]] }
    ]
  },
  {
    slug: "breathless",
    client: "Breathless",
    title: "Live the spirit of the Himalayas",
    year: "2025",
    category: "Trekking",
    summary: "A social campaign for a 14 day Everest Base Camp trek: black and white mountain photography, route maps and red Breathless markers.",
    cover: "05.jpg",
    swatch: { bg: "#141414", fg: "#E2462B" },
    chapters: [
      { label: "Campaign", body: "Black and white Himalayan photography with route maps from Kathmandu to Namche and red markers that pick out each peak and stop.", rows: [["01.jpg", "02.jpg"]] },
      { label: "Posts", body: "Short, physical lines: '14 days. Countless steps. An iconic trip.'", rows: [["03.jpg", "04.jpg"]] }
    ]
  }
];
