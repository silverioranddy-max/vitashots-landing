/**
 * Vitashots — app.js
 * Lightweight vanilla JS for interactions
 */

// ─── CONFIG (imported from site config concept) ───────────────────────────
const SITE_CONFIG = {
  whatsappNumber: "18498605690",   // E.164 without the +
  whatsappMessage: "Hola, quiero ordenar Vitashots para entrega del lunes. ¿Qué combos tienen disponibles esta semana?",
  instagramHandle: "vitashotsrd",
  instagramUrl: "https://instagram.com/vitashotsrd",

  // Tracking IDs — leave empty until ready
  metaPixelId: "",   // e.g. "123456789012345"
  ga4Id: "",         // e.g. "G-XXXXXXXXXX"

  // Crypto addresses — leave empty to hide section, fill to activate
  nanoAddress:   "",  // e.g. "nano_1abc..." (65 chars, starts with nano_)
  bananoAddress: "",  // e.g. "ban_1abc..."  (64 chars, starts with ban_)
};

// ─── HELPER: Build wa.me URL ──────────────────────────────────────────────
function buildWaUrl(comboName) {
  const base = "https://wa.me/" + SITE_CONFIG.whatsappNumber;
  let msg = SITE_CONFIG.whatsappMessage;
  if (comboName) {
    msg = "Hola, quiero ordenar el combo " + comboName + " de Vitashots para entrega del lunes. ¿Está disponible esta semana?";
  }
  return base + "?text=" + encodeURIComponent(msg);
}

// ─── COMBO BUTTONS: dynamic WhatsApp links ────────────────────────────────
document.querySelectorAll(".combo-btn").forEach(function (btn) {
  const combo = btn.dataset.combo || "";
  btn.href = buildWaUrl(combo);
  btn.setAttribute("target", "_blank");
  btn.setAttribute("rel", "noopener noreferrer");
});

// ─── HERO + HEADER CTA buttons ────────────────────────────────────────────
["hero-cta-primary", "header-cta", "main-whatsapp-btn", "sticky-whatsapp"].forEach(function (id) {
  const el = document.getElementById(id);
  if (el && (el.classList.contains("btn-primary") || el.id === "main-whatsapp-btn" || el.id === "sticky-whatsapp")) {
    if (!el.href || el.href.endsWith("#whatsapp-cta") || el.href === window.location.href) {
      el.href = buildWaUrl("");
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  }
});

// ─── SMOOTH SCROLL for anchor links (backup for older browsers) ───────────
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ─── CRYPTO: build QR + address display ──────────────────────────────────
(function () {
  var section = document.getElementById("crypto");
  if (!section) return;

  var nano  = SITE_CONFIG.nanoAddress.trim();
  var ban   = SITE_CONFIG.bananoAddress.trim();

  // Hide entire section when neither address is configured
  if (!nano && !ban) {
    section.style.display = "none";
    return;
  }

  function activateCard(cardId, address, uriScheme) {
    var card = document.getElementById(cardId);
    if (!card) return;

    if (!address) {
      card.style.display = "none";
      return;
    }

    var qrData = encodeURIComponent(uriScheme + ":" + address);
    var qrUrl  = "https://api.qrserver.com/v1/create-qr-code/?size=160x160&format=png&qzone=1&data=" + qrData;

    var img = card.querySelector(".crypto-qr-img");
    if (img) img.src = qrUrl;

    var addrEl = card.querySelector(".crypto-address");
    if (addrEl) addrEl.textContent = address;
  }

  activateCard("crypto-nano",   nano, "nano");
  activateCard("crypto-banano", ban,  "banano");
})();

// ─── CRYPTO: copy-to-clipboard ────────────────────────────────────────────
(function () {
  function showCopied(btn, origHTML) {
    btn.textContent = "Copiado!";
    btn.classList.add("copied");
    setTimeout(function () {
      btn.innerHTML = origHTML;
      btn.classList.remove("copied");
    }, 2000);
  }

  function fallbackCopy(text, btn, origHTML) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showCopied(btn, origHTML); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.querySelectorAll(".btn-copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var addrEl = btn.closest(".crypto-address-block").querySelector(".crypto-address");
      if (!addrEl) return;
      var text = addrEl.textContent.trim();
      var origHTML = btn.innerHTML;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          showCopied(btn, origHTML);
        }).catch(function () {
          fallbackCopy(text, btn, origHTML);
        });
      } else {
        fallbackCopy(text, btn, origHTML);
      }
    });
  });
})();

// ─── SCROLL-TRIGGERED FADE-UP ANIMATIONS ─────────────────────────────────
(function () {
  const targets = document.querySelectorAll(
    ".step-card, .shot-card, .combo-card, .crypto-card, .faq-item, .hero-content, .hero-visual, .cta-band-text, .section-header"
  );

  // Mark all as fade-up
  targets.forEach(function (el) {
    el.classList.add("fade-up");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el) { io.observe(el); });
  } else {
    // Fallback: show everything
    targets.forEach(function (el) { el.classList.add("in-view"); });
  }
})();

// ─── STICKY HEADER: add shadow on scroll ─────────────────────────────────
(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;
  window.addEventListener("scroll", function () {
    if (window.scrollY > 20) {
      header.style.boxShadow = "0 2px 16px rgba(0,0,0,.08)";
    } else {
      header.style.boxShadow = "none";
    }
  }, { passive: true });
})();

// ─── TRACKING INIT (only fires when IDs are set) ─────────────────────────
(function () {
  // Meta Pixel
  if (SITE_CONFIG.metaPixelId) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', SITE_CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
    /* eslint-enable */
  }

  // GA4
  if (SITE_CONFIG.ga4Id) {
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + SITE_CONFIG.ga4Id;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", SITE_CONFIG.ga4Id);
  }
})();
