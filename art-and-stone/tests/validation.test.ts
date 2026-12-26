import { test } from "node:test";
import assert from "node:assert/strict";
import {
  estCle,
  modeValide,
  validerAdresse,
  validerContact,
  emailValide,
  telephoneValide,
  type AdresseLivraison,
} from "@/lib/validation";
import { MODES, ZONES } from "@/data/livraison";

const adresse = (zone: string, codePostal: string, pays = ""): AdresseLivraison =>
  ({ adresse: "12 rue des Lices", complement: "", codePostal, ville: "Tarascon", zone, pays }) as AdresseLivraison;

test("une clé héritée du prototype n'est jamais une zone, un mode ou un sujet", () => {
  for (const cle of ["toString", "constructor", "__proto__", "hasOwnProperty", "valueOf"]) {
    assert.equal(estCle(ZONES, cle), false, cle);
    assert.equal(modeValide(cle), false, cle);
    assert.ok(validerAdresse(adresse(cle, "13150", "France")).zone, `zone ${cle} refusée`);
    const contact = validerContact({ nom: "Marie", email: "marie@exemple.fr", telephone: "", sujet: cle as never, message: "Bonjour, une question." });
    assert.ok(contact.sujet, `sujet ${cle} refusé`);
  }
  assert.equal(estCle(ZONES, 42), false);
  assert.equal(estCle(ZONES, undefined), false);
});

test("les vraies clés restent acceptées", () => {
  for (const zone of Object.keys(ZONES)) assert.equal(estCle(ZONES, zone), true, zone);
  for (const mode of Object.keys(MODES)) assert.equal(modeValide(mode), true, mode);
});

test("codes postaux selon la zone", () => {
  assert.deepEqual(validerAdresse(adresse("france", "13 150")), {});
  assert.ok(validerAdresse(adresse("france", "20000")).codePostal, "Corse refusée en France continentale");
  assert.deepEqual(validerAdresse(adresse("corse", "20090")), {});
  assert.ok(validerAdresse(adresse("corse", "13150")).codePostal);
  assert.deepEqual(validerAdresse(adresse("suisse", "1200")), {});
  assert.ok(validerAdresse(adresse("suisse", "12000")).codePostal);
});

test("e-mail et téléphone", () => {
  assert.equal(emailValide("nom@exemple.fr"), true);
  assert.equal(emailValide("nom@exemple"), false);
  assert.equal(telephoneValide("06 12 34 56 78"), true);
  assert.equal(telephoneValide("+41 22 123 45 67"), true);
  assert.equal(telephoneValide("06 12"), false);
  assert.equal(telephoneValide("06-12-ab"), false);
});
