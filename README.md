# Vitashots — Landing Page

> Landing page premium para **Vitashots** (shots cold-pressed, República Dominicana).
> Conversión única: WhatsApp. Sin checkout ni formularios.

---

## Estructura del proyecto

```
vitashots/
├── index.html        # Página principal (todo el HTML)
├── styles.css        # Sistema de diseño + componentes + responsive
├── app.js            # Interacciones, WhatsApp helper, animaciones
├── site.config.js    # Toda la data: productos, combos, tracking IDs
└── README.md         # Este archivo
```

---

## Cómo editar

### Cambiar número de WhatsApp o mensaje
Abre `site.config.js` y actualiza:
```js
export const WHATSAPP_NUMBER = "18498605690";  // solo dígitos, sin +
export const WHATSAPP_MESSAGE = "Tu mensaje aquí...";
```

### Activar tracking (Meta Pixel / GA4)
En `site.config.js`, agrega tus IDs:
```js
export const TRACKING = {
  metaPixelId:      "123456789012345",  // ← tu Pixel ID
  ga4MeasurementId: "G-XXXXXXXXXX",    // ← tu GA4 ID
};
```
El código de tracking en `app.js` se activa automáticamente cuando detecta IDs no vacíos.

### Agregar/editar productos
En `site.config.js`, edita el array `PRODUCTS`.

### Agregar/editar combos y precios
En `site.config.js`, edita el array `COMBOS`.

---

## Deploy en Vercel (recomendado — gratis)

### Opción A: CLI
```bash
npm install -g vercel
vercel        # Sigue el wizard
```

### Opción B: Drag & Drop
1. Ve a [vercel.com/new](https://vercel.com/new)
2. Elige **"Import Third-Party Git Repository"** o sube la carpeta directamente
3. Selecciona el directorio `vitashots/`
4. Vercel detecta que es un sitio estático — clic en **Deploy**
5. ¡Listo! Recibes una URL `*.vercel.app`

### Configurar dominio personalizado
En Vercel → Settings → Domains → Agregar `vitashotsrd.com`
Apunta el DNS con los registros que Vercel te indique.

---

## Deploy alternativo — Netlify

1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta `vitashots/` al área de drop
3. Done. URL instantánea en `*.netlify.app`

---

## Modo local (sin Node.js)

Abre `index.html` directamente en Chrome/Firefox.

> **Nota:** Si usas VS Code, instala la extensión **Live Server** para recarga en tiempo real.

---

## Próximos pasos sugeridos (Nivel 2)

- [ ] Reemplazar mocks de producto con fotos reales (`.webp`, < 200kb)
- [ ] Agregar OG image real (`og-image.jpg`, 1200×630px)
- [ ] Activar Meta Pixel + GA4 IDs
- [ ] Configurar dominio personalizado en Vercel
- [ ] Migrar a Next.js cuando necesites más features (carrito, blog, etc.)

---

## Brand tokens de referencia rápida

| Token       | Color     | Uso |
|-------------|-----------|-----|
| `--bg`      | `#F7F7F5` | Fondo principal |
| `--surface` | `#FFFFFF` | Cards / secciones |
| `--kraft`   | `#B8895B` | Acento empaque, badges |
| `--border`  | `#E9E6E1` | Bordes sutiles |
| `--text`    | `#111111` | Texto principal |
| `--text-sec`| `#4B4B4B` | Texto secundario |
| `--green`   | `#66B030` | CTAs, enlaces clave |
| `--deep`    | `#28441C` | Footer, detalles |

---

*Built with vanilla HTML/CSS/JS — zero dependencies, maximum performance.*
