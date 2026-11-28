// Entry point: wires the search box, filter chips, store and discount selects and
// the sort control to the deal list, and reads the same state from the URL so a
// view can be linked to (the screenshots use ?store=, ?discount=, ?q= and ?sort=).
// The page renders from local files only and makes no network request.

import { DEALS, CATEGORIES, STORES, CHECKED_AT } from "./deals.js";
import { filterDeals, sortDeals, renderList } from "./render.js";

const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
const sortEl = document.getElementById("sort");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("discount");
const chipsEl = document.getElementById("chips");

const params = new URLSearchParams(location.search);
const state = {
  q: params.get("q") || "",
  category: params.get("category") || "All",
  store: params.get("store") || "All",
  discount: params.get("discount") || "all",
  sort: params.get("sort") || "discount",
};

function buildChips() {
  const all = ["All", ...CATEGORIES];
  chipsEl.innerHTML = all
    .map(
      (c) =>
        '<button type="button" class="chip' + (state.category === c ? " active" : "") +
        '" data-cat="' + c + '">' + c + "</button>",
    )
    .join("");
  chipsEl.querySelectorAll(".chip").forEach((b) => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      apply();
    });
  });
}

function apply() {
  const shown = sortDeals(filterDeals(DEALS, state), state.sort);
  renderList(grid, shown);
  countEl.textContent =
    shown.length + " of " + DEALS.length + " deals · checked " + CHECKED_AT;
  searchEl.value = state.q;
  sortEl.value = state.sort;
  storeEl.value = state.store;
  discountEl.value = state.discount;
  chipsEl.querySelectorAll(".chip").forEach((b) => {
    b.classList.toggle("active", b.dataset.cat === state.category);
  });
  // Keep the URL in step with the view, without reloading the page.
  const next = new URLSearchParams();
  if (state.q) next.set("q", state.q);
  if (state.category !== "All") next.set("category", state.category);
  if (state.store !== "All") next.set("store", state.store);
  if (state.discount !== "all") next.set("discount", state.discount);
  if (state.sort !== "discount") next.set("sort", state.sort);
  const qs = next.toString();
  history.replaceState(null, "", qs ? "?" + qs : location.pathname);
}

searchEl.addEventListener("input", () => {
  state.q = searchEl.value;
  apply();
});
sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  apply();
});
storeEl.addEventListener("change", () => {
  state.store = storeEl.value;
  apply();
});
discountEl.addEventListener("change", () => {
  state.discount = discountEl.value;
  apply();
});

buildChips();
apply();
// Signal for screenshot capture: the list is rendered and the page is settled.
window.__shotReady = true;
