import { events, filterEvents, getCategories, formatDate } from "./events.js";

const listEl = document.getElementById("events-list");
const filtersEl = document.getElementById("filters");
const searchEl = document.getElementById("search");
const countEl = document.getElementById("count");
const dialogEl = document.getElementById("event-dialog");

const state = { category: "Tous", search: "" };

function renderFilters() {
  const categories = ["Tous", ...getCategories(events)];
  filtersEl.innerHTML = categories
    .map(
      (c) =>
        `<button class="filter-btn ${c === state.category ? "active" : ""}" data-category="${c}">${c}</button>`
    )
    .join("");
}

function renderEvents() {
  const result = filterEvents(events, state.category, state.search);
  countEl.textContent = `${result.length} événement(s) trouvé(s)`;

  if (result.length === 0) {
    listEl.innerHTML = `<p class="empty">Aucun événement ne correspond à votre recherche.</p>`;
    return;
  }

  listEl.innerHTML = result
    .map(
      (e) => `
      <article class="card">
        <span class="badge">${e.category}</span>
        <h3>${e.title}</h3>
        <p class="meta">📅 ${formatDate(e.date)}</p>
        <p class="meta">📍 ${e.location}</p>
        <button class="details-btn" data-id="${e.id}">Voir les détails</button>
      </article>`
    )
    .join("");
}

function openDialog(id) {
  const e = events.find((ev) => ev.id === id);
  if (!e) return;
  dialogEl.innerHTML = `
    <span class="badge">${e.category}</span>
    <h2>${e.title}</h2>
    <p class="meta">📅 ${formatDate(e.date)}</p>
    <p class="meta">📍 ${e.location}</p>
    <p>${e.description}</p>
    <button class="close-btn" id="close-dialog">Fermer</button>`;
  dialogEl.showModal();
}

filtersEl.addEventListener("click", (ev) => {
  const btn = ev.target.closest(".filter-btn");
  if (!btn) return;
  state.category = btn.dataset.category;
  renderFilters();
  renderEvents();
});

searchEl.addEventListener("input", (ev) => {
  state.search = ev.target.value;
  renderEvents();
});

listEl.addEventListener("click", (ev) => {
  const btn = ev.target.closest(".details-btn");
  if (btn) openDialog(Number(btn.dataset.id));
});

dialogEl.addEventListener("click", (ev) => {
  if (ev.target.id === "close-dialog" || ev.target === dialogEl) dialogEl.close();
});

renderFilters();
renderEvents();