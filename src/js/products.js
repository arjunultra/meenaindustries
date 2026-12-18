import { PRODUCTS, CATEGORIES } from "../data/products.js";
import { buildWhatsAppLink } from "./whatsapp.js";
import { initProductModal } from "./product-modal.js";

// Full class names so Tailwind can detect them (it can't see dynamic `border-${x}`)
const BRAND_BORDER = {
  Suncem: "border-terracotta",
  Suncoat: "border-saffron",
  Sudarshan: "border-teal",
  Fivestar: "border-accent",
  Bluehill: "border-accent-2",
};

export function initProducts() {
  const filterBar = document.querySelector("#product-filters");
  const grid = document.querySelector("#product-grid");
  const empty = document.querySelector("#product-empty");

  const openProduct = initProductModal();
  let activeCategory = "all";

  // ---------- Build filter pills ----------
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill";
    btn.textContent = cat.label;
    btn.dataset.category = cat.id;
    btn.setAttribute("aria-pressed", String(cat.id === "all"));
    btn.addEventListener("click", () => setCategory(cat.id));
    filterBar.append(btn);
  });

  function setCategory(categoryId) {
    activeCategory = categoryId;
    filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.category === categoryId),
      );
    });
    renderGrid();
  }

  // ---------- Build cards ----------
  function renderGrid() {
    const list =
      activeCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    grid.replaceChildren(...list.map(buildCard));
    empty.classList.toggle("hidden", list.length > 0);
  }

  function buildCard(product) {
    const article = document.createElement("article");
    article.className = `product-card group relative flex flex-col overflow-hidden rounded-2xl border-t-4 bg-card shadow-sm transition-shadow hover:shadow-lg ${BRAND_BORDER[product.brand] ?? "border-accent"}`;

    // Image
    const media = document.createElement("div");
    media.className = "bg-page";
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.hasPhoto
      ? `${product.name} pack`
      : `${product.name}: product photo coming soon`;
    img.width = 600;
    img.height = 600;
    img.loading = "lazy";
    img.decoding = "async";
    img.className =
      "aspect-[4/3] w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105";
    media.append(img);
    article.append(media);

    const body = document.createElement("div");
    body.className = "flex flex-1 flex-col p-6";

    const tag = document.createElement("p");
    tag.className = "text-xs font-bold uppercase tracking-wide text-accent";
    tag.textContent = product.brand;
    body.append(tag);

    // The button inside the heading is stretched over the whole card (::after),
    // so the full card is clickable but keyboard/screen-reader users get one control.
    const title = document.createElement("h3");
    title.className = "mt-2 font-display text-lg font-semibold text-heading";
    const open = document.createElement("button");
    open.type = "button";
    open.className =
      "text-left after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none group-has-[button:focus-visible]:outline-3 group-has-[button:focus-visible]:outline-offset-2 group-has-[button:focus-visible]:outline-heading";
    open.textContent = product.name;
    open.setAttribute("aria-haspopup", "dialog");
    open.addEventListener("click", () => openProduct(product, article));
    title.append(open);
    body.append(title);

    const blurb = document.createElement("p");
    blurb.className = "mt-2 line-clamp-3 text-sm text-body";
    blurb.textContent = product.blurb;
    body.append(blurb);

    const packList = document.createElement("ul");
    packList.setAttribute("aria-label", "Available pack sizes");
    packList.className = "mt-4 flex flex-wrap gap-2";
    product.packs.forEach((pack) => {
      const li = document.createElement("li");
      li.className =
        "rounded-full border border-line px-3 py-1 text-xs font-medium text-body";
      li.textContent = pack;
      packList.append(li);
    });
    body.append(packList);

    const hint = document.createElement("p");
    hint.className =
      "mt-4 text-sm font-semibold text-accent transition-transform group-hover:translate-x-1";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "View details →";
    body.append(hint);

    // Sits above the stretched button so it stays independently clickable
    const link = document.createElement("a");
    link.className = "btn-whatsapp relative z-10";
    link.href = buildWhatsAppLink(product.name);
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Ask Price on WhatsApp";
    const linkWrap = document.createElement("div");
    linkWrap.className = "mt-auto pt-5";
    linkWrap.append(link);
    body.append(linkWrap);

    article.append(body);
    return article;
  }

  renderGrid();
}
