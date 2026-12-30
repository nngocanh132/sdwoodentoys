import { Language } from '../context/LanguageContext';
import {
  BlogArticle,
  CampaignConfig,
  DiscountCode,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductCategoryConfig,
  ToyFinderConfig,
} from '../types';

export const CATEGORY_EN: Record<string, { label: string; description: string }> = {
  'blocks-construction': {
    label: 'Stacking & Building',
    description: 'Geometric wooden blocks that help children explore structure, balance, and spatial thinking.',
  },
  'sorting-puzzles': {
    label: 'Sorting & Puzzles',
    description: 'Shape, color, and size sorting games that strengthen careful observation.',
  },
  'math-counting': {
    label: 'Early Math',
    description: 'Counting rings, number boards, and tactile beads that support foundational number sense.',
  },
  'logic-games': {
    label: 'Logic Games',
    description: 'Gentle puzzle challenges that encourage trial, error, and problem-solving.',
  },
  'creative-open-ended': {
    label: 'Open-Ended Play',
    description: 'Rule-free wooden toys that leave room for natural imagination and storytelling.',
  },
};

export const PRODUCT_EN: Record<
  string,
  {
    name: string;
    shortDescription: string;
    description: string;
    ageLabel: string;
    materials: string;
    dimensions: string;
    pieceCount?: string;
    safetyInfo: string;
    variants?: Record<string, string>;
  }
