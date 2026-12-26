import { test } from "node:test";
import assert from "node:assert/strict";
import { lireNombre, quantiteACommander } from "@/lib/calculs";
import { MARGE_COUPE } from "@/data/produits";

test("quantité à commander : marge de coupe, arrondi au supérieur sans erreur de virgule flottante", () => {
  assert.equal(quantiteACommander(10, false), 10);
  assert.equal(quantiteACommander(10.2, false), 11);
  assert.equal(quantiteACommander(10, true), Math.ceil(Math.round(10 * (1 + MARGE_COUPE) * 1e6) / 1e6));
  assert.equal(quantiteACommander(0, true), 0);
  assert.equal(quantiteACommander(-3, true), 0);
  assert.equal(quantiteACommander(Number.NaN, true), 0);
});

test("saisie tolérante", () => {
  assert.equal(lireNombre("12,5"), 12.5);
  assert.equal(lireNombre("12.5"), 12.5);
  assert.equal(lireNombre(" 1 2 "), 12);
  assert.equal(lireNombre("abc"), 0);
});
