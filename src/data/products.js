// Each product: id, brand, category (for filtering), name, blurb, packs (display, no prices),
// coverage: approximate sq ft covered per unit, PER COAT — used by the Paintculator.
// ⚠️ These coverage figures are industry-standard estimates, not Meena Industries' tested figures.
// Replace with real numbers from your technical data sheets when available.
export const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "cement-paint", label: "Cement Paint" },
  { id: "distemper", label: "Distempers" },
  { id: "emulsion", label: "Emulsions" },
  { id: "primer", label: "Primers" },
  { id: "putty", label: "Wall Putty" },
];

const BASE_PRODUCTS = [
  {
    id: "suncem-cement-paint",
    brand: "Suncem",
    category: "cement-paint",
    name: "Super Suncem Waterproof Cement Paint",
    blurb:
      "Our original 1977 launch — a tough, waterproof cement-based paint for exteriors, in standard and special shades (Ivory, Brick Red).",
    packs: ["1 kg pouch", "5 kg", "25 kg"],
    coverage: { rate: 70, unit: "kg" },
  },
  {
    id: "suncoat-distemper",
    brand: "Suncoat",
    category: "distemper",
    name: "Suncoat Synthetic Distemper",
    blurb:
      "An economical, smooth-finish distemper for interior walls, available in regular, dark and special colour ranges.",
    packs: ["1 kg Pouch", "1 kg", "2 kg", "5 kg", "10 kg", "20 kg"],
    coverage: { rate: 120, unit: "kg" },
  },
  {
    id: "suncoat-matt",
    brand: "Suncoat",
    category: "emulsion",
    name: "Suncoat Matt",
    blurb:
      "A sand-textured matt-finish exterior emulsion in dark shades — Teracotta,Dark Blue,Signal Red,Mughal Green suitable for Borders and Exterior Walls.",
    packs: ["0.5 L", "1 L"],
    coverage: { rate: 100, unit: "L" },
  },
  {
    id: "suncoat-exterior-emulsion",
    brand: "Suncoat",
    category: "emulsion",
    name: "Suncoat Exterior Emulsion Paint",
    blurb:
      "Weather-resistant exterior emulsion in Renaissance, Revel, Mehendi, Terracotta and other popular shades.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 110, unit: "L" },
  },
  {
    id: "suncoat-gold-series",
    brand: "Suncoat",
    category: "emulsion",
    name: "Suncoat Exterior Emulsion Gold Series",
    blurb:
      "Our premium exterior emulsion range with vivid shades — Sunrise, Mohul Green, Jolly Holly, Phantom, Sapphire Blue and more.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 120, unit: "L" },
  },
  {
    id: "suncoat-flora",
    brand: "Suncoat",
    category: "emulsion",
    name: "Suncoat Flora Exterior Emulsion",
    blurb:
      "A rich base-white exterior emulsion built for long-lasting exterior colour and finish.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 110, unit: "L" },
  },
  {
    id: "suncoat-wall-primer",
    brand: "Suncoat",
    category: "primer",
    name: "Suncoat Exterior Wall Primer",
    blurb:
      "A water-base primer that preps exterior walls for even topcoat coverage.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 140, unit: "L" },
  },
  {
    id: "suncoat-cement-primer",
    brand: "Suncoat",
    category: "primer",
    name: "Suncoat Cement Primer (Water Base)",
    blurb:
      "A water-base cement primer for interior walls, sealing surfaces before painting.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 140, unit: "L" },
  },
  {
    id: "suncoat-oil-primers",
    brand: "Suncoat",
    category: "primer",
    name: "Suncoat Oil-Base Primers",
    blurb:
      "Red Oxide (I.Q.), Zinc Phosphate Yellow Chrome, Primer Grey, C.P.O.B., S.K.P.S. Grey & White, and Wood Primer in White and Pink.",
    packs: ["1 kg", "2 kg", "4 kg", "20 kg"],
    coverage: { rate: 90, unit: "kg" },
  },
  {
    id: "sudarshan-putty-powder",
    brand: "Sudarshan",
    category: "putty",
    name: "Sudarshan Dry Plaster Cement-Based Wall Putty Powder",
    blurb:
      "A cement-based putty powder that gives walls a smooth, crack-resistant finish before painting.",
    packs: ["1 kg", "5 kg", "40 kg"],
    coverage: { rate: 18, unit: "kg" },
  },
  {
    id: "sudarshan-acrylic-putty",
    brand: "Sudarshan",
    category: "putty",
    name: "Sudarshan Acrylic Wall Putty",
    blurb:
      "A ready-to-use acrylic paste putty for fine wall finishing, indoors and out.",
    packs: ["1 kg", "5 kg", "10 kg", "20 kg"],
    coverage: { rate: 12, unit: "kg" },
  },
  {
    id: "sudarshan-universal-primer",
    brand: "Sudarshan",
    category: "primer",
    name: "Sudarshan Universal Cement Primer",
    blurb:
      "A water-base primer for both interior and exterior use — one primer, every wall.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 140, unit: "L" },
  },
  {
    id: "sudarshan-exterior-primer",
    brand: "Sudarshan",
    category: "primer",
    name: "Sudarshan Exterior Wall Primer",
    blurb:
      "A dedicated exterior-grade primer for lasting adhesion under harsh weather.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 140, unit: "L" },
  },
  {
    id: "sudarshan-ae3",
    brand: "Sudarshan",
    category: "emulsion",
    name: "Sudarshan Super Acrylic Emulsion AE3",
    blurb:
      "A premium acrylic emulsion in base white, built for durability and colour retention.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 110, unit: "L" },
  },
  {
    id: "sudarshan-sc1",
    brand: "Sudarshan",
    category: "emulsion",
    name: "Sudarshan Exterior Emulsion SC-1",
    blurb:
      "A reliable base-white exterior emulsion for everyday exterior painting needs.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 110, unit: "L" },
  },
  {
    id: "sudarshan-flora",
    brand: "Sudarshan",
    category: "emulsion",
    name: "Sudarshan Flora Exterior Emulsion",
    blurb:
      "Our Flora exterior range (FE-10, FE-13, FE-17, FE-20, SFE-2) for rich, weather-ready exterior colour.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 110, unit: "L" },
  },
  {
    id: "sudarshan-exterior-paint",
    brand: "Sudarshan",
    category: "emulsion",
    name: "Sudarshan Exterior Emulsion Paint",
    blurb:
      "Available in Renaissance, Revel, Mehendi, Terracotta, Special Signal Red and other shades.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 110, unit: "L" },
  },
  {
    id: "sudarshan-gold-series",
    brand: "Sudarshan",
    category: "emulsion",
    name: "Sudarshan Exterior Emulsion Gold Series",
    blurb:
      "Our premium exterior emulsion range under the Sudarshan name — same vivid Gold Series shades.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 120, unit: "L" },
  },
  {
    id: "sudarshan-surprise",
    brand: "Sudarshan",
    category: "emulsion",
    name: "Sudarshan Surprise Interior Emulsion",
    blurb:
      "A smooth, vibrant interior emulsion in base white SB-2, for interior walls that need to stand out.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 120, unit: "L" },
  },
  {
    id: "fivestar-exterior-primer",
    brand: "Fivestar",
    category: "primer",
    name: "Fivestar Exterior Wall Primer",
    blurb:
      "A dependable exterior wall primer for dealers who trust the Fivestar name.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 140, unit: "L" },
  },
  {
    id: "bluehill-universal-primer",
    brand: "Bluehill",
    category: "primer",
    name: "Bluehill Universal Cement Primer",
    blurb:
      "A universal primer for interior and exterior use under the Bluehill brand.",
    packs: ["1 L", "4 L", "10 L", "20 L"],
    coverage: { rate: 140, unit: "L" },
  },
];