> = {
  'prod-mg026': {
    name: 'MG026 Discovery Wooden Toy Set',
    shortDescription:
      'SD Wooden Toys’ signature set, designed for everyday stacking, problem-solving, and creative play.',
    description:
      'MG026 is a standout choice for families looking for a versatile wooden toy that encourages focus and natural thinking. Detailed specifications and the full play guide are being updated for the latest batch.',
    ageLabel: 'Ages 3+',
    materials: 'Natural wood (detailed specs updating)',
    dimensions: 'Updating',
    pieceCount: 'Updating',
    safetyInfo:
      'Recommended for the listed age group with adult supervision for younger children.',
    variants: {
      'v-mg026-std': 'Standard edition',
      'v-mg026-gift': 'With gift box',
    },
  },
  'prod-demo-01': {
    name: 'Natural Wooden Stacking Blocks',
    shortDescription:
      'Minimalist geometric blocks for building towers, houses, and discovering balance through free play.',
    description:
      'Includes cylinders, cubes, triangles, and arches in warm, calm wood tones. With no fixed rules, children can invent their own models or build side-by-side with parents.',
    ageLabel: 'Ages 2–6+',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '24 pieces',
    safetyInfo: 'Adult supervision recommended for younger children.',
  },
  'prod-demo-02': {
    name: 'Wooden Counting Rings & Number Board',
    shortDescription:
      'A tactile board pairing stacking rings with number tiles to introduce quantity and counting order.',
    description:
      'Helps children connect written numerals directly to physical wooden rings. Soft shades of natural wood, moss green, and sage keep the experience calm and focused.',
    ageLabel: 'Ages 2–5',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: 'Wooden board & counting rings',
    safetyInfo: 'Not recommended under the listed age due to small parts.',
  },
  'prod-demo-03': {
    name: 'Carry-Along Geometric Shape Sorter',
    shortDescription:
      'A wooden box with a handle and geometric blocks that build hand–eye coordination.',
    description:
      'Made for early exploration of basic shapes. Children inspect the cutouts, rotate each block until it fits, and build a tidy cleanup habit when play ends.',
    ageLabel: 'Ages 1–3',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '1 wooden box + 8 shape blocks',
    safetyInfo: 'Thoughtfully smoothed edges designed for little hands.',
  },
  'prod-demo-04': {
    name: '7-Piece Wooden Tangram Puzzle',
    shortDescription:
      'A classic geometric puzzle that strengthens spatial imagination and logical reasoning.',
    description:
      'Seven foundational wooden pieces form dozens of familiar shapes like boats, houses, and numbers. Ideal for quiet solo play or relaxed family challenges.',
    ageLabel: 'Ages 3–6+',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '7 puzzle pieces + wooden tray',
    safetyInfo: 'Adult supervision recommended for children under 3.',
  },
  'prod-demo-05': {
    name: 'Muted Earth-Tone Wooden Rainbow',
    shortDescription:
      'Softly nested wooden arches in earthy tones, ideal for stacking and decorating play corners.',
    description:
      'A classic open-ended toy in a calm minimalist palette. Children can stack from largest to smallest, build tunnels for toy cars, or combine arches with other blocks.',
    ageLabel: 'Ages 1–5',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '6 nested arches',
    safetyInfo: 'Inspect wood surfaces periodically and discontinue use if cracked.',
  },
  'prod-demo-06': {
    name: 'Wooden Geometric Lacing Beads',
    shortDescription:
      'Shaped wooden beads with rigid-tip cords that nurture patience and finger dexterity.',
    description:
      'Lacing encourages smooth coordination between both hands and steady visual focus. Parents can also invite children to build repeating color or shape patterns.',
    ageLabel: 'Ages 2–5',
    materials: 'Natural wood & cotton cord',
    dimensions: 'Updating',
    pieceCount: '18 wooden beads + 2 cords',
    safetyInfo: 'Adult supervision required when children handle cords.',
  },
  'prod-demo-07': {
    name: 'Double-Sided Wooden Bead Abacus',
    shortDescription:
      'A compact wooden abacus frame that makes early addition and subtraction visual and hands-on.',
    description:
      'Instead of rote memorization, children slide each row of wooden beads to verify sums and differences for themselves. Warm wood tones fit naturally on any study desk.',
    ageLabel: 'Ages 3–6+',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: 'Wooden frame + 50 sliding beads',
    safetyInfo: 'Recommended for ages 3 and up.',
  },
  'prod-demo-08': {
    name: 'Wooden Balancing Stone Tower',
    shortDescription:
      'Faceted wooden blocks that gently challenge balance, patience, and spatial focus.',
    description:
      'Unlike standard cubes, uneven facets encourage children to feel where the center of gravity rests before adding the next block. Great for solo focus or taking turns with family.',
    ageLabel: 'Ages 3–6+',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '12 faceted blocks',
    safetyInfo: 'Recommended for ages 3 and up.',
  },
  'prod-demo-09': {
    name: 'Architectural Wooden Building Set (Large Box)',
    shortDescription:
      'An expanded building block collection in varied sizes for creative family play spaces.',
    description:
      'Includes columns, beams, arches, and triangular roofs so children can grow from simple houses to miniature neighborhoods. Wonderful as a birthday gift or shared sibling set.',
    ageLabel: 'Ages 3–6+',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '64 pieces',
    safetyInfo: 'Store in a dry place away from excess moisture.',
  },
  'prod-demo-10': {
    name: 'Wooden Learning Clock & Shape Sorter',
    shortDescription:
      'A clock face with removable number blocks to explore daily routines and telling time.',
    description:
      'Doubles as a simple shape sorter for younger kids and helps older children practice reading hour and minute hands around familiar moments like meals, play, and bedtime.',
    ageLabel: 'Ages 3–6+',
    materials: 'Natural wood',
    dimensions: 'Updating',
    pieceCount: '1 clock base + 12 number blocks',
    safetyInfo: 'Parental guidance recommended for younger children.',
  },
};

