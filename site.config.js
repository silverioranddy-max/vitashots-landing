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
export const WHATSAPP_NUMBER = "18498605690";  // E.164 sin "+" solo dígitos

export const WHATSAPP_MESSAGE =
    "Hola, quiero ordenar Vitashots para entrega del lunes. ¿Qué combos tienen disponibles esta semana?";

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
        ingredients: ["Mandarina", "Limón", "Jengibre", "Cúrcuma", "Miel", "Pimienta negra"],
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
    {
        id: "vitaglow",
        name: "VitaGlow",
        vibe: "Flor de jamaica con toque cítrico",
        ingredients: ["Flor de jamaica", "Jengibre", "Mandarina", "Limón", "Miel"],
        color: { bg: "#FCEAE8", accent: "#D4557A" },
    },
];

// ─────────────────────────────────────────────
// COMBOS Y PRECIOS (data-driven)
// ─────────────────────────────────────────────
export const COMBOS = [
    {
        id: "despierta",
        name: "Despierta",
        price: "RD$1,400",
        description: "La combinación perfecta para arrancar la semana con energía.",
        featured: false,
    },
    {
        id: "reset",
        name: "Reset",
        price: "RD$1,400",
        description: "Para cuando la semana te pide un reinicio completo.",
        featured: true,
    },
    {
        id: "glow",
        name: "Glow",
        price: "RD$1,400",
        description: "Shots para cuando quieres sentirte y verte en tu mejor momento.",
        featured: false,
    },
    {
        id: "vitastart",
        name: "VitaStart",
        price: "RD$950",
        description: "Tu primera semana con Vitashots. El punto de partida ideal.",
        featured: false,
    },
    {
        id: "a-tu-medida",
        name: "A tu Medida",
        price: "RD$950",
        description: "Tú eliges los shots. Arma tu pack personalizado.",
        featured: false,
    },
];