// ---------------------------------------------------------------------------
// Modal details (description, advantages, finish, surface, coats).
// ⚠️ DRAFT COPY — generic text written from the product type, NOT from
// Meena Industries' technical data sheets. Review/replace before relying on it.
// Each category has defaults; a product can override any field in PRODUCT_DETAILS.
// ---------------------------------------------------------------------------
const CATEGORY_DETAILS = {
  "cement-paint": {
    finish: "Matt",
    surface: "Exterior walls",
    coats: "2",
    advantages: [
      "Cement-based, waterproof formula for exterior walls",
      "Stands up to rain, sun and humidity",
      "Economical for large wall areas",
      "Easy to mix and apply with a brush",
      "Available in standard and special shades",
    ],
  },
  distemper: {
    finish: "Smooth matt",
    surface: "Interior walls & ceilings",
    coats: "2",
    advantages: [
      "Economical way to colour interior walls",
      "Smooth, uniform finish",
      "Easy to apply and quick to dry",
      "Wide choice of regular, dark and special shades",
      "Good coverage per kilo",
    ],
  },
  emulsion: {
    finish: "Smooth",
    surface: "Interior & exterior walls",
    coats: "2",
    advantages: [
      "Water-base formula with low odour",
      "Smooth, even finish with rich colour",
      "Good colour retention over time",
      "Easy to apply and clean up with water",
      "Washable surface for easy upkeep",
    ],
  },
  primer: {
    finish: "Flat base coat",
    surface: "Interior & exterior walls",
    coats: "1–2",
    advantages: [
      "Seals the surface so topcoat colour goes on evenly",
      "Improves adhesion of the paint that follows",
      "Helps reduce paint consumption",
      "Dries quickly so you can topcoat sooner",
      "Gives a smoother, longer-lasting final finish",
    ],
  },
  putty: {
    finish: "Smooth base",
    surface: "Interior & exterior walls",
    coats: "2",
    advantages: [
      "Fills hairline cracks and surface pits",
      "Creates a smooth, level base for paint",
      "Good adhesion to plastered walls",
      "Easy to spread and sand",
      "Helps topcoats look sharper and last longer",
    ],
  },
};