export const TOY_FINDER_EN = {
  ageRanges: {
    '1-2': {
      label: '1–2 years',
      subtitle: 'Tactile exploration, grasping, and basic sorting',
    },
    '2-3': {
      label: '2–3 years',
      subtitle: 'Colors, shapes, and hand–eye coordination',
    },
    '3-5': {
      label: '3–5 years',
      subtitle: 'Logic, creative building, and early numbers',
    },
    '6-plus': {
      label: '6+ years',
      subtitle: 'Problem-solving, spatial structures, and group play',
    },
  } as Record<string, { label: string; subtitle: string }>,
  learningGoals: {
    'fine-motor': {
      label: 'Fine motor skills',
      shortDesc: 'Builds hand dexterity and hand–eye coordination.',
      description: 'Grasping, stacking, lacing beads, and placing blocks into slots.',
    },
    logic: {
      label: 'Logical thinking',
      shortDesc: 'Spots patterns, compares sizes, and reasons through steps.',
      description: 'Ordering by size, matching pairs, and recognizing visual patterns.',
    },
    'problem-solving': {
      label: 'Problem-solving',
      shortDesc: 'Tries different approaches to solve gentle challenges.',
      description: 'Encourages children to experiment when pieces do not fit or towers tilt.',
    },
    creativity: {
      label: 'Creativity',
      shortDesc: 'Builds freely and invents personal stories.',
      description: 'Open-ended toys that spark imagination with no single right answer.',
    },
    'color-shape': {
      label: 'Colors & shapes',
      shortDesc: 'Distinguishes basic geometry and harmonious shades.',
      description: 'Grows everyday vocabulary for circles, squares, triangles, and colors.',
    },
    'early-math': {
      label: 'Early math',
      shortDesc: 'Explores counting, quantity, and simple arithmetic.',
      description: 'Represents numbers with tangible wooden objects children can see and touch.',
    },
  } as Record<string, { label: string; shortDesc: string; description: string }>,
  playPreferences: {
    stacking: {
      label: 'Stacking',
      description: 'Stacking tall towers and balancing rings or wooden arches.',
    },
    building: {
      label: 'Building',
      description: 'Creating houses, bridges, and 3D structures.',
    },
    'matching-sorting': {
      label: 'Matching & sorting',
      description: 'Fitting shapes into cutouts and grouping by color or size.',
    },
    creative: {
      label: 'Creative play',
      description: 'Free-form play combining wooden pieces in imaginative ways.',
    },
    independent: {
      label: 'Independent play',
      description: 'Quiet, self-paced discovery where children build focus.',
    },
    family: {
      label: 'Family interaction',
      description: 'Great for parents and kids to play and ask open questions together.',
    },
  } as Record<string, { label: string; description: string }>,
  budgetRanges: {
    'under-300': 'Under 300,000₫',
    '300-500': '300,000–500,000₫',
    '500-1000': '500,000–1,000,000₫',
    'over-1000': 'Over 1,000,000₫',
  } as Record<string, string>,
};

export const BLOG_EN: Record<
  string,
  {
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    authorLabel: string;
    sections: Array<{ heading: string; paragraphs: string[] }>;
  }
