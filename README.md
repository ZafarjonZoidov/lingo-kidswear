# Lingo — Sustainable Kidswear

**Student:** Zafarjon Zoidov  
**Course:** DIK1305 — Introduction to Software Engineering  
**Assignment:** A11 — Git and GitHub

Lingo is a sustainable kidswear website concept. This repository implements a simple product catalog age-category filter.

## Age filter
- Newborn: `baby`
- Ages 1–3: `1-3`
- Ages 4–8: `4-8`

If no products match, the catalog displays **Hozircha mahsulotlar mavjud emas**.

## Structure
- `src/products.js` — catalog data
- `src/catalog.js` — filtering logic
- `tests/catalog.test.js` — tests

## Run tests
Node.js 18+: `node --test`

## Test results

The age filter is covered by tests for all three age groups, the all-products option, an unknown category (rejected with no matches), and the empty-catalog message. The tests were run locally with Node.js 22.16.0: **6 tests passed**.

- Feature branch: `feature/age-category-filter`
- Pull Request: https://github.com/ZafarjonZoidov/lingo-kidswear/pull/1 (merged)
