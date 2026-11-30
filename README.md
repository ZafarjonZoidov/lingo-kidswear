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