> = {
  'blog-1': {
    title: 'How to Choose Wooden Toys by Your Child’s Age',
    excerpt:
      'Every stage from 1 to 6+ explores the world differently. Here is a practical overview to help parents pick with confidence.',
    category: 'Toy Selection Guide',
    readTime: '4 min read',
    authorLabel: 'SD Wooden Toys Team',
    sections: [
      {
        heading: 'Ages 1–2: Touch, grasping, and simple sorting',
        paragraphs: [
          'In the earliest years, children explore through touch and simple actions like putting pieces in, taking them out, and stacking a few large blocks. Classic shape sorters with chunky, easy-to-hold pieces are a popular choice for this stage.',
          'Always follow the recommended age guidance and stay nearby when young children play with removable pieces.',
        ],
      },
      {
        heading: 'Ages 2–5: Colors, shapes, and imagination',
        paragraphs: [
          'As hand–eye coordination matures, children grow excited about taller towers, fitting puzzles, lacing beads, and connecting numbers to tactile counters.',
          'This is also a wonderful stage for open-ended wooden blocks or rainbow arches that invite personal stories and original builds.',
        ],
      },
      {
        heading: 'Ages 6+: Spatial thinking and family play',
        paragraphs: [
          'Older children enjoy patient challenges such as multi-level architectural builds, Tangram puzzles, and balancing stone towers. Playtime naturally becomes a calm moment for conversation across the family.',
        ],
      },
    ],
  },
  'blog-2': {
    title: 'Exploring SD’s Core Educational Toy Categories',
    excerpt:
      'Clear grouping by play style and learning goal helps parents and gift buyers find the right toy faster.',
    category: 'Product Knowledge',
    readTime: '5 min read',
    authorLabel: 'SD Wooden Toys Team',
    sections: [
      {
        heading: 'Why organizing by learning goal helps',
        paragraphs: [
          'Shopping online can feel overwhelming when products lack clear descriptions of how they are actually played. Grouping toys by goals like fine motor skills, logic, or creativity makes browsing calm and purposeful.',
        ],
      },
      {
        heading: 'Main toy groups at SD Wooden Toys',
        paragraphs: [
          '1. Stacking & Building: Classic blocks and expanded architectural sets to explore balance and structure.',
          '2. Sorting & Puzzles: Shape sorters, lacing beads, and flat puzzles that nurture careful observation.',
          '3. Early Math: Counting rings, bead abacuses, and wooden clocks that turn abstract numbers into tactile objects.',
        ],
      },
      {
        heading: 'Pair browsing with SD Toy Finder',
        paragraphs: [
          'If you are unsure which category fits best, try SD Toy Finder to filter by age group, learning goals, play preferences, and budget.',
        ],
      },
    ],
  },
  'blog-3': {
    title: 'Gentle Ways to Learn Through Play at Home',
    excerpt:
      'Simple ideas to turn a small corner of your home into a warm discovery space without putting pressure on your child.',
    category: 'Learning Corner',
    readTime: '4 min read',
    authorLabel: 'SD Wooden Toys Team',
    sections: [
      {
        heading: 'Start by observing your child’s natural pace',
        paragraphs: [
          'Learning through play does not need a rigid curriculum. Often, placing just 2–3 toys neatly on a low wooden tray is enough for a child to gravitate toward what sparks their curiosity that day.',
        ],
      },
      {
        heading: 'Ask open questions instead of giving instructions',
        paragraphs: [
          'When children stack blocks, try asking "Which block do you think feels steadier at the bottom?" or "Is there another way to fit these pieces?" rather than showing the answer right away. This keeps play relaxed and builds initiative.',
        ],
      },
      {
        heading: 'Rotate toys to keep play fresh',
        paragraphs: [
          'Tucking a few sets away and rotating them back in a few weeks keeps the space tidy and brings fresh excitement when familiar wooden pieces return.',
        ],
      },
    ],
  },
  'blog-4': {
    title: 'How to Clean and Care for Wooden Toys',
    excerpt:
      'Simple cleaning and storage habits that keep natural wooden surfaces smooth and long-lasting.',
    category: 'Care & Maintenance',
    readTime: '3 min read',
    authorLabel: 'SD Wooden Toys Team',
    sections: [
      {
        heading: 'Wipe gently with a soft damp cloth',
        paragraphs: [
          'Avoid soaking wooden toys in water, as excess moisture can swell the grain or affect the finish. Wipe gently with a wrung-out soft cloth and let pieces air-dry in a ventilated spot.',
        ],
      },
      {
        heading: 'Avoid harsh direct sunlight and damp storage',
        paragraphs: [
          'Store toys in a dry box or shelf away from heaters and prolonged direct sunlight. Inspect loose pieces periodically and set aside any damaged parts.',
        ],
      },
      {
        heading: 'General note',
        paragraphs: [
          'These are general wooden toy care tips. Always follow any specific care instructions included with your product.',
        ],
      },
    ],
  },
  'blog-5': {
    title: 'Discover MG026 — Our Featured Wooden Toy Set',
    excerpt:
      'Ideas for playing alongside your child with MG026 and what makes it a versatile family favorite.',
    category: 'Featured Product',
    readTime: '4 min read',
    authorLabel: 'SD Wooden Toys Team',
    sections: [
      {
        heading: 'Why parents gravitate toward MG026',
        paragraphs: [
          'Built around thoughtful, hands-on discovery, MG026 adapts smoothly to both calm solo focus and shared family play.',
          'It invites children to observe, experiment, and build steady coordination a little more each day.',
        ],
      },
      {
        heading: 'Simple ways to play together at home',
        paragraphs: [
          'Start by letting your child explore each piece freely, then invite curiosity with open prompts like "What would you like to build today?" or "How can we make this stand steadier?"',
        ],
      },
      {
        heading: 'Check the match with SD Toy Finder',
        paragraphs: [
          'Still comparing MG026 with other sets in the shop? Open SD Toy Finder to match by age, learning goals, play style, and budget.',
        ],
      },
    ],
  },
};

