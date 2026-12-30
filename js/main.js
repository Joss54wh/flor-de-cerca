/* =====================================================================
   FLOR DE CERCA · INTERACCIÓN
   No necesitas editar este archivo para cambiar datos o textos:
   usa js/config.js y js/catalog.js.
   ===================================================================== */

(function () {
  "use strict";

  const cfg = window.FLOR_DE_CERCA || {};
  const catalog = window.FLOR_DE_CERCA_CATALOG || { categories: [], products: [] };
  const contact = cfg.contact || {};
  const messages = cfg.messages || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (str = "") =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fill = (tpl = "", data = {}) => tpl.replace(/\{(\w+)\}/g, (_, k) => data[k] ?? "");

  /* ------------------------------------------------------------------
     WHATSAPP
     ------------------------------------------------------------------ */
  const waNumber = String(contact.whatsapp || "").replace(/\D/g, "");
  const hasWhatsApp = waNumber.length >= 8;
  const waUrl = (text) => (hasWhatsApp ? `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}` : null);

  const dialog = $("[data-wa-dialog]");
  const dialogPreview = $("[data-wa-preview]");

  function openWhatsApp(text) {
    const url = waUrl(text);
    if (url) {
      window.open(url, "_blank", "noopener");
      return;
    }
    // Número aún no configurado: mostramos el mensaje para que no se pierda.
    if (dialog && typeof dialog.showModal === "function") {
      dialogPreview.textContent = text;
      dialog.showModal();
    } else {
      window.alert(`Muy pronto podrás escribirnos por WhatsApp.\n\n${text}`);
    }
  }

  function messageFor(el) {
    const kind = el.dataset.wa;
    if (kind === "category") return fill(messages.category, { categoria: el.dataset.name });
    if (kind === "product") return fill(messages.product, { producto: el.dataset.name });
    return messages.general || "¡Hola, Flor de Cerca!";
  }

  function bindWhatsAppLinks(root = document) {
    $$("[data-wa]", root).forEach((el) => {
      if (el.dataset.waBound) return;
      el.dataset.waBound = "1";
      const text = messageFor(el);
      if (hasWhatsApp && el.tagName === "A") {
        // Enlace directo: el navegador lo abre sin depender de scripts ni ventanas emergentes.
        el.href = waUrl(text);
        el.target = "_blank";
        el.rel = "noopener";
        return;
      }
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openWhatsApp(text);
      });
    });
  }

  // Copiar mensaje desde el diálogo
  const copyBtn = $("[data-copy]");
  copyBtn?.addEventListener("click", async () => {
    const text = dialogPreview.textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(dialogPreview);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
    }
    const original = copyBtn.textContent;
    copyBtn.textContent = "¡Copiado!";
    setTimeout(() => (copyBtn.textContent = original), 1800);
  });
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  /* ------------------------------------------------------------------
     INSTAGRAM Y DATOS DE CONTACTO
     ------------------------------------------------------------------ */
  const igUser = String(contact.instagram || "").replace(/^@/, "").trim();
  if (igUser) {
    $$("[data-instagram]").forEach((a) => {
      a.href = `https://www.instagram.com/${encodeURIComponent(igUser)}/`;
      a.hidden = false;
    });
    $$("[data-instagram-label]").forEach((s) => (s.textContent = `@${igUser}`));
  }

  const info = $("[data-contact-info]");
  let anyInfo = false;
  ["hours", "area", "note", "email"].forEach((key) => {
    const value = String(contact[key] || "").trim();
    const row = $(`[data-info="${key}"]`);
    if (!row || !value) return;
    anyInfo = true;
    row.hidden = false;
    if (key === "email") {
      const a = $("a", row);
      a.href = `mailto:${value}`;
      a.textContent = value;
    } else {
      $("dd", row).textContent = value;
    }
  });
  if (info) info.hidden = !anyInfo;

  /* ------------------------------------------------------------------
     FOTOGRAFÍAS AMBIENTALES OPCIONALES
     ------------------------------------------------------------------ */
  const images = cfg.images || {};
  $$("[data-photo]").forEach((fig) => {
    const key = fig.dataset.photo;
    const src = images[key];
    if (!src) return;
    const img = new Image();
    img.className = "photo";
    img.alt = images[`${key}Alt`] || "";
    img.decoding = "async";
    if (key !== "hero") img.loading = "lazy";
    img.onload = () => fig.classList.add("has-photo");
    img.src = src;
    fig.prepend(img);
  });

  /* ------------------------------------------------------------------
     CATÁLOGO
     ------------------------------------------------------------------ */
  const categories = catalog.categories || [];
  const products = (catalog.products || []).filter((p) => p && p.name);
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));

  // Mientras no haya fotografía se muestra la ilustración botánica de la
  // categoría (o la flor del logotipo) sobre un panel en tonos de la marca.
  const placeholder = (label, tone, illustration) => `
    <div class="ph ph-${tone}" aria-hidden="true">
      <span class="ph-frame"></span>
      <img class="${illustration ? "ph-ill" : "ph-mark"}" src="${esc(illustration || "assets/brand/logo-mark.svg")}" alt="" loading="lazy" decoding="async">
    </div>`;
  const media = (image, alt, label, tone, illustration) =>
    image
      ? `<img src="${esc(image)}" alt="${esc(alt || "")}" loading="lazy" decoding="async">`
      : placeholder(label, tone, illustration);

  const catGrid = $("[data-categories]");
  if (catGrid) {
    catGrid.innerHTML = categories
      .map((c, i) => {
        const count = products.filter((p) => p.category === c.id).length;
        const tag = count ? `${count} ${count === 1 ? "diseño" : "diseños"}` : "Próximamente";
        return `
        <article class="cat-card reveal" style="--i:${i}">
          <div class="cat-media${c.image ? " has-photo" : ""}">
            ${media(c.image, c.imageAlt || c.name, String(i + 1).padStart(2, "0"), (i % 4) + 1, c.illustration)}
          </div>
          <div class="cat-body">
            <p class="cat-meta"><span>Nº ${String(i + 1).padStart(2, "0")}</span>${tag}</p>
                        <h3>${esc(c.name)}</h3>
            <p>${esc(c.description)}</p>
            <div class="cat-actions">
              <a class="btn btn-small" href="#" data-wa="category" data-name="${esc(c.name)}">Preguntar precio</a>
              <a class="link-arrow link-small" href="#disena" data-preset="${esc(c.occasion || "")}" data-preset-cat="${esc(c.name)}">Personalizar <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  const productsWrap = $("[data-products-wrap]");
  const productGrid = $("[data-products]");
  const filters = $("[data-filters]");
  const catalogNote = $("[data-catalog-note]");

  function renderProducts(filter = "all") {
    const list = filter === "all" ? products : products.filter((p) => p.category === filter);
    productGrid.innerHTML = list
      .map((p) => {
        const cat = catById[p.category];
        return `
        <article class="product-card">
          <div class="product-media">
            ${media(p.image, p.imageAlt || p.name, String(products.indexOf(p) + 1).padStart(2, "0"), (Math.max(0, categories.indexOf(cat)) % 4) + 1, cat?.illustration)}
            ${p.featured ? '<span class="cat-tag">Favorito</span>' : ""}
          </div>
          <div class="product-body">
            ${cat ? `<p class="product-cat">${esc(cat.name)}</p>` : ""}
            <h3>${esc(p.name)}</h3>
            ${p.description ? `<p>${esc(p.description)}</p>` : ""}
            <div class="product-foot">
              <span class="product-price">${esc(p.price || "Cotizar")}</span>
              <a class="btn btn-small" href="#" data-wa="product" data-name="${esc(p.name)}">Pedir este diseño</a>
            </div>
          </div>
        </article>`;
      })
      .join("");
    bindWhatsAppLinks(productGrid);
  }

  if (products.length && productsWrap) {
    productsWrap.hidden = false;
    catalogNote?.remove();
    const used = categories.filter((c) => products.some((p) => p.category === c.id));
    filters.innerHTML =
      `<button type="button" class="filter is-active" data-filter="all" aria-pressed="true">Todos</button>` +
      used.map((c) => `<button type="button" class="filter" data-filter="${esc(c.id)}" aria-pressed="false">${esc(c.name)}</button>`).join("");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$(".filter", filters).forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      renderProducts(btn.dataset.filter);
    });
    renderProducts();
  }

  /* ------------------------------------------------------------------
     DISEÑA TU DETALLE
     ------------------------------------------------------------------ */
  const form = $("[data-builder]");
  const opts = cfg.builder || {};

  function renderOptions() {
    const groups = {
      occasions: (opts.occasions || []).map(
        (o) => `<label class="chip"><input type="radio" name="occasion" value="${esc(o)}"><span>${esc(o)}</span></label>`
      ),
      deliveryTypes: (opts.deliveryTypes || []).map(
        (t) =>
          `<label class="type"><input type="radio" name="delivery" value="${esc(t.label)}"><span><strong>${esc(t.label)}</strong><small>${esc(t.hint)}</small></span></label>`
      ),
      arrangementTypes: (opts.arrangementTypes || []).map((t) => {
        const label = typeof t === "string" ? t : t.label;
        const hint = typeof t === "string" ? "" : t.hint;
        return `<label class="type"><input type="radio" name="type" value="${esc(label)}"><span><strong>${esc(label)}</strong>${hint ? `<small>${esc(hint)}</small>` : ""}</span></label>`;
      }),
      colors: (opts.colors || []).map((c) => {
        const label = typeof c === "string" ? c : c.label;
        const sw = typeof c === "string" ? "" : c.swatch;
        return `<label class="swatch"><input type="checkbox" name="colors" value="${esc(label)}"><span><i style="--sw:${esc(sw || "#e8d5cc")}"></i>${esc(label)}</span></label>`;
      }),
      budgetRanges: (opts.budgetRanges || []).map(
        (b) => `<label class="chip"><input type="radio" name="budgetRange" value="${esc(b)}"><span>${esc(b)}</span></label>`
      ),
    };
    $$("[data-options]", form).forEach((box) => {
      const items = groups[box.dataset.options] || [];
      box.innerHTML = items.join("");
      if (!items.length) box.hidden = true;
    });
    // Siempre ofrecemos la opción «A su criterio» en colores.
    const colorsBox = $('[data-options="colors"]', form);
    colorsBox?.insertAdjacentHTML(
      "beforeend",
      `<label class="swatch"><input type="checkbox" name="colors" value="A su criterio" data-any><span><i class="sw-any"></i>A su criterio</span></label>`
    );
  }

  const fmtDate = (v) => {
    if (!v) return "";
    const d = new Date(`${v}T12:00:00`);
    if (isNaN(d)) return v;
    return d.toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" });
  };

  function readState() {
    const fd = new FormData(form);
    const other = (fd.get("occasionOther") || "").trim();
    const colors = fd.getAll("colors");
    const budgetText = (fd.get("budget") || "").trim();
    const budgetRange = fd.get("budgetRange") || "";
    const help = fd.get("budgetHelp") === "on";
    let budget = budgetRange || budgetText;
    if (help) budget = budget ? `${budget} (me gustaría que me orienten)` : "Me gustaría que me orienten";
    return {
      occasion: other || fd.get("occasion") || "",
      type: fd.get("type") || "",
      colors,
      budget,
      recipient: (fd.get("recipient") || "").trim(),
      date: fd.get("date") || "",
      delivery: [fd.get("delivery"), (fd.get("place") || "").trim()].filter(Boolean).join(" · "),
      message: (fd.get("message") || "").trim(),
    };
  }

  function updateSummary() {
    const s = readState();
    const set = (k, v, empty) => {
      const el = $(`[data-sum="${k}"]`);
      if (!el) return;
      el.textContent = v || empty;
      el.classList.toggle("is-empty", !v);
    };
    set("recipient", s.recipient, "alguien especial");
    set("occasion", s.occasion, "Por elegir");
    set("type", s.type, "Por elegir");
    set("colors", s.colors.join(", "), "Por elegir");
    set("budget", s.budget, "Por definir");
    set("date", fmtDate(s.date), "Por definir");
    set("delivery", s.delivery, "Por elegir");
    const msg = $('[data-sum="message"]');
    msg.hidden = !s.message;
    msg.textContent = s.message ? `“${s.message}”` : "";
    const counter = $("[data-counter]");
    if (counter) counter.textContent = `${s.message.length} / 280`;
    // El botón de envío es un enlace real que siempre lleva el pedido actualizado.
    const send = $("[data-wa-builder]");
    if (send && hasWhatsApp) {
      send.href = waUrl(composeMessage());
      send.target = "_blank";
      send.rel = "noopener";
    }
  }

  function composeMessage() {
    const s = readState();
    const lines = [messages.builderIntro || "¡Hola, Flor de Cerca! Quiero crear un detalle personalizado:", ""];
    const add = (label, v) => v && lines.push(`• ${label}: ${v}`);
    add("Ocasión", s.occasion);
    add("Tipo de detalle", s.type);
    add("Colores", s.colors.join(", "));
    add("Presupuesto aproximado", s.budget);
    add("Para", s.recipient);
    add("Fecha deseada", fmtDate(s.date));
    add("Entrega", s.delivery);
    if (s.message) lines.push(`• Mensaje para la tarjeta: “${s.message}”`);
    if (lines.length === 2) lines.push("Aún no tengo todo definido y me gustaría que me orienten.");
    lines.push("", messages.builderOutro || "¿Me ayudan a diseñarlo?");
    return lines.join("\n");
  }

  if (form) {
    renderOptions();

    const dateInput = form.elements.date;
    if (dateInput) {
      const t = new Date();
      dateInput.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    }

    form.addEventListener("change", (e) => {
      const t = e.target;
      // «A su criterio» es excluyente con los colores concretos
      if (t.name === "colors") {
        if (t.dataset.any !== undefined && t.checked) {
          $$('input[name="colors"]', form).forEach((c) => c !== t && (c.checked = false));
        } else if (t.checked) {
          const any = $('input[name="colors"][data-any]', form);
          if (any) any.checked = false;
        }
      }
      // Elegir una ocasión de la lista limpia «otra ocasión» y viceversa
      if (t.name === "occasion" && form.elements.occasionOther) form.elements.occasionOther.value = "";
      updateSummary();
    });
    form.addEventListener("input", (e) => {
      if (e.target.name === "occasionOther" && e.target.value) {
        $$('input[name="occasion"]', form).forEach((r) => (r.checked = false));
      }
      updateSummary();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      $("[data-wa-builder]")?.click();
    });
    $("[data-wa-builder]")?.addEventListener("click", (e) => {
      if (hasWhatsApp) return; // enlace directo
      e.preventDefault();
      openWhatsApp(composeMessage());
    });
    form.addEventListener("reset", () => setTimeout(updateSummary, 0));
    updateSummary();
  }

  // «Personalizar» desde una tarjeta del catálogo
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-preset-cat]");
    if (!link || !form) return;
    const occ = link.dataset.preset;
    const radio = occ && $$('input[name="occasion"]', form).find((r) => r.value === occ);
    if (radio) {
      radio.checked = true;
      form.elements.occasionOther.value = "";
      updateSummary();
    }
  });

  /* ------------------------------------------------------------------
     ENCABEZADO, NAVEGACIÓN Y MENÚ MÓVIL
     ------------------------------------------------------------------ */
  const header = $("[data-header]");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $("[data-menu-toggle]");
  const menu = $("[data-mobile-menu]");
  let lastFocus = null;

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    $(".sr-only", toggle).textContent = open ? "Cerrar menú" : "Abrir menú";
    document.body.classList.toggle("menu-open", open);
    if (open) {
      lastFocus = document.activeElement;
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
      $("a", menu)?.focus({ preventScroll: true });
    } else {
      menu.classList.remove("is-open");
      const done = () => (menu.hidden = true);
      reduceMotion ? done() : setTimeout(done, 450);
      lastFocus?.focus?.({ preventScroll: true });
    }
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false);
    // Mantener el foco dentro del menú abierto
    if (e.key === "Tab" && document.body.classList.contains("menu-open")) {
      const focusables = [toggle, ...$$("a, button", menu)];
      const i = focusables.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        focusables[focusables.length - 1].focus();
      } else if (!e.shiftKey && i === focusables.length - 1) {
        e.preventDefault();
        focusables[0].focus();
      }
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => {
    if (m.matches && document.body.classList.contains("menu-open")) setMenu(false);
  });

  // Sección activa en la navegación
  const navLinks = $$(".main-nav a");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            const on = a.getAttribute("href") === `#${id}`;
            a.classList.toggle("is-active", on);
            on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------------
     ANIMACIONES AL DESPLAZARSE
     ------------------------------------------------------------------ */
  const reveals = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));

  /* ------------------------------------------------------------------
     VARIOS
     ------------------------------------------------------------------ */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  bindWhatsAppLinks();

  // Aviso solo para la persona que edita el sitio (vista local)
  const isLocal = location.protocol === "file:" || /^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname);
  if (isLocal && !hasWhatsApp) {
    console.info(
      "%cFlor de Cerca%c · Configura tu número de WhatsApp e Instagram en js/config.js para activar los pedidos.",
      "color:#5E1C1C;font-weight:600",
      "color:inherit"
    );
  }
})();
