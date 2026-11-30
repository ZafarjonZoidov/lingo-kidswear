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


## A14+A15: CI/CD va yakuniy demo (futbol maydoni bandlovi)

- Demo: `booking-demo.html` — bo‘sh slot bandlanadi, oldindan band slot rad etiladi.
- Qoidalar: `src/booking.js`.
- Testlar: `tests/booking.test.js` (qabul, band slotni rad etish, noto‘g‘ri slotni rad etish).
- CI: `.github/workflows/booking-ci.yml`; testlar muvaffaqiyatli bo‘lsa, release-model bosqichiga o‘tadi (simulyatsiya).
- Demo, CI/CD, rollback ssenariysi: `docs/demo-script-uz.md`.
- Retrospektiva: `docs/retrospective-uz.md`.

### Ishga tushirish

Node.js 18+ o‘rnating, repository papkasida `npm test` buyrug‘ini bajaring. Demo uchun `booking-demo.html`ni brauzerda oching.

### Reliz va rollback modeli

CI: push/PR → checkout → Node.js → avtomatik test. Testlar xato bo‘lsa, keyingi reliz bosqichi ishlamaydi. Testlar o'tsa, release-model bosqichi simulyatsiya qilinadi. Demo CD real hostingga deploy qilmaydi. Agar sinov muhitidagi smoke-test relizni rad etsa, oldingi barqaror commit/releasega qaytish rejalashtiriladi.
