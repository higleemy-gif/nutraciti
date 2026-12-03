import { type Product } from "@/components/shop/ProductCard";
import { PLACEHOLDER_IMG } from "@/lib/badges";

export const QORZEL = "QORZÉL™";
export const ZEHERA = "ZÉHÉRA™";

// Prices are 0 until the client sends final pricing; the UI shows "Price TBD" for 0.
const TBD = { priceText: "0", mrpText: "0", off: "", priceNum: 0 };

// Featured on the homepage and the /products page. Photos are placeholders until the client shares them.
export const FEATURED_PRODUCTS: Product[] = [
  { id: "zehera-hair-fall-control-serum", slug: "zehera-hair-fall-control-serum", brand: ZEHERA, name: `${ZEHERA} Hair Fall Control Serum`, tag: "For Hair Fall", tagline: "Supports scalp nourishment, root strengthening and healthier-looking hair.", active: "BHRINGRAJ + ANAGAIN", pills: ["BHRINGRAJ", "AMLA", "NEELI", "ASHWAGANDHA", "ROSEMARY", "ANAGAIN", "CAFFEINE", "NIACINAMIDE", "ZINC PCA"], ...TBD, ratingText: "", reviews: "", badge: "NEW", img: PLACEHOLDER_IMG, ratingNum: 0 },
  { id: "qorzel-ana-sleeping-mask", slug: "qorzel-ana-bouncy-firm-sleeping-mask", brand: QORZEL, name: `${QORZEL} Ana Bouncy & Firm Sleeping Mask`, tag: "For Hydration", tagline: "Overnight hydration and skin barrier support.", active: "", pills: [], ...TBD, ratingText: "", reviews: "", badge: "NEW", img: PLACEHOLDER_IMG, ratingNum: 0 },
  { id: "qorzel-dark-spot-serum", slug: "qorzel-brightening-dark-spot-corrector-face-serum", brand: QORZEL, name: `${QORZEL} Brightening & Dark Spot Corrector Face Serum`, tag: "For Dark Spots", tagline: "Targets dullness, uneven skin tone and dark spots.", active: "", pills: [], ...TBD, ratingText: "", reviews: "", badge: "NEW", img: PLACEHOLDER_IMG, ratingNum: 0 },
  { id: "qorzel-collagen-cream", slug: "qorzel-age-defying-collagen-cream", brand: QORZEL, name: `${QORZEL} Age Defying Collagen Cream`, tag: "For Visible Ageing", tagline: "Care for visible signs of ageing.", active: "", pills: [], ...TBD, ratingText: "", reviews: "", badge: "NEW", img: PLACEHOLDER_IMG, ratingNum: 0 },
];

