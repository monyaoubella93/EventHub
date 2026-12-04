import { test } from "node:test";
import assert from "node:assert/strict";
import { events, filterEvents, getCategories, formatDate } from "../src/js/events.js";

// ---------- Données ----------

test("la liste contient au moins un événement", () => {
  assert.ok(events.length > 0);
});

test("chaque événement possède tous les champs obligatoires", () => {
  for (const e of events) {
    assert.equal(typeof e.id, "number");
    for (const champ of ["title", "category", "date", "location", "description"]) {
      assert.equal(typeof e[champ], "string", `champ ${champ} invalide pour l'événement ${e.id}`);
      assert.ok(e[champ].trim().length > 0, `champ ${champ} vide pour l'événement ${e.id}`);
    }
  }
});

test("les identifiants sont uniques", () => {
  const ids = events.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("les dates sont au format AAAA-MM-JJ et valides", () => {
  for (const e of events) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/, `format de date invalide pour l'événement ${e.id}`);
    assert.ok(!Number.isNaN(new Date(e.date).getTime()), `date invalide pour l'événement ${e.id}`);
  }
});

// ---------- getCategories ----------

test("getCategories retourne des catégories sans doublon", () => {
  const cats = getCategories(events);
  assert.equal(new Set(cats).size, cats.length);
  assert.ok(cats.includes("Conférence"));
  assert.ok(cats.includes("Atelier"));
  assert.ok(cats.includes("Hackathon"));
});

// ---------- filterEvents ----------

test("filterEvents avec « Tous » et sans recherche retourne tout", () => {
  assert.equal(filterEvents(events, "Tous", "").length, events.length);
});

test("filterEvents filtre par catégorie", () => {
  const result = filterEvents(events, "Hackathon", "");
  assert.ok(result.length > 0);
  assert.ok(result.every((e) => e.category === "Hackathon"));
});

test("filterEvents recherche dans le titre sans tenir compte de la casse", () => {
  const result = filterEvents(events, "Tous", "DOCKER");
  assert.equal(result.length, 1);
  assert.match(result[0].title, /Docker/);
});

test("filterEvents combine catégorie et recherche", () => {
  const result = filterEvents(events, "Atelier", "git");
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "Atelier Git et GitHub");
});

test("filterEvents retourne une liste vide si rien ne correspond", () => {
  assert.deepEqual(filterEvents(events, "Tous", "zzzzzz"), []);
});

// ---------- formatDate ----------

test("formatDate retourne une date en français", () => {
  const texte = formatDate("2026-12-15");
  assert.match(texte, /décembre/);
  assert.match(texte, /2026/);
});