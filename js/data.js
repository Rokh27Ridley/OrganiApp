/* Provider seed data — a diverse global network */

function isoAdd(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function datesFrom(start, count) {
  return Array.from({ length: count }, (_, i) => isoAdd(start + i));
}

export const CURRENCY_BY_LANG = { es: "EUR", en: "USD" };

export function formatMoney(n, lang) {
  const code = CURRENCY_BY_LANG[lang] || "EUR";
  try {
    return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", {
      style: "currency", currency: code, maximumFractionDigits: 0
    }).format(n);
  } catch {
    return code + " " + n;
  }
}

export const currencySymbol = (lang) => (lang === "es" ? "€" : "$");

export const Providers = [
  {
    id: "p1", type: "salones",
    name: { es: "Gran Salón Versalles", en: "Versailles Grand Hall" },
    location: "Madrid, España", capacity: 400, price: 2490,
    tags: [{ es: "Elegante", en: "Elegant" }, { es: "Garden", en: "Garden" }],
    availability: datesFrom(12, 18)
  },
  {
    id: "p2", type: "salones",
    name: { es: "Terraza del Lago", en: "Lake Terrace" },
    location: "Quito, Ecuador", capacity: 180, price: 980,
    tags: [{ es: "Vista", en: "View" }, { es: "Moderno", en: "Modern" }],
    availability: datesFrom(6, 22)
  },
  {
    id: "p3", type: "catering",
    name: { es: "Delicias Mundiales", en: "World Flavors Catering" },
    location: "Ciudad de México, México", capacity: 500, price: 1800,
    tags: [{ es: "Gourmet", en: "Gourmet" }, { es: "Internacional", en: "International" }],
    availability: datesFrom(8, 20)
  },
  {
    id: "p4", type: "musica",
    name: { es: "Banda Aurora", en: "Aurora Band" },
    location: "Lima, Perú", capacity: 600, price: 1400,
    tags: [{ es: "En vivo", en: "Live" }, { es: "Versátil", en: "Versatile" }],
    availability: datesFrom(15, 16)
  },
  {
    id: "p5", type: "fotografia",
    name: { es: "Lente & Alma", en: "Lens & Soul" },
    location: "Barcelona, España", capacity: 300, price: 720,
    tags: [{ es: "Documental", en: "Editorial" }, { es: "Premium", en: "Premium" }],
    availability: datesFrom(5, 24)
  },
  {
    id: "p6", type: "salones",
    name: { es: "Pabellón Horizonte", en: "Horizon Pavilion" },
    location: "Dubái, EAU", capacity: 800, price: 3900,
    tags: [{ es: "Lujo", en: "Luxury" }, { es: "Gran capacidad", en: "Large" }],
    availability: datesFrom(20, 12)
  },
  {
    id: "p7", type: "catering",
    name: { es: "Sabores Locales", en: "Local Flavours" },
    location: "Lisboa, Portugal", capacity: 250, price: 1100,
    tags: [{ es: "Tradicional", en: "Traditional" }, { es: "Hogareño", en: "Homemade" }],
    availability: datesFrom(9, 21)
  },
  {
    id: "p8", type: "musica",
    name: { es: "DJ Nebula", en: "DJ Nebula" },
    location: "Tokio, Japón", capacity: 350, price: 1600,
    tags: [{ es: "Electrónica", en: "Electronic" }, { es: "Resident", en: "Resident" }],
    availability: datesFrom(11, 19)
  },
  {
    id: "p9", type: "fotografia",
    name: { es: "Cámara Viva", en: "Vivid Camera" },
    location: "Buenos Aires, Argentina", capacity: 200, price: 650,
    tags: [{ es: "Creativo", en: "Creative" }, { es: "Video", en: "Video" }],
    availability: datesFrom(6, 23)
  },
  {
    id: "p10", type: "salones",
    name: { es: "Patio Central", en: "Central Courtyard" },
    location: "Medellín, Colombia", capacity: 220, price: 1300,
    tags: [{ es: "Rústico", en: "Rustic" }, { es: "Exterior", en: "Outdoor" }],
    availability: datesFrom(14, 17)
  },
  {
    id: "p11", type: "catering",
    name: { es: "Cocina Fusión", en: "Fusion Kitchen" },
    location: "Singapur", capacity: 400, price: 2100,
    tags: [{ es: "Asia", en: "Asian" }, { es: "Fusión", en: "Fusion" }],
    availability: datesFrom(7, 20)
  },
  {
    id: "p12", type: "musica",
    name: { es: "Cuarteto Acento", en: "Acento Quartet" },
    location: "Santiago, Chile", capacity: 120, price: 880,
    tags: [{ es: "Clásico", en: "Classical" }, { es: "Íntimo", en: "Intimate" }],
    availability: datesFrom(4, 26)
  }
];