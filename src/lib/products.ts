import { type Product } from "@/components/shop/ProductCard";
import { PLACEHOLDER_IMG } from "@/lib/badges";

export const QORZEL = "QORZÉL™";
export const ZEHERA = "ZÉHÉRA™";

// Prices are 0 until the client sends final pricing; the UI shows PRICE_TBD for 0.
const TBD = { priceText: "0", mrpText: "0", off: "", priceNum: 0 };

// Featured on the homepage and the /products page. Content is from Annexure 1.
// Photos are the client's pack renders from /images; swap in the HD shots when they arrive.
export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "zehera-hair-fall-control-serum", slug: "zehera-hair-fall-control-serum", brand: ZEHERA, category: "Hair Care",
    name: `${ZEHERA} Premium Ayurvedic Hair Fall Control Serum`, tag: "For Hair Fall",
    tagline: "Stronger Roots. Nourished Scalp. Healthier-Looking Hair.",
    active: "BHRINGRAJ + ANAGAIN", pills: ["BHRINGRAJ", "AMLA", "NEELI", "ASHWAGANDHA", "ROSEMARY", "ANAGAIN", "CAFFEINE", "NIACINAMIDE", "ZINC PCA"],
    ...TBD, ratingText: "", reviews: "", badge: "NEW", img: "/products/zehera-hair-fall-control-serum.jpeg", ratingNum: 0,
    details: {
      description: "A lightweight, leave-on scalp serum with a powerful combination of Ayurvedic botanical extracts and modern hair-care ingredients. Helps nourish the scalp, strengthen hair from the roots and reduce the appearance of hair fall associated with weak and fragile hair.",
      benefits: [
        { title: "Ayurvedic Botanical Complex", body: "Green Tea, Mandukparni, Rosemary, Coffee, Ashwagandha, Neeli, Bhringraj, Amla, Rice Protein and Karanja Oil." },
        { title: "Advanced Root & Scalp Care", body: "AnaGain + Caffeine, Niacinamide, Zinc PCA, Zinc Gluconate, D-Panthenol (Provitamin B5), Sodium Hyaluronate and Glycerin." },
        { title: "Benefits", points: ["Stronger roots", "Reduced hair fall appearance", "Nourished scalp", "Healthier, fuller-looking hair", "Hydrated scalp without greasiness"] },
      ],
      ingredients: [
        { title: "Ayurvedic Botanicals", items: ["Green Tea", "Mandukparni", "Rosemary", "Coffee", "Ashwagandha", "Neeli", "Bhringraj", "Amla", "Rice Protein", "Karanja Oil"] },
        { title: "Root & Scalp Actives", items: ["AnaGain", "Caffeine", "Niacinamide", "Zinc PCA", "Zinc Gluconate", "D-Panthenol (Provitamin B5)", "Sodium Hyaluronate", "Glycerin"] },
      ],
      howToUse: ["Apply a few drops directly onto clean, dry or slightly damp scalp.", "Massage with fingertips until absorbed.", "Do not rinse.", "Use once or twice daily for best results."],
      badges: ["Ayurvedic Wisdom", "Modern Hair Science", "No Rinse Formula"],
    },
  },
  {
    id: "qorzel-ana-sleeping-mask", slug: "qorzel-ana-sleeping-mask", brand: QORZEL, category: "Skin Care",
    name: `${QORZEL} Ana Bouncy & Firm Sleeping Mask`, tag: "For Hydration",
    tagline: "Wake Up to Soft, Hydrated & Bouncy-Looking Skin",
    active: "CERAMIDE + NIACINAMIDE", pills: ["CERAMIDE", "NIACINAMIDE", "SQUALANE", "PINK LOTUS"],
    ...TBD, ratingText: "", reviews: "", badge: "NEW", img: "/products/qorzel-ana-sleeping-mask.jpeg", ratingNum: 0,
    details: {
      description: "A luxurious overnight skincare mask thoughtfully formulated with a blend of botanical extracts, skin-conditioning oils, ceramide, niacinamide and hydrating ingredients. While you sleep, the formula helps replenish moisture, support the skin's natural barrier and improve the appearance of skin texture. With regular use, skin feels softer, smoother, deeply hydrated and more supple, with a fresh, healthy-looking glow.",
      benefits: [
        { title: "Deep & Lasting Hydration", body: "Betaine, Beta Glucan, Pentavitin and D-Panthenol help attract and retain moisture, supporting softer, plumper skin overnight." },
        { title: "Bouncy & Firm-Looking Skin", body: "Hydration and skin-conditioning ingredients help improve suppleness and give a smoother, bouncier, firmer-looking appearance." },
        { title: "Supports the Skin Barrier", body: "Ceramide and Squalane help support the skin's natural moisture barrier and reduce dryness." },
        { title: "Bright & Even-Looking Complexion", body: "Niacinamide and Tranexamic Acid help improve dullness and uneven skin tone." },
        { title: "Botanical Skin Care", body: "Calendula, Pink Lotus, White Tea, Indian Water Lily, Sandalwood Extract, Jojoba Oil and Peach Oil." },
      ],
      ingredients: [
        { title: "Botanicals & Oils", items: ["Calendula", "Pink Lotus", "White Tea", "Indian Water Lily", "Sandalwood Extract", "Jojoba Oil", "Peach Oil"] },
        { title: "Skin Actives", items: ["Ceramide", "Squalane", "Niacinamide", "Tranexamic Acid", "Betaine", "Beta Glucan", "Pentavitin", "D-Panthenol"] },
      ],
      howToUse: ["Apply an even layer to clean face and neck before bedtime.", "Leave on overnight and rinse off the next morning.", "Use 2–3 times a week."],
      badges: ["Blended with Essential Oils", "No Paraben & Sulfate", "No Silicone"],
    },
  },
  {
    id: "qorzel-dark-spot-serum", slug: "qorzel-brightening-dark-spot-serum", brand: QORZEL, category: "Skin Care",
    name: `${QORZEL} Premium Ayurvedic Brightening & Dark Spot Corrector Face Serum`, tag: "For Dark Spots",
    tagline: "Brighter. Clearer. More Even-Looking Skin.",
    active: "SAFFRON + ALPHA ARBUTIN", pills: ["SAFFRON", "LICORICE ROOT", "ALPHA ARBUTIN", "NIACINAMIDE"],
    ...TBD, ratingText: "", reviews: "", badge: "NEW", img: "/products/qorzel-brightening-dark-spot-serum.jpeg", ratingNum: 0,
    details: {
      description: "A lightweight face serum formulated with Papaya Extract, Orange Peel Extract, Grapefruit Extract, Saffron, Licorice Root Extract and Mandarin Oil, complemented by Niacinamide, Alpha Arbutin, Ethyl Ascorbic Acid, Hyaluronic Acid and Ceramide Complex. Designed to improve the appearance of dark spots, dullness and uneven skin tone, while providing hydration and skin barrier support.",
      benefits: [
        { title: "Powerful Botanical Brightening Complex", body: "Papaya, Orange Peel, Grapefruit, Saffron, Licorice Root and Mandarin Oil, with Niacinamide, Alpha Arbutin and Ethyl Ascorbic Acid (Vitamin C derivative)." },
        { title: "Hydration & Skin Barrier Support", body: "Hyaluronic Acid, Polyglutamic Acid, Betaine, Aquaxyl, D-Panthenol, Glycerine and Ceramide Complex." },
        { title: "What Your Skin Can Experience", points: ["Visibly reduced dark spots", "Brighter complexion", "Improved hydration", "Softer, smoother skin", "Natural radiance"] },
      ],
      ingredients: [
        { title: "Botanical Brightening Complex", items: ["Papaya Extract", "Orange Peel Extract", "Grapefruit Extract", "Saffron", "Licorice Root Extract", "Mandarin Oil"] },
        { title: "Brightening Actives", items: ["Niacinamide", "Alpha Arbutin", "Ethyl Ascorbic Acid (Vitamin C derivative)"] },
        { title: "Hydration & Barrier", items: ["Hyaluronic Acid", "Polyglutamic Acid", "Betaine", "Aquaxyl", "D-Panthenol", "Glycerine", "Ceramide Complex"] },
      ],
      howToUse: ["Apply a few drops to clean, dry skin.", "Spread over the face using your fingertips.", "Allow to absorb fully.", "Follow with moisturiser and sunscreen."],
      badges: ["No Paraben", "No Silicone", "Blended with Essential Oils"],
    },
  },
  {
    id: "qorzel-collagen-cream", slug: "qorzel-age-defying-collagen-cream", brand: QORZEL, category: "Skin Care",
    name: `${QORZEL} Age Defying Collagen Cream`, tag: "For Visible Ageing",
    tagline: "Nourish. Hydrate. Restore Your Skin's Youthful-Looking Glow.",
    active: "COLLAGEN + PEPTIDES", pills: ["NATURAL COLLAGEN", "PEPTIDES", "HYALURONIC ACID", "CERAMIDE COMPLEX"],
    ...TBD, ratingText: "", reviews: "", badge: "NEW", img: "/products/qorzel-age-defying-collagen-cream.jpeg", ratingNum: 0,
    details: {
      description: "A luxurious daily skincare formula created to help skin feel deeply hydrated, smooth, supple and nourished. Powered by Natural Collagen and enriched with botanical extracts, nourishing oils, Niacinamide, Ceramide Complex, Hyaluronic Acid and Peptides.",
      benefits: [
        { title: "The Power of Collagen", body: "Natural Collagen and Peptides help condition the skin and improve the appearance of softness, smoothness and suppleness." },
        { title: "Hydration & Skin Barrier Care", body: "Hyaluronic Acid, Glycerine and Ceramide Complex support hydration and the skin's natural moisture barrier." },
        { title: "Botanical Care for Radiant Skin", body: "Licorice Root, Rice Ferment, Jasmine Sambac, Milk Thistle, Bakuchi, Aloe Vera, Sweet Almond Oil and Rosehip Seed Oil." },
        { title: "What Your Skin Can Experience", points: ["Long-lasting moisturisation", "Smoother appearance", "Plumper look", "Improved radiance", "Reduced dullness"] },
      ],
      ingredients: [
        { title: "Collagen & Actives", items: ["Natural Collagen", "Peptides", "Niacinamide", "Ceramide Complex", "Hyaluronic Acid", "Glycerine"] },
        { title: "Botanicals & Oils", items: ["Licorice Root", "Rice Ferment", "Jasmine Sambac", "Milk Thistle", "Bakuchi", "Aloe Vera", "Sweet Almond Oil", "Rosehip Seed Oil"] },
      ],
      howToUse: ["Apply a few drops to clean, dry skin.", "Gently spread over the face using your fingertips.", "Follow with sunscreen for daytime use."],
      badges: ["Blended with Essential Oils", "No Paraben & Sulfate", "No Silicone"],
    },
  },
];

