import { type Product } from "@/components/shop/ProductCard";

// The owner's seven official products (content correction guide, sections 3 and 9).
// Copy follows the guide. The sleeping mask also uses the owner's Annexure 1 text,
// because the guide has no approved description for it.
// Nothing the owner has not confirmed is published: no ingredient list, net quantity,
// price, or paraben claim without a source. Prices stay at 0 ("Price on Request")
// until the owner confirms them.
// SEO titles and descriptions come from the guide's section 9. "Free shipping above
// ₹499" is left out of every description until the owner confirms the shipping terms.
// The owner asked for the earlier products to stay on the site. They follow the seven
// above: the QORZÉL™ and ZÉHÉRA™ products with their Annexure 1 text, then Collagen
// Capsules and Lustrous Sandalwood Body Wash with only the facts printed on the pack.
const NO_PRICE = { priceNum: 0, priceText: "0" };

export const QORZEL = "QORZÉL™";
export const ZEHERA = "ZÉHÉRA™";

export const CATALOG: Product[] = [
  {
    id: "ana-sleeping-mask",
    slug: "ana-ayurvedic-bouncy-firm-face-sleeping-mask",
    name: "Ana Ayurvedic Bouncy & Firm Face Sleeping Mask",
    category: "Skin Care",
    productType: "Mask",
    concerns: ["Night care", "Dull skin"],
    descriptor: "Overnight face mask inspired by Ayurveda.",
    seoTitle: "Ana Ayurvedic Bouncy and Firm Face Sleeping Mask | Nutraciti",
    metaDescription: "Ana Ayurvedic Bouncy and Firm Face Sleeping Mask, an overnight face mask inspired by Ayurveda.",
    size: "50 g",
    img: "/products/ana-ayurvedic-bouncy-firm-face-sleeping-mask.png",
    imageAlt: "Ana Ayurvedic Bouncy and Firm Face Sleeping Mask pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "Ana Ayurvedic Bouncy & Firm Face Sleeping Mask is an overnight face mask formulated with botanical extracts, skin-conditioning oils, ceramide, niacinamide and hydrating ingredients. While you sleep, it is formulated to help replenish moisture and support the skin's natural barrier.",
      benefits: [
        { title: "Deep and lasting hydration", body: "Betaine, Beta Glucan, Pentavitin and D-Panthenol help attract and retain moisture overnight." },
        { title: "Supports the skin barrier", body: "Ceramide and Squalane help support the skin's natural moisture barrier and reduce dryness." },
        { title: "Bright and even-looking complexion", body: "Niacinamide and Tranexamic Acid help improve the look of dullness and uneven skin tone." },
        { title: "Botanical skin care", body: "Calendula, Pink Lotus, White Tea, Indian Water Lily, Sandalwood Extract, Jojoba Oil and Peach Oil." },
      ],
      keyIngredients: [
        { title: "Botanicals and oils", items: ["Calendula", "Pink Lotus", "White Tea", "Indian Water Lily", "Sandalwood Extract", "Jojoba Oil", "Peach Oil"] },
        { title: "Skin actives", items: ["Ceramide", "Squalane", "Niacinamide", "Tranexamic Acid", "Betaine", "Beta Glucan", "Pentavitin", "D-Panthenol"] },
      ],
      howToUse: [
        "Apply an even layer to clean face and neck before bedtime.",
        "Leave on overnight and rinse off the next morning.",
        "Use 2 to 3 times a week, or as required.",
      ],
      goodToKnow: ["Avoid direct contact with eyes. Rinse with water immediately if the product gets into your eyes."],
      badges: [],
      declarations: { commonName: "Face sleeping mask", netQuantity: "50 g" },
    },
  },
  {
    id: "pigmentation-face-serum",
    slug: "ayurvedic-pigmentation-face-serum",
    name: "Ayurvedic Pigmentation Face Serum",
    category: "Skin Care",
    productType: "Serum",
    concerns: ["Uneven tone", "Dull skin"],
    descriptor: "Face serum with saffron, licorice extract, niacinamide and vitamin C.",
    seoTitle: "Ayurvedic Pigmentation Face Serum | Nutraciti",
    metaDescription: "Face serum with saffron, licorice extract, niacinamide and vitamin C, formulated for the look of uneven tone and dark spots.",
    size: "30 ml",
    img: "/products/ayurvedic-pigmentation-face-serum.jpeg",
    imageAlt: "Ayurvedic Pigmentation Face Serum pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "Ayurvedic Pigmentation Face Serum is a lightweight face serum that pairs traditional botanicals, saffron and licorice extract, with niacinamide and vitamin C. It is formulated to help improve the look of uneven skin tone and dark spots when used regularly as part of a daily routine.",
      keyIngredients: [{ title: "Key ingredients", items: ["Saffron", "Licorice Extract", "Niacinamide", "Vitamin C"] }],
      howToUse: [
        "Cleanse your face and pat dry.",
        "Apply a few drops and spread evenly over face and neck.",
        "Follow with your moisturiser.",
        "If used in the morning, finish with sunscreen.",
      ],
      goodToKnow: ["Vitamin C and saffron products can make some skin sensitive. Patch test first."],
      badges: ["Paraben-free"],
      declarations: { commonName: "Face serum", netQuantity: "30 ml" },
    },
  },
  {
    id: "collagen-night-cream",
    slug: "ayurvedic-anti-aging-collagen-night-cream",
    name: "Ayurvedic Anti-Aging Collagen Night Cream",
    category: "Skin Care",
    productType: "Night cream",
    concerns: ["Night care", "Dull skin"],
    descriptor: "Night cream inspired by Ayurveda, made for evening use.",
    seoTitle: "Ayurvedic Anti-Aging Collagen Night Cream | Nutraciti",
    metaDescription: "Night cream inspired by Ayurveda, made for evening use as part of your skin care routine.",
    img: "/products/ayurvedic-anti-aging-collagen-night-cream.jpeg",
    imageAlt: "Ayurvedic Anti-Aging Collagen Night Cream pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "Ayurvedic Anti-Aging Collagen Night Cream is an evening cream inspired by Ayurvedic principles. It is formulated to moisturise skin overnight as part of a regular night-time routine.",
      howToUse: [
        "Cleanse your face and pat dry.",
        "Apply a small amount to face and neck in gentle upward strokes.",
        "Use at night.",
      ],
      badges: [],
      declarations: { commonName: "Night cream" },
    },
  },
  {
    id: "professional-face-serum",
    slug: "professional-face-serum",
    name: "Professional Face Serum",
    category: "Skin Care",
    productType: "Serum",
    concerns: ["Dull skin"],
    descriptor: "Vitamin C face serum with ferulic acid.",
    seoTitle: "Professional Face Serum with Vitamin C | Nutraciti",
    metaDescription: "Professional Face Serum with a vitamin C derivative and ferulic acid, formulated to help improve the look of dull skin.",
    img: "/products/professional-face-serum.jpeg",
    imageAlt: "Professional Face Serum pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "Professional Face Serum is a vitamin C face serum made with ferulic acid. It is formulated to help improve the look of dull-looking skin when used regularly as part of a daily routine.",
      howToUse: [
        "Cleanse your face and pat dry.",
        "Apply a few drops over face and neck.",
        "Follow with your moisturiser, and with sunscreen if you use it in the morning.",
      ],
      goodToKnow: ["Patch test before first use."],
      badges: [],
      declarations: { commonName: "Face serum" },
    },
  },
  {
    id: "fluid-shield-sunscreen",
    slug: "fluid-shield-sunscreen-spf-50-pa",
    name: "Fluid Shield Sunscreen SPF 50 PA++++",
    category: "Skin Care",
    productType: "Sunscreen",
    concerns: ["Sun protection"],
    descriptor: "Lightweight fluid sunscreen, SPF 50 PA++++.",
    seoTitle: "Fluid Shield Sunscreen SPF 50 PA++++ | Nutraciti",
    metaDescription: "Fluid Shield Sunscreen with SPF 50 and PA++++ ratings, a lightweight fluid texture for daily use.",
    img: "/products/fluid-shield-sunscreen-spf-50-pa.png",
    imageAlt: "Fluid Shield Sunscreen SPF 50 PA++++ pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "Fluid Shield Sunscreen is a lightweight fluid sunscreen rated SPF 50 for UVB and PA++++ for UVA. It is made for daily use as the last step of your morning skin care routine.",
      howToUse: [
        "Apply generously to face and neck, about two finger-lengths, as the last step of your morning routine.",
        "Apply 15 minutes before going out in the sun.",
        "Reapply every 2 to 3 hours when outdoors, and after swimming or heavy sweating.",
      ],
      goodToKnow: [
        "Sunscreen is one part of sun protection. Also limit time in strong sun and wear protective clothing, a hat and sunglasses.",
      ],
      badges: ["Paraben-free"],
      declarations: { commonName: "Sunscreen" },
    },
  },
  {
    id: "anti-hair-treatment",
    slug: "ayurvedic-anti-hair-treatment",
    name: "Ayurvedic Anti-Hair Treatment",
    category: "Hair Care",
    productType: "Hair treatment",
    descriptor: "Scalp and hair treatment inspired by Ayurvedic herbs.",
    seoTitle: "Ayurvedic Anti-Hair Treatment | Nutraciti",
    metaDescription: "Ayurvedic hair and scalp treatment from Nutraciti, inspired by Ayurvedic herbs.",
    size: "50 ml",
    img: "/products/ayurvedic-anti-hair-treatment.jpeg",
    imageAlt: "Ayurvedic Anti-Hair Treatment pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "Ayurvedic Anti-Hair Treatment is a scalp and hair treatment inspired by Ayurvedic herbs. It is made to be used as part of a regular hair care routine.",
      howToUse: ["Part the hair and apply a few drops to the scalp.", "Massage gently with your fingertips."],
      goodToKnow: ["Avoid contact with eyes. Patch test before first use."],
      badges: ["Paraben-free"],
      declarations: { commonName: "Hair treatment", netQuantity: "50 ml" },
    },
  },
  {
    id: "18-herbs-hair-oil",
    slug: "18-herbs-hair-oil",
    name: "18 Herbs Hair Oil",
    category: "Hair Care",
    productType: "Hair oil",
    descriptor: "Hair oil blended with 18 herbs including bhringraj and amla.",
    seoTitle: "18 Herbs Hair Oil | Nutraciti",
    metaDescription: "18 Herbs Hair Oil with bhringraj and amla, inspired by Ayurveda, for regular scalp and hair care.",
    img: "/products/18-herbs-hair-oil.jpeg",
    imageAlt: "18 Herbs Hair Oil pack on a plain background",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "18 Herbs Hair Oil is a hair oil inspired by Ayurvedic herbs, including bhringraj and amla, in a coconut oil base. It is made for regular scalp massage and hair care.",
      howToUse: [
        "Take a small amount of oil and warm it between your palms.",
        "Massage into the scalp and along the length of the hair.",
        "Leave on for a while, then wash with a mild shampoo.",
      ],
      goodToKnow: ["Avoid contact with eyes. Patch test before first use."],
      badges: ["Paraben-free"],
      declarations: { commonName: "Hair oil" },
    },
  },
  {
    id: "zehera-hair-fall-control-serum",
    slug: "zehera-hair-fall-control-serum",
    name: `${ZEHERA} Premium Ayurvedic Hair Fall Control Serum`,
    category: "Hair Care",
    productType: "Hair serum",
    descriptor: "Stronger Roots. Nourished Scalp. Healthier-Looking Hair.",
    seoTitle: "ZÉHÉRA Premium Ayurvedic Hair Fall Control Serum | Nutraciti",
    metaDescription: "A lightweight, leave-on scalp serum with Ayurvedic botanical extracts and modern hair-care ingredients, to nourish the scalp and strengthen hair from the roots.",
    size: "50 ml",
    img: "/products/zehera-hair-fall-control-serum.jpeg",
    imageAlt: "ZÉHÉRA Premium Ayurvedic Hair Fall Control Serum boxes, front, ingredients and back panels",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "A lightweight, leave-on scalp serum with a powerful combination of Ayurvedic botanical extracts and modern hair-care ingredients. Helps nourish the scalp, strengthen hair from the roots and reduce the appearance of hair fall associated with weak and fragile hair.",
      benefits: [
        { title: "Ayurvedic Botanical Complex", body: "Green Tea, Mandukparni, Rosemary, Coffee, Ashwagandha, Neeli, Bhringraj, Amla, Rice Protein and Karanja Oil." },
        { title: "Advanced Root & Scalp Care", body: "AnaGain + Caffeine, Niacinamide, Zinc PCA, Zinc Gluconate, D-Panthenol (Provitamin B5), Sodium Hyaluronate and Glycerin." },
        { title: "Benefits", points: ["Stronger roots", "Reduced hair fall appearance", "Nourished scalp", "Healthier, fuller-looking hair", "Hydrated scalp without greasiness"] },
      ],
      keyIngredients: [
        { title: "Ayurvedic Botanicals", items: ["Green Tea", "Mandukparni", "Rosemary", "Coffee", "Ashwagandha", "Neeli", "Bhringraj", "Amla", "Rice Protein", "Karanja Oil"] },
        { title: "Root & Scalp Actives", items: ["AnaGain", "Caffeine", "Niacinamide", "Zinc PCA", "Zinc Gluconate", "D-Panthenol (Provitamin B5)", "Sodium Hyaluronate", "Glycerin"] },
      ],
      howToUse: ["Apply a few drops directly onto clean, dry or slightly damp scalp.", "Massage with fingertips until absorbed.", "Do not rinse.", "Use once or twice daily for best results."],
      badges: ["Ayurvedic Wisdom", "Modern Hair Science", "No Rinse Formula"],
      declarations: { commonName: "Hair serum", netQuantity: "50 ml" },
    },
  },
  {
    id: "qorzel-ana-sleeping-mask",
    slug: "qorzel-ana-sleeping-mask",
    name: `${QORZEL} Ana Bouncy & Firm Sleeping Mask`,
    category: "Skin Care",
    productType: "Mask",
    concerns: ["Night care", "Dull skin"],
    descriptor: "Wake Up to Soft, Hydrated & Bouncy-Looking Skin",
    seoTitle: "QORZÉL Ana Bouncy and Firm Sleeping Mask | Nutraciti",
    metaDescription: "An overnight skincare mask with botanical extracts, skin-conditioning oils, ceramide, niacinamide and hydrating ingredients, for softer, smoother, hydrated-feeling skin.",
    size: "50 g",
    img: "/products/qorzel-ana-sleeping-mask.jpeg",
    imageAlt: "QORZÉL Ana Bouncy and Firm Sleeping Mask jar and box",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "A luxurious overnight skincare mask thoughtfully formulated with a blend of botanical extracts, skin-conditioning oils, ceramide, niacinamide and hydrating ingredients. While you sleep, the formula helps replenish moisture, support the skin's natural barrier and improve the appearance of skin texture. With regular use, skin feels softer, smoother, deeply hydrated and more supple, with a fresh, healthy-looking glow.",
      benefits: [
        { title: "Deep & Lasting Hydration", body: "Betaine, Beta Glucan, Pentavitin and D-Panthenol help attract and retain moisture, supporting softer, plumper skin overnight." },
        { title: "Bouncy & Firm-Looking Skin", body: "Hydration and skin-conditioning ingredients help improve suppleness and give a smoother, bouncier, firmer-looking appearance." },
        { title: "Supports the Skin Barrier", body: "Ceramide and Squalane help support the skin's natural moisture barrier and reduce dryness." },
        { title: "Bright & Even-Looking Complexion", body: "Niacinamide and Tranexamic Acid help improve dullness and uneven skin tone." },
        { title: "Botanical Skin Care", body: "Calendula, Pink Lotus, White Tea, Indian Water Lily, Sandalwood Extract, Jojoba Oil and Peach Oil." },
      ],
      keyIngredients: [
        { title: "Botanicals & Oils", items: ["Calendula", "Pink Lotus", "White Tea", "Indian Water Lily", "Sandalwood Extract", "Jojoba Oil", "Peach Oil"] },
        { title: "Skin Actives", items: ["Ceramide", "Squalane", "Niacinamide", "Tranexamic Acid", "Betaine", "Beta Glucan", "Pentavitin", "D-Panthenol"] },
      ],
      howToUse: ["Apply an even layer to clean face and neck before bedtime.", "Leave on overnight and rinse off the next morning.", "Use 2 to 3 times a week."],
      badges: ["Blended with Essential Oils", "No Paraben & Sulfate", "No Silicone"],
      declarations: { commonName: "Face sleeping mask", netQuantity: "50 g" },
    },
  },
  {
    id: "qorzel-dark-spot-serum",
    slug: "qorzel-brightening-dark-spot-serum",
    name: `${QORZEL} Premium Ayurvedic Brightening & Dark Spot Corrector Face Serum`,
    category: "Skin Care",
    productType: "Serum",
    concerns: ["Uneven tone", "Dull skin"],
    descriptor: "Brighter. Clearer. More Even-Looking Skin.",
    seoTitle: "QORZÉL Brightening and Dark Spot Corrector Face Serum | Nutraciti",
    metaDescription: "A lightweight face serum with papaya, saffron, licorice root, niacinamide, alpha arbutin and a vitamin C derivative, for the look of dark spots, dullness and uneven tone.",
    size: "30 ml",
    img: "/products/qorzel-brightening-dark-spot-serum.jpeg",
    imageAlt: "QORZÉL Premium Ayurvedic Brightening and Dark Spot Corrector Face Serum bottle and box",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "A lightweight face serum formulated with Papaya Extract, Orange Peel Extract, Grapefruit Extract, Saffron, Licorice Root Extract and Mandarin Oil, complemented by Niacinamide, Alpha Arbutin, Ethyl Ascorbic Acid, Hyaluronic Acid and Ceramide Complex. Designed to improve the appearance of dark spots, dullness and uneven skin tone, while providing hydration and skin barrier support.",
      benefits: [
        { title: "Powerful Botanical Brightening Complex", body: "Papaya, Orange Peel, Grapefruit, Saffron, Licorice Root and Mandarin Oil, with Niacinamide, Alpha Arbutin and Ethyl Ascorbic Acid (Vitamin C derivative)." },
        { title: "Hydration & Skin Barrier Support", body: "Hyaluronic Acid, Polyglutamic Acid, Betaine, Aquaxyl, D-Panthenol, Glycerine and Ceramide Complex." },
        { title: "What Your Skin Can Experience", points: ["Visibly reduced dark spots", "Brighter complexion", "Improved hydration", "Softer, smoother skin", "Natural radiance"] },
      ],
      keyIngredients: [
        { title: "Botanical Brightening Complex", items: ["Papaya Extract", "Orange Peel Extract", "Grapefruit Extract", "Saffron", "Licorice Root Extract", "Mandarin Oil"] },
        { title: "Brightening Actives", items: ["Niacinamide", "Alpha Arbutin", "Ethyl Ascorbic Acid (Vitamin C derivative)"] },
        { title: "Hydration & Barrier", items: ["Hyaluronic Acid", "Polyglutamic Acid", "Betaine", "Aquaxyl", "D-Panthenol", "Glycerine", "Ceramide Complex"] },
      ],
      howToUse: ["Apply a few drops to clean, dry skin.", "Spread over the face using your fingertips.", "Allow to absorb fully.", "Follow with moisturiser and sunscreen."],
      badges: ["No Paraben", "No Silicone", "Blended with Essential Oils"],
      declarations: { commonName: "Face serum", netQuantity: "30 ml" },
    },
  },
  {
    id: "qorzel-collagen-cream",
    slug: "qorzel-age-defying-collagen-cream",
    name: `${QORZEL} Age Defying Collagen Cream`,
    category: "Skin Care",
    productType: "Face cream",
    concerns: ["Dull skin"],
    descriptor: "Nourish. Hydrate. Restore Your Skin's Youthful-Looking Glow.",
    seoTitle: "QORZÉL Age Defying Collagen Cream | Nutraciti",
    metaDescription: "A daily face cream with natural collagen, peptides, niacinamide, ceramide complex, hyaluronic acid and botanical extracts, for skin that feels hydrated, smooth and supple.",
    size: "50 g",
    img: "/products/qorzel-age-defying-collagen-cream.jpeg",
    imageAlt: "QORZÉL Age Defying Collagen cream jar and box",
    ...NO_PRICE,
    status: "available",
    details: {
      overview:
        "A luxurious daily skincare formula created to help skin feel deeply hydrated, smooth, supple and nourished. Powered by Natural Collagen and enriched with botanical extracts, nourishing oils, Niacinamide, Ceramide Complex, Hyaluronic Acid and Peptides.",
      benefits: [
        { title: "The Power of Collagen", body: "Natural Collagen and Peptides help condition the skin and improve the appearance of softness, smoothness and suppleness." },
        { title: "Hydration & Skin Barrier Care", body: "Hyaluronic Acid, Glycerine and Ceramide Complex support hydration and the skin's natural moisture barrier." },
        { title: "Botanical Care for Radiant Skin", body: "Licorice Root, Rice Ferment, Jasmine Sambac, Milk Thistle, Bakuchi, Aloe Vera, Sweet Almond Oil and Rosehip Seed Oil." },
        { title: "What Your Skin Can Experience", points: ["Long-lasting moisturisation", "Smoother appearance", "Plumper look", "Improved radiance", "Reduced dullness"] },
      ],
      keyIngredients: [
        { title: "Collagen & Actives", items: ["Natural Collagen", "Peptides", "Niacinamide", "Ceramide Complex", "Hyaluronic Acid", "Glycerine"] },
        { title: "Botanicals & Oils", items: ["Licorice Root", "Rice Ferment", "Jasmine Sambac", "Milk Thistle", "Bakuchi", "Aloe Vera", "Sweet Almond Oil", "Rosehip Seed Oil"] },
      ],
      howToUse: ["Apply a few drops to clean, dry skin.", "Gently spread over the face using your fingertips.", "Follow with sunscreen for daytime use."],
      badges: ["Blended with Essential Oils", "No Paraben & Sulfate", "No Silicone"],
      declarations: { commonName: "Face cream", netQuantity: "50 g" },
    },
  },
  {
    id: "collagen-capsules",
    slug: "collagen-capsules",
    name: "Collagen Capsules",
    category: "Wellness",
    productType: "Capsules",
    descriptor: "Ayurvedic collagen blend with natural extracts, vitamins and minerals. Dietary supplement.",
    seoTitle: "Collagen Capsules | Nutraciti",
    metaDescription: "Nutraciti Ayurvedic Collagen Capsules, a dietary supplement with an Ayurvedic collagen blend, natural extracts, vitamins and minerals. 60 capsules.",
    size: "60 capsules",
    img: "/products/collagen-capsules.png",
    imageAlt: "Nutraciti Ayurvedic Collagen Capsules bottle and box",
    ...NO_PRICE,
    status: "available",
  },
  {
    id: "sandalwood-body-wash",
    slug: "lustrous-sandalwood-body-wash",
    name: "Lustrous Sandalwood Body Wash",
    category: "Body Care",
    productType: "Body wash",
    descriptor: "Foam body wash with sandalwood.",
    seoTitle: "Lustrous Sandalwood Body Wash | Nutraciti",
    metaDescription: "Nutraciti foam body wash with sandalwood. 200 ml.",
    size: "200 ml",
    img: "/products/lustrous-sandalwood-body-wash.png",
    imageAlt: "Nutraciti Sandalwood Foam Body Wash bottle with sandalwood logs",
    ...NO_PRICE,
    status: "available",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug);
}

// Homepage featured products (guide 6.4): catalogue order, not ranked by sales,
// because no sales data exists yet.
export const FEATURED_COUNT = 4;

// "You may also like" never includes the product being viewed. Products from the
// same care area come first, so a hair oil is not followed by face masks.
export function relatedProducts(slug: string, products: Product[] = CATALOG, count = 3): Product[] {
  const current = products.find((p) => p.slug === slug);
  const others = products.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current?.category);
  const rest = others.filter((p) => p.category !== current?.category);
  return [...same, ...rest].slice(0, count);
}