const PRODUCT_DETAILS = {
  "suncem-cement-paint": {
    description:
      "Super Suncem is the cement paint that started Meena Industries in 1977. It is a waterproof, cement-based exterior paint that protects walls against weather while adding colour, in standard shades plus special shades such as Ivory and Brick Red.",
  },
  "suncoat-distemper": {
    description:
      "Suncoat Synthetic Distemper is an economical interior wall paint with a smooth finish. It is available in regular, dark and special colour ranges, a practical choice for homes, rentals and large interior jobs.",
  },
  "suncoat-matt": {
    description:
      "Suncoat Matt is a smooth matt-finish interior emulsion in soft light and dark shades: offwhite, ivory, wedgewood, marble grey, bone white, peach and light biscuit.",
    surface: "Interior walls & ceilings",
    finish: "Matt",
  },
  "suncoat-exterior-emulsion": {
    description:
      "Suncoat Exterior Emulsion is a weather-resistant exterior paint in popular shades such as Renaissance, Revel, Mehendi and Terracotta. It gives exterior walls a clean, colourful finish that handles sun and rain.",
    surface: "Exterior walls",
  },
  "suncoat-gold-series": {
    description:
      "The Gold Series is our premium exterior emulsion range, with vivid shades such as Sunrise, Mohul Green, Jolly Holly, Phantom and Sapphire Blue for buildings that need to stand out.",
    surface: "Exterior walls",
    finish: "Smooth premium",
  },
  "suncoat-flora": {
    description:
      "Suncoat Flora is a base-white exterior emulsion built for long-lasting colour and finish on exterior walls that face strong sun and heavy rain.",
    surface: "Exterior walls",
  },
  "suncoat-wall-primer": {
    description:
      "Suncoat Exterior Wall Primer is a water-base primer that prepares exterior walls for topcoat. It evens out surface absorption so the finish coat looks uniform.",
    surface: "Exterior walls",
  },
  "suncoat-cement-primer": {
    description:
      "Suncoat Cement Primer is a water-base primer for interior walls. It seals fresh plaster and cement surfaces before distemper or emulsion goes on.",
    surface: "Interior walls",
  },
  "suncoat-oil-primers": {
    description:
      "A range of oil-base primers for metal and wood: Red Oxide (I.Q.), Zinc Phosphate Yellow Chrome, Primer Grey, C.P.O.B., S.K.P.S. Grey & White, and Wood Primer in White and Pink.",
    surface: "Metal & wood",
    advantages: [
      "Oil-base formula designed for metal and wood surfaces",
      "Red Oxide and Zinc Phosphate options for metal",
      "Wood Primer in White and Pink for timber",
      "Gives enamel and synthetic topcoats a firm base",
      "Wide range to suit industrial and domestic jobs",
    ],
  },
  "sudarshan-putty-powder": {
    description:
      "Sudarshan Dry Plaster is a cement-based wall putty powder. Mixed with water, it fills surface imperfections and gives walls a smooth, crack-resistant base before painting.",
    finish: "Smooth base (powder)",
    advantages: [
      "Cement-based powder, mixed with water on site",
      "Fills pits and hairline cracks for a smooth wall",
      "Strong bond with plastered surfaces",
      "Suitable for interior and exterior walls",
      "Economical in 1 kg, 5 kg and 40 kg packs",
    ],
  },
  "sudarshan-acrylic-putty": {
    description:
      "Sudarshan Acrylic Wall Putty is a ready-to-use paste, so no mixing is needed. It gives walls a fine, even finish indoors and out.",
    finish: "Fine smooth base (paste)",
    advantages: [
      "Ready to use straight from the pack, no mixing",
      "Fine, smooth finish for walls",
      "Good flexibility on surfaces with small cracks",
      "Easy to spread and sand",
      "Suitable for interior and exterior walls",
    ],
  },
  "sudarshan-universal-primer": {
    description:
      "Sudarshan Universal Cement Primer is a water-base primer for both interior and exterior walls, so one primer covers every wall on the job.",
  },
  "sudarshan-exterior-primer": {
    description:
      "Sudarshan Exterior Wall Primer is made for exterior surfaces. It improves adhesion under harsh weather and prepares the wall for exterior paint.",
    surface: "Exterior walls",
  },
  "sudarshan-ae3": {
    description:
      "Sudarshan Super Acrylic Emulsion AE3 is a premium acrylic emulsion in base white, built for durability and colour retention.",
    finish: "Smooth acrylic",
  },
  "sudarshan-sc1": {
    description:
      "Sudarshan SC-1 is a reliable base-white exterior emulsion for everyday exterior painting needs.",
    surface: "Exterior walls",
  },
  "sudarshan-flora": {
    description:
      "Sudarshan Flora is an exterior emulsion range (FE-10, FE-13, FE-17, FE-20 and SFE-2) for rich, weather-ready colour on exterior walls.",
    surface: "Exterior walls",
  },
  "sudarshan-exterior-paint": {
    description:
      "Sudarshan Exterior Emulsion Paint comes in Renaissance, Revel, Mehendi, Terracotta, Special Signal Red and other shades for exterior walls.",
    surface: "Exterior walls",
  },
  "sudarshan-gold-series": {
    description:
      "The Gold Series under the Sudarshan name is our premium exterior emulsion range, with the same vivid shades as Suncoat Gold.",
    surface: "Exterior walls",
    finish: "Smooth premium",
  },
  "sudarshan-surprise": {
    description:
      "Sudarshan Surprise is a smooth, vibrant interior emulsion in base white SB-2, for interior walls that need to stand out.",
    surface: "Interior walls & ceilings",
  },
  "fivestar-exterior-primer": {
    description:
      "Fivestar Exterior Wall Primer is a dependable exterior primer that prepares exterior walls for topcoat.",
    surface: "Exterior walls",
  },
  "bluehill-universal-primer": {
    description:
      "Bluehill Universal Cement Primer is a water-base primer for interior and exterior walls under the Bluehill brand.",
  },
};

// Product images: drop `<product-id>.webp` (or .avif/.jpg/.png) into
// src/assets/products/ and it is picked up automatically, with no code change.
// Until then the shared placeholder.svg is used.
import placeholderImage from "../assets/products/placeholder.svg";

const IMAGE_FILES = import.meta.glob(
  "../assets/products/*.{webp,avif,jpg,jpeg,png}",
  { eager: true, query: "?url", import: "default" },
);

function imageFor(id) {
  const match = Object.entries(IMAGE_FILES).find(
    ([path]) =>
      path
        .split("/")
        .pop()
        .replace(/\.[^.]+$/, "") === id,
  );
  return match ? match[1] : null;
}

export const PRODUCTS = BASE_PRODUCTS.map((product) => {
  const photo = imageFor(product.id);
  return {
    ...CATEGORY_DETAILS[product.category],
    ...PRODUCT_DETAILS[product.id],
    ...product,
    image: photo ?? placeholderImage,
    hasPhoto: Boolean(photo),
  };
});

export const BRAND_COLOUR = {
  Suncem: "terracotta",
  Suncoat: "saffron",
  Sudarshan: "teal",
  Fivestar: "accent",
  Bluehill: "accent-2",
};