// Real Nutraciti products (images in /public/products).
export const CATALOG: Product[] = [
  { id: "dark-spot-serum", slug: "luxury-ayurvedic-dark-spot-serum", name: "Luxury Ayurvedic Dark Spot Serum", tag: "For Pigmentation", tagline: "Ayurvedic brightening, refined by science.", active: "SAFFRON + LICORICE", pills: ["SAFFRON", "LICORICE", "NIACINAMIDE", "VITAMIN C"], ...TBD, ratingText: "4.8", reviews: "(1,634)", badge: "BESTSELLER", img: "/products/luxury-ayurvedic-dark-spot-serum.jpeg", ratingNum: 4.8 },
  { id: "fluidshield-sunscreen", slug: "luxury-fluidshield-sunscreen", name: "Luxury FluidShield Sunscreen", tag: "For All Skin", tagline: "Weightless SPF 50+ with zero white cast.", active: "SPF 50+ PA++++", pills: ["SPF 50+", "PA++++", "NIACINAMIDE", "CICA"], ...TBD, ratingText: "4.9", reviews: "(2,110)", badge: "BESTSELLER", img: "/products/luxury-fluidshield-sunscreen.png", ratingNum: 4.9 },
  // Old photo showed the Ana sleeping-mask jar; replaced with a placeholder until the client sends the new one.
  { id: "night-cream", slug: "premium-ayurvedic-night-cream", name: "Premium Ayurvedic Night Cream", tag: "For Anti-Ageing", tagline: "Overnight renewal with Kumkumadi and retinol.", active: "RETINOL + KUMKUMADI", pills: ["RETINOL", "KUMKUMADI", "PEPTIDES", "SHEA"], ...TBD, ratingText: "4.8", reviews: "(1,355)", badge: "PREMIUM", img: PLACEHOLDER_IMG, ratingNum: 4.8 },
  { id: "professional-face-serum", slug: "professional-face-serum", name: "Professional Face Serum", tag: "For Dull Skin", tagline: "Stabilised Vitamin C for everyday radiance.", active: "VITAMIN C 15%", pills: ["VITAMIN C 15%", "FERULIC ACID", "HYALURONIC"], ...TBD, ratingText: "4.7", reviews: "(1,489)", badge: "", img: "/products/professional-face-serum.jpeg", ratingNum: 4.7 },
  { id: "hair-growth-serum", slug: "premium-ayurvedic-hair-growth-serum", name: "Premium Ayurvedic Hair Growth Serum", tag: "For Hair Growth", tagline: "Redensyl and rosemary for visibly fuller hair.", active: "REDENSYL + ROSEMARY", pills: ["REDENSYL", "ROSEMARY", "BIOTIN", "BHRINGRAJ"], ...TBD, ratingText: "4.7", reviews: "(1,021)", badge: "NEW", img: "/products/premium-ayurvedic-hair-growth-serum.jpeg", ratingNum: 4.7 },
  { id: "ana-face-mask", slug: "ana-ayurvedic-face-mask", name: "Ana Ayurvedic Face Mask", tag: "For All Skin", tagline: "Detoxifying clay ritual with turmeric.", active: "MULTANI + TURMERIC", pills: ["MULTANI MITTI", "TURMERIC", "SANDALWOOD"], ...TBD, ratingText: "4.7", reviews: "(842)", badge: "", img: "/products/ana-ayurvedic-face-mask.png", ratingNum: 4.7 },
  { id: "collagen-capsules", slug: "collagen-capsules", name: "Collagen Capsules", tag: "Skin from Within", tagline: "Marine collagen for skin, hair and nails.", active: "MARINE COLLAGEN", pills: ["MARINE COLLAGEN", "VITAMIN C", "BIOTIN", "ZINC"], ...TBD, ratingText: "4.8", reviews: "(1,210)", badge: "", img: "/products/collagen-capsules.png", ratingNum: 4.8 },
  { id: "sandalwood-body-wash", slug: "lustrous-sandalwood-body-wash", name: "Lustrous Sandalwood Body Wash", tag: "For All Skin", tagline: "Sulphate-free cleanse with sandalwood and vetiver.", active: "SANDALWOOD + VETIVER", pills: ["SANDALWOOD", "VETIVER", "GLYCERIN"], ...TBD, ratingText: "4.5", reviews: "(540)", badge: "NEW", img: "/products/lustrous-sandalwood-body-wash.png", ratingNum: 4.5 },
  { id: "hair-oil", slug: "ayurvedic-hair-oil", name: "Ayurvedic Hair Oil", tag: "For Hair Fall", tagline: "Bhringraj and amla to reduce hair fall.", active: "BHRINGRAJ + AMLA", pills: ["BHRINGRAJ", "AMLA", "BRAHMI", "COCONUT"], ...TBD, ratingText: "4.6", reviews: "(978)", badge: "", img: "/products/hair-oil.jpeg", ratingNum: 4.6 },
  // Appended (not prepended) so existing CATALOG.slice() recommendation rows stay unchanged.
  ...FEATURED_PRODUCTS,
];

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug);
}
