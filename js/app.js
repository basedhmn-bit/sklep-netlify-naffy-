// Sklep czyta dane z data/products.json — to jedyne miejsce do edycji oferty.
const PLN = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });

async function main() {
  const res = await fetch("data/products.json");
  if (!res.ok) throw new Error("Nie udało się wczytać produktów.");
  const data = await res.json();
  const { site, categories, products } = data;

  // Nagłówek i hero
  document.getElementById("site-name").textContent = site.name;
  document.getElementById("site-tagline").textContent = site.tagline;
  document.getElementById("site-description").textContent = site.description;
  document.getElementById("footer-name").textContent = `© ${new Date().getFullYear()} ${site.name}`;
  const emailEl = document.getElementById("footer-email");
  emailEl.textContent = site.email;
  emailEl.href = `mailto:${site.email}`;

  // Nawigacja po kategoriach
  const nav = document.getElementById("cat-nav");
  for (const cat of categories) {
    const a = document.createElement("a");
    a.href = `#kat-${cat.id}`;
    a.textContent = cat.label;
    nav.appendChild(a);
  }

  // Sekcje kategorii + karty produktów
  const main_ = document.getElementById("produkty");
  for (const cat of categories) {
    const items = products.filter((p) => p.category === cat.id);
    if (!items.length) continue;

    const section = document.createElement("section");
    section.className = "category-section";
    section.id = `kat-${cat.id}`;
    const h2 = document.createElement("h2");
    h2.textContent = cat.label;
    section.appendChild(h2);

    const grid = document.createElement("div");
    grid.className = "grid";

    for (const p of items) {
      const isPlaceholder = p.naffyUrl.includes("WKLEJ-LINK");
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <img src="img/${p.slug}.svg" alt="Okładka: ${escapeHtml(p.title)}" loading="lazy" />
        <div class="card-body">
          ${p.badge ? `<span class="badge">${escapeHtml(p.badge)}</span>` : ""}
          <h3>${escapeHtml(p.title)}</h3>
          <p class="desc">${escapeHtml(p.description)}</p>
          <div class="card-foot">
            <span class="price">${PLN.format(p.price)}</span>
            <a class="buy" href="${p.naffyUrl}" target="_blank" rel="noopener"
               ${isPlaceholder ? 'title="Podlinkuj swój produkt w panelu naffy (README, krok 4)"' : ""}>Kup teraz</a>
          </div>
        </div>`;
      grid.appendChild(card);
    }
    section.appendChild(grid);
    main_.appendChild(section);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

main().catch((err) => {
  document.getElementById("produkty").innerHTML = `<p style="padding:2rem 0;color:#f87171">Błąd: ${escapeHtml(err.message)}</p>`;
});
