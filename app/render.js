// Rendering: turns the deal list into cards, and applies the shopper's search,
// filters and sort. Pure functions where possible so the card HTML is built
// from the data in one place.

import { DEALS, CHECKED_AT } from "./deals.js";
import { discountPct, dollarsSaved, verdictFor, money } from "./verdict.js";

export function filterDeals(list, state) {
  const q = state.q.trim().toLowerCase();
  return list.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.discount === "50" && discountPct(d) < 50) return false;
    if (state.discount === "25" && discountPct(d) < 25) return false;
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(list, sort) {
  const copy = [...list];
  if (sort === "discount") copy.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === "saved") copy.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (sort === "low") copy.sort((a, b) => a.sale - b.sale);
  else if (sort === "high") copy.sort((a, b) => b.sale - a.sale);
  return copy;
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(d) {
  const pct = discountPct(d);
  const saved = dollarsSaved(d);
  const v = verdictFor(d);
  return (
    '<article class="card" data-id="' + esc(d.id) + '">' +
    '<div class="card-top"><span class="store-badge">' + esc(d.store) + '</span>' +
    '<span class="cat">' + esc(d.category) + '</span></div>' +
    '<h3 class="card-name">' + esc(d.name) + '</h3>' +
    '<div class="prices"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual">was ' + money(d.usual) + '</span>' +
    '<span class="off">−' + pct + '%</span></div>' +
    '<div class="save-line">You save ' + money(saved) + ' · <span class="verdict ' + v.cls + '">' + v.label + '</span></div>' +
    '<p class="note">' + esc(d.note) + '</p>' +
    '<div class="meta">Checked ' + esc(CHECKED_AT) + '<br>Source: ' + esc(d.source) + '<br>Sale ends ' + esc(d.ends) + '</div>' +
    '<a class="deal-link" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' ↗</a>' +
    '</article>'
  );
}

export function renderList(el, list) {
  el.innerHTML = list.map(cardHtml).join("");
}