// Real Nutraciti products (images in /public/products).
export const CATALOG: Product[] = [
  { id: "dark-spot-serum", slug: "luxury-ayurvedic-dark-spot-serum", category: "Skin Care", name: "Luxury Ayurvedic Dark Spot Serum", tag: "For Pigmentation", tagline: "Ayurvedic brightening, refined by science.", active: "SAFFRON + LICORICE", pills: ["SAFFRON", "LICORICE", "NIACINAMIDE", "VITAMIN C"], ...TBD, ratingText: "4.8", reviews: "(1,634)", badge: "BESTSELLER", img: "/products/luxury-ayurvedic-dark-spot-serum.jpeg", ratingNum: 4.8 },
  { id: "fluidshield-sunscreen", slug: "luxury-fluidshield-sunscreen", category: "Skin Care", name: "Luxury FluidShield Sunscreen", tag: "For All Skin", tagline: "Weightless SPF 50+ with zero white cast.", active: "SPF 50+ PA++++", pills: ["SPF 50+", "PA++++", "NIACINAMIDE", "CICA"], ...TBD, ratingText: "4.9", reviews: "(2,110)", badge: "BESTSELLER", img: "/products/luxury-fluidshield-sunscreen.png", ratingNum: 4.9 },
  // Old photo showed the Ana sleeping-mask jar; replaced with a placeholder until the client sends the new one.
  { id: "night-cream", slug: "premium-ayurvedic-night-cream", category: "Skin Care", name: "Premium Ayurvedic Night Cream", tag: "For Anti-Ageing", tagline: "Overnight renewal with Kumkumadi and retinol.", active: "RETINOL + KUMKUMADI", pills: ["RETINOL", "KUMKUMADI", "PEPTIDES", "SHEA"], ...TBD, ratingText: "4.8", reviews: "(1,355)", badge: "PREMIUM", img: PLACEHOLDER_IMG, ratingNum: 4.8 },
  { id: "professional-face-serum", slug: "professional-face-serum", category: "Skin Care", name: "Professional Face Serum", tag: "For Dull Skin", tagline: "Stabilised Vitamin C for everyday radiance.", active: "VITAMIN C 15%", pills: ["VITAMIN C 15%", "FERULIC ACID", "HYALURONIC"], ...TBD, ratingText: "4.7", reviews: "(1,489)", badge: "", img: "/products/professional-face-serum.jpeg", ratingNum: 4.7 },
  { id: "hair-growth-serum", slug: "premium-ayurvedic-hair-growth-serum", category: "Hair Care", name: "Premium Ayurvedic Hair Growth Serum", tag: "For Hair Growth", tagline: "Redensyl and rosemary for visibly fuller hair.", active: "REDENSYL + ROSEMARY", pills: ["REDENSYL", "ROSEMARY", "BIOTIN", "BHRINGRAJ"], ...TBD, ratingText: "4.7", reviews: "(1,021)", badge: "NEW", img: "/products/premium-ayurvedic-hair-growth-serum.jpeg", ratingNum: 4.7 },
  { id: "ana-face-mask", slug: "ana-ayurvedic-face-mask", category: "Skin Care", name: "Ana Ayurvedic Face Mask", tag: "For All Skin", tagline: "Detoxifying clay ritual with turmeric.", active: "MULTANI + TURMERIC", pills: ["MULTANI MITTI", "TURMERIC", "SANDALWOOD"], ...TBD, ratingText: "4.7", reviews: "(842)", badge: "", img: "/products/ana-ayurvedic-face-mask.png", ratingNum: 4.7 },
  { id: "collagen-capsules", slug: "collagen-capsules", category: "Wellness", name: "Collagen Capsules", tag: "Skin from Within", tagline: "Marine collagen for skin, hair and nails.", active: "MARINE COLLAGEN", pills: ["MARINE COLLAGEN", "VITAMIN C", "BIOTIN", "ZINC"], ...TBD, ratingText: "4.8", reviews: "(1,210)", badge: "", img: "/products/collagen-capsules.png", ratingNum: 4.8 },
  { id: "sandalwood-body-wash", slug: "lustrous-sandalwood-body-wash", category: "Skin Care", name: "Lustrous Sandalwood Body Wash", tag: "For All Skin", tagline: "Sulphate-free cleanse with sandalwood and vetiver.", active: "SANDALWOOD + VETIVER", pills: ["SANDALWOOD", "VETIVER", "GLYCERIN"], ...TBD, ratingText: "4.5", reviews: "(540)", badge: "NEW", img: "/products/lustrous-sandalwood-body-wash.png", ratingNum: 4.5 },
  { id: "hair-oil", slug: "ayurvedic-hair-oil", category: "Hair Care", name: "Ayurvedic Hair Oil", tag: "For Hair Fall", tagline: "Bhringraj and amla to reduce hair fall.", active: "BHRINGRAJ + AMLA", pills: ["BHRINGRAJ", "AMLA", "BRAHMI", "COCONUT"], ...TBD, ratingText: "4.6", reviews: "(978)", badge: "", img: "/products/hair-oil.jpeg", ratingNum: 4.6 },
  // Appended (not prepended) so existing CATALOG.slice() recommendation rows stay unchanged.
  ...FEATURED_PRODUCTS,
];

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug);
}
