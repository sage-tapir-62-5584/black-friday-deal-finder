// Verdicts: how good is this deal, really? Computed from the two prices only,
// so the number on the card always matches the prices beside it.
//   pct  — discount percent, rounded to the nearest whole number
//   saved — dollars saved, to the cent
//   label / rank — the honest signal:
//     rank 3 "Real deal"      50% off or more, or $300+ saved
//     rank 2 "Solid deal"     25% to 49% off
//     rank 1 "Modest saving"  10% to 24% off
//     rank 0 "Small saving"   under 10% off — worth flagging, not hiding

export function discountPct(deal) {
  if (deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function verdictFor(deal) {
  const pct = discountPct(deal);
  const saved = dollarsSaved(deal);
  if (pct >= 50 || saved >= 300) return { rank: 3, label: "Real deal", cls: "verdict-real" };
  if (pct >= 25) return { rank: 2, label: "Solid deal", cls: "verdict-solid" };
  if (pct >= 10) return { rank: 1, label: "Modest saving", cls: "verdict-modest" };
  return { rank: 0, label: "Small saving", cls: "verdict-small" };
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
