import gsap from "gsap";
import { buildWhatsAppLink } from "./whatsapp.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const CHECK_ICON = `<svg viewBox="0 0 20 20" class="mt-0.5 h-4 w-4 shrink-0 text-accent-2" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>`;

/**
 * Sets up the product detail modal.
 * Returns openProduct(product, triggerEl) — triggerEl (the clicked card) is used
 * for the grow-from-card animation and to return focus on close.
 */
export function initProductModal() {
  const dialog = document.querySelector("#product-modal");
  const panel = document.querySelector("#pm-panel");
  const backdrop = document.querySelector("#pm-backdrop");
  const closeBtn = document.querySelector("#pm-close");

  const el = {
    image: document.querySelector("#pm-image"),
    brand: document.querySelector("#pm-brand"),
    title: document.querySelector("#pm-title"),
    description: document.querySelector("#pm-description"),
    specs: document.querySelector("#pm-specs"),
    advantages: document.querySelector("#pm-advantages"),
    packs: document.querySelector("#pm-packs"),
    cta: document.querySelector("#pm-cta"),
  };

  let trigger = null;
  let closing = false;

  // ---------- Fill content ----------
  function fill(product) {
    el.image.src = product.image;
    el.image.alt = product.hasPhoto
      ? `${product.name} pack`
      : `${product.name}: product photo coming soon`;
    el.brand.textContent = `${product.brand} · ${categoryLabel(product.category)}`;
    el.title.textContent = product.name;
    el.description.textContent = product.description ?? product.blurb;

    const specs = [
      ["Finish", product.finish],
      ["Best for", product.surface],
      ["Coats", product.coats],
      [
        "Approx. coverage",
        `${product.coverage.rate} sq ft per ${product.coverage.unit}, per coat`,
      ],
    ].filter(([, value]) => value);

    el.specs.replaceChildren(
      ...specs.map(([label, value]) => {
        const wrap = document.createElement("div");
        wrap.className = "rounded-xl bg-card p-3";
        const dt = document.createElement("dt");
        dt.className = "text-xs font-semibold uppercase tracking-wide text-body";
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.className = "mt-1 font-semibold text-heading";
        dd.textContent = value;
        wrap.append(dt, dd);
        return wrap;
      }),
    );

    el.advantages.replaceChildren(
      ...(product.advantages ?? []).map((text) => {
        const li = document.createElement("li");
        li.className = "flex gap-2";
        li.insertAdjacentHTML("afterbegin", CHECK_ICON);
        const span = document.createElement("span");
        span.textContent = text;
        li.append(span);
        return li;
      }),
    );

    el.packs.replaceChildren(
      ...product.packs.map((pack) => {
        const li = document.createElement("li");
        li.className =
          "rounded-full border border-line px-3 py-1 text-xs font-medium text-body";
        li.textContent = pack;
        return li;
      }),
    );

    el.cta.href = buildWhatsAppLink(product.name);
    panel.scrollTop = 0;
  }

  function categoryLabel(id) {
    const labels = {
      "cement-paint": "Cement Paint",
      distemper: "Distemper",
      emulsion: "Emulsion",
      primer: "Primer",
      putty: "Wall Putty",
    };
    return labels[id] ?? id;
  }

  // ---------- Open ----------
  function open(product, triggerEl) {
    if (closing) return;
    trigger = triggerEl ?? null;
    fill(product);

    document.documentElement.style.overflow = "hidden";
    dialog.showModal();

    gsap.killTweensOf([panel, backdrop, ".pm-item", ".pm-media"]);
    const items = dialog.querySelectorAll(".pm-item");

    if (reduceMotion.matches) {
      gsap.fromTo(
        [backdrop, panel],
        { opacity: 0 },
        { opacity: 1, duration: 0.15 },
      );
      return;
    }

    const from = trigger?.getBoundingClientRect();
    const to = panel.getBoundingClientRect();
    const tl = gsap.timeline();

    tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0);

    if (from && from.width > 0) {
      // Grow from the clicked card's position and size into the modal
      tl.fromTo(
        panel,
        {
          x: from.left - to.left,
          y: from.top - to.top,
          scaleX: from.width / to.width,
          scaleY: from.height / to.height,
          transformOrigin: "0 0",
          opacity: 0.4,
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
        },
        0,
      );
    } else {
      tl.fromTo(
        panel,
        { y: 40, scale: 0.94, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" },
        0,
      );
    }

    // Content settles in after the panel has mostly grown
    tl.fromTo(
      ".pm-media",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" },
      0.25,
    );
    tl.fromTo(
      items,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", stagger: 0.05 },
      0.3,
    );
  }

  // ---------- Close ----------
  function close() {
    if (closing || !dialog.open) return;
    closing = true;

    const finish = () => {
      dialog.close();
      document.documentElement.style.overflow = "";
      gsap.set([panel, backdrop, ".pm-item", ".pm-media"], { clearProps: "all" });
      closing = false;
      if (trigger && document.contains(trigger)) trigger.focus();
    };

    if (reduceMotion.matches) {
      gsap.to([backdrop, panel], { opacity: 0, duration: 0.12, onComplete: finish });
      return;
    }

    gsap
      .timeline({ onComplete: finish })
      .to(panel, { y: 30, scale: 0.95, opacity: 0, duration: 0.28, ease: "power2.in" }, 0)
      .to(backdrop, { opacity: 0, duration: 0.3 }, 0);
  }

  // ---------- Events ----------
  closeBtn.addEventListener("click", close);

  // Esc: use the animated close instead of the instant native one
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  // Click outside the panel closes it
  dialog.addEventListener("click", (event) => {
    if (!panel.contains(event.target)) close();
  });

  return open;
}