export const CAMPAIGN_EN = {
  headline: 'MG026 — A Thoughtful Start to Purposeful Play',
  subheadline:
    'A signature set from SD Wooden Toys that encourages logical thinking, steady focus, and open creativity through natural wooden play.',
  customerInsight:
    'Parents want wooden toys that feel calm and close to nature while helping children stay engaged longer — without feeling lost in confusing product listings.',
  bigIdea:
    'Choosing the right toy starts with understanding how your child plays — clear details and easy matching with SD Toy Finder.',
  keyMessage:
    'Discover MG026 through a warm, clutter-free, and friendly shopping experience at SD Educational Toy Store.',
  offer: 'Use code MG026DEMO for 50,000₫ off orders from 450,000₫.',
  period: 'Special offer for online shoppers',
  targetAudience: 'Parents, caregivers, and gift buyers shopping for children aged 3 and up.',
  ctaLabel: 'Add to cart',
  seoTitle: 'MG026 — Featured Product | SD Educational Toy Store',
  seoDescription:
    'Explore the MG026 educational wooden toy set at SD Educational Toy Store — designed for calm, purposeful learning through play.',
  customerProblem: [
    'Hard to tell which toy genuinely fits a child’s current stage.',
    'Missing clarity around learning goals, play style, and care instructions.',
    'Spending too much time sorting through uncategorized products.',
    'Wanting a smooth, transparent ordering and return experience.',
  ],
  verifiedHighlights: [
    'Featured SKU MG026 at SD Wooden Toys.',
    'Supports diverse goals: logical thinking, problem-solving, and creativity.',
    'Included in SD Toy Finder matching recommendations.',
    'Easy online ordering with status tracking inside your account.',
  ],
  faqs: [
    {
      question: 'What age group is MG026 recommended for?',
      answer:
        'It is suggested for children aged 3 and up, suited to both independent discovery and shared family play.',
    },
    {
      question: 'Can I check whether MG026 fits my child?',
      answer:
        'Yes. Use SD Toy Finder to pick age group, learning goals, play style, and budget. You will see matched recommendations with clear reasons.',
    },
    {
      question: 'Are there any promos available for MG026?',
      answer:
        'Apply code MG026DEMO (50,000₫ off orders from 450,000₫) or SDCHAO10 (10% off orders from 300,000₫) in your cart.',
    },
  ],
};

export const DISCOUNT_EN: Record<string, { description: string; expiryLabel: string }> = {
  'disc-1': {
    description: 'Welcome offer — 10% off orders from 300,000₫.',
    expiryLabel: 'Active',
  },
  'disc-2': {
    description: 'MG026 offer — 50,000₫ off orders from 450,000₫.',
    expiryLabel: 'Active',
  },
};

export const FAQ_EN = [
  {
    category: 'Account & Shopping',
    question: 'Do I need to log in to browse products or use SD Toy Finder?',
    answer:
      'No. You can freely browse the catalog, search, read Learning Corner articles, and use SD Toy Finder without logging in.',
  },
  {
    category: 'Account & Shopping',
    question: 'Why do I need an account before adding items to cart or checking out?',
    answer:
      'Logging in links your cart and orders to your personal account, keeping your order history private and easy to track.',
  },
  {
    category: 'SD Toy Finder',
    question: 'How does SD Toy Finder recommend toys?',
    answer:
      'SD Toy Finder filters toys that fit your child’s age group and maximum budget, then ranks them by the learning goals and play styles you select.',
  },
  {
    category: 'SD Toy Finder',
    question: 'Does the tool collect personal information about children?',
    answer:
      'No. It only asks for a broad age range, learning goals, play preferences, and planned budget — never a child’s name, exact birthdate, photo, or school.',
  },
  {
    category: 'Shipping & Returns',
    question: 'How are shipping fees calculated?',
    answer:
      'Standard shipping is free on orders from 600,000₫ (30,000₫ for orders under 600,000₫). Express shipping is a flat 55,000₫.',
  },
  {
    category: 'Payments',
    question: 'Which payment methods are available?',
    answer:
      'You can choose Cash on Delivery (COD), Bank Transfer, or Online Payment. Please note this storefront runs in simulated checkout mode so no real charges occur.',
  },
];

