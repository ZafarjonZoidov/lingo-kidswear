import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/products.js";
import { filterProductsByAge, emptyCatalogMessage } from "../src/catalog.js";

test("filters newborn products", () => {
  assert.equal(filterProductsByAge(products, "baby").length, 2);
});

test("filters ages 1-3", () => {
  assert.equal(filterProductsByAge(products, "1-3").length, 2);
});

test("filters ages 4-8", () => {
  assert.equal(filterProductsByAge(products, "4-8").length, 2);
});

test("all returns every product", () => {
  assert.equal(filterProductsByAge(products, "all").length, products.length);
});

test("rejects unknown age category", () => {
  assert.equal(filterProductsByAge(products, "unknown").length, 0);
});

test("shows empty catalog message", () => {
  assert.equal(emptyCatalogMessage([]), "Hozircha mahsulotlar mavjud emas");
});
