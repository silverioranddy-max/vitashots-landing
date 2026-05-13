/**
 * site.config.js — Vitashots site configuration
 *
 * Centraliza todos los datos de la marca, contenido y tracking.
 * Edita este archivo para actualizar la información del sitio.
 *
 * NOTA: Este archivo es el equivalente de /src/config/site.ts
 * en un proyecto Next.js. Al migrar, simplemente copia las
 * constantes y ajusta la sintaxis TypeScript.
 */

// ─────────────────────────────────────────────
// WHATSAPP CONFIG
// ─────────────────────────────────────────────
export const WHATSAPP_NUMBER = "18498605699";  // E.164 sin "+" solo dígitos

export const WHATSAPP_MESSAGE =
    "Hola, quiero armar mi pack Vitashots (8 o 12) para entrega del lunes. ¿Me compartes los sabores disponibles?";

/**
 * Convierte número E.164 (con o sin +) al formato wa.me
 * @param {string} number - Número telefónico
 * @param {string} [message] - Mensaje prellenado opcional
 * @returns {string} URL completa de wa.me
 */
export function buildWaUrl(number = WHATSAPP_NUMBER, message = WHATSAPP_MESSAGE) {
    const clean = number.replace(/^\+/, "").replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

// ─────────────────────────────────────────────
// SEO / META
// ─────────────────────────────────────────────
export const META = {
    title: "Vitashots — Salud que se siente, desde el primer shot.",
    description: "Shots cold-pressed de 2oz para tu rutina semanal. Simples, ricos y listos para llevar. Entrega los lunes en República Dominicana.",
    url: "https://vitashotsrd.com",
    ogImage: "https://vitashotsrd.com/og-image.jpg",
    locale: "es_DO",
};

// ─────────────────────────────────────────────
// SOCIAL
// ─────────────────────────────────────────────
export const SOCIAL = {
    instagramHandle: "vitashotsrd",
    instagramUrl: "https://instagram.com/vitashotsrd",
};

// ─────────────────────────────────────────────
// TRACKING IDs (dejar vacíos hasta tenerlos)
// ─────────────────────────────────────────────
export const TRACKING = {
    metaPixelId: "",   // Ejemplo: "123456789012345"
    ga4MeasurementId: "",  // Ejemplo: "G-XXXXXXXXXX"
};

// ─────────────────────────────────────────────
// PRODUCTOS (data-driven)
// ─────────────────────────────────────────────
export const PRODUCTS = [
    {
        id: "vitaboost",
        name: "VitaBoost",
        vibe: "Cítrico y especiado",
        ingredients: ["Mandarina", "Limón", "Jengibre", "Pepino", "Cúrcuma", "Miel", "Pimienta negra"],
        color: { bg: "#FFF4E5", accent: "#B8895B" },
    },
    {
        id: "vitadex",
        name: "VitaDex",
        vibe: "Fresco y herbal",
        ingredients: ["Pepino", "Apio", "Manzana verde", "Limón", "Jengibre", "Perejil", "Clorofila", "Vinagre de manzana"],
        color: { bg: "#E8F5EE", accent: "#3D8A5A" },
    },
    {
        id: "vitapure",
        name: "VitaPure",
        vibe: "Dulce-terroso y tropical",
        ingredients: ["Remolacha", "Zanahoria", "Piña", "Limón", "Menta"],
        color: { bg: "#FDE8EC", accent: "#C0566A" },
    },
    {
        id: "vitaox",
        name: "VitaOx",
        vibe: "Frutal y refrescante",
        ingredients: ["Berries mixtas", "Fresa", "Limón"],
        color: { bg: "#F5E6F7", accent: "#8B3EB3" },
    },
];

// ─────────────────────────────────────────────
// CRYPTO PAYMENTS (Nano & Banano — sin comisiones)
// Actualiza las direcciones en app.js → SITE_CONFIG
// ─────────────────────────────────────────────
export const CRYPTO = {
    nano: {
        address: "",   // Ejemplo: "nano_1abc..."  (65 caracteres, empieza con nano_)
        ticker: "XNO",
        label: "Nano",
        color: "#4A90D9",
        uriScheme: "nano",
    },
    banano: {
        address: "",   // Ejemplo: "ban_1abc..."  (64 caracteres, empieza con ban_)
        ticker: "BAN",
        label: "Banano",
        color: "#FBDD11",
        uriScheme: "banano",
    },
};

// ─────────────────────────────────────────────
// COMBOS Y PRECIOS (data-driven)
// ─────────────────────────────────────────────
export const COMBOS = [ 
    {
        id: "Pack 8 Shots",
        name: "Pack 8 Shots",
        price: "RD$1,400",
        description: "Tú eliges los sabores. Lo armamos contigo por WhatsApp.”",
        featured: false,
    },
    {
        id: "Pack 12 Shots",
        name: "Pack 12 Shots",
        price: "RD$2,200",
        description: "Tú eliges los sabores. Lo armamos contigo por WhatsApp.”",
        featured: false,
    },
];