export const POLICY_EN: Record<
  'privacy' | 'returns' | 'dispute' | 'shipping',
  { title: string; subtitle: string; sections: Array<{ heading: string; bullets: string[] }> }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Respecting family privacy and minimizing personal data collection.',
    sections: [
      {
        heading: 'Information you provide',
        bullets: [
          'When registering an account or checking out, you provide basic contact and shipping information solely to manage your orders inside your account.',
          'SD Toy Finder only uses broad age group, learning goals, play preferences, and budget range — never children’s names, birthdates, photos, or school details.',
        ],
      },
      {
        heading: 'How information is used',
        bullets: [
          'To link your cart and order history to your personal customer account.',
          'To improve product recommendations and respond to support messages you send.',
        ],
      },
      {
        heading: 'Simulated checkout note',
        bullets: [
          'This website operates as a simulated shopping experience; no real payment credentials are collected or transmitted to external banks.',
        ],
      },
    ],
  },
  returns: {
    title: 'Return & Exchange Policy',
    subtitle: 'Clear, fair guidelines to help families shop with peace of mind.',
    sections: [
      {
        heading: 'Eligible return cases',
        bullets: [
          'Products arriving damaged, missing parts, or mismatched against the confirmed order.',
          'Items kept unused in original condition with all pieces included.',
        ],
      },
      {
        heading: 'How to request support',
        bullets: [
          'Share your order number from Account → My Orders via the Contact page.',
          'Include a brief description so our team can assist promptly.',
        ],
      },
    ],
  },
  dispute: {
    title: 'Dispute Resolution',
    subtitle: 'Transparent steps to listen and resolve questions fairly.',
    sections: [
      {
        heading: 'Receiving feedback',
        bullets: [
          'Customers can submit feedback or order questions anytime through our Contact form or support email.',
          'Every request is reviewed carefully alongside the order record.',
        ],
      },
      {
        heading: 'Resolution approach',
        bullets: [
          'We aim to communicate clearly, review facts neutrally, and propose a practical solution that respects the customer’s experience.',
        ],
      },
    ],
  },
  shipping: {
    title: 'Shipping & Payment',
    subtitle: 'Nationwide delivery estimates and available payment options.',
    sections: [
      {
        heading: 'Shipping options',
        bullets: [
          'Standard shipping (2–4 business days): Free for orders from 600,000₫, or 30,000₫ below 600,000₫.',
          'Express shipping (1–2 business days): Flat 55,000₫ nationwide.',
        ],
      },
      {
        heading: 'Payment options',
        bullets: [
          'Cash on Delivery (COD), Bank Transfer, or Online Payment (simulated flow — no real charges).',
        ],
      },
    ],
  },
};

export const ORDER_STATUS_EN: Record<OrderStatus, string> = {
  Pending: 'Pending',
  Confirmed: 'Confirmed',
  Processing: 'Preparing',
  Shipped: 'Shipped',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
};

export const PAYMENT_METHOD_EN: Record<PaymentMethod | string, string> = {
  cod: 'Cash on delivery (COD — Simulated)',
  'bank-transfer-demo': 'Bank transfer (Simulated)',
  'sandbox-demo': 'Online payment (Simulated)',
};

export const PROVINCE_NAME_EN: Record<string, string> = {
  'An Giang': 'An Giang',
  'Bắc Ninh': 'Bac Ninh',
  'Cà Mau': 'Ca Mau',
  'Cao Bằng': 'Cao Bang',
  'Đắk Lắk': 'Dak Lak',
  'Điện Biên': 'Dien Bien',
  'Đồng Nai': 'Dong Nai',
  'Đồng Tháp': 'Dong Thap',
  'Gia Lai': 'Gia Lai',
  'Hà Tĩnh': 'Ha Tinh',
  'Hưng Yên': 'Hung Yen',
  'Khánh Hòa': 'Khanh Hoa',
  'Lai Châu': 'Lai Chau',
  'Lâm Đồng': 'Lam Dong',
  'Lạng Sơn': 'Lang Son',
  'Lào Cai': 'Lao Cai',
  'Nghệ An': 'Nghe An',
  'Ninh Bình': 'Ninh Binh',
  'Phú Thọ': 'Phu Tho',
  'Quảng Ngãi': 'Quang Ngai',
  'Quảng Ninh': 'Quang Ninh',
  'Quảng Trị': 'Quang Tri',
  'Sơn La': 'Son La',
  'Tây Ninh': 'Tay Ninh',
  'Thái Nguyên': 'Thai Nguyen',
  'Thành phố Cần Thơ': 'Can Tho City',
  'Thành phố Đà Nẵng': 'Da Nang City',
  'Thành phố Hà Nội': 'Hanoi',
  'Thành phố Hải Phòng': 'Hai Phong City',
  'Thành phố Hồ Chí Minh': 'Ho Chi Minh City',
  'Thành phố Huế': 'Hue City',
  'Thanh Hóa': 'Thanh Hoa',
  'Tuyên Quang': 'Tuyen Quang',
  'Vĩnh Long': 'Vinh Long',
};

export function localizeProvinceName(canonicalName: string, lang: Language): string {
  if (lang === 'vi') return canonicalName;
  return PROVINCE_NAME_EN[canonicalName] ?? canonicalName;
}

export function localizeCategory(cat: ProductCategoryConfig, lang: Language): ProductCategoryConfig {
  if (lang === 'vi') return cat;
  const en = CATEGORY_EN[cat.id];
  return en ? { ...cat, ...en } : cat;
}

export function localizeProduct(product: Product, lang: Language): Product {
  if (lang === 'vi') return product;
  const en = PRODUCT_EN[product.id];
  if (!en) return product;
  return {
    ...product,
    name: en.name,
    shortDescription: en.shortDescription,
    description: en.description,
    ageLabel: en.ageLabel,
    materials: en.materials,
    dimensions: en.dimensions,
    pieceCount: en.pieceCount ?? product.pieceCount,
    safetyInfo: en.safetyInfo,
    variants: product.variants?.map((v) => ({
      ...v,
      label: en.variants?.[v.id] ?? v.label,
    })),
  };
}

export function localizeToyFinderConfig(cfg: ToyFinderConfig, lang: Language): ToyFinderConfig {
  if (lang === 'vi') return cfg;
  return {
    ...cfg,
    ageRanges: cfg.ageRanges.map((a) => ({
      ...a,
      ...(TOY_FINDER_EN.ageRanges[a.id] ?? {}),
    })),
    learningGoals: cfg.learningGoals.map((g) => ({
      ...g,
      ...(TOY_FINDER_EN.learningGoals[g.id] ?? {}),
    })),
    playPreferences: cfg.playPreferences.map((p) => ({
      ...p,
      ...(TOY_FINDER_EN.playPreferences[p.id] ?? {}),
    })),
    budgetRanges: cfg.budgetRanges.map((b) => ({
      ...b,
      label: TOY_FINDER_EN.budgetRanges[b.id] ?? b.label,
    })),
  };
}

export function localizeBlog(post: BlogArticle, lang: Language): BlogArticle {
  if (lang === 'vi') return post;
  const en = BLOG_EN[post.id];
  return en ? { ...post, ...en } : post;
}

export function localizeCampaign(campaign: CampaignConfig, lang: Language): CampaignConfig {
  if (lang === 'vi') return campaign;
  return { ...campaign, ...CAMPAIGN_EN };
}

export function localizeDiscount(discount: DiscountCode, lang: Language): DiscountCode {
  if (lang === 'vi') return discount;
  const en = DISCOUNT_EN[discount.id];
  return en ? { ...discount, ...en } : discount;
}
