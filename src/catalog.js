export function filterProductsByAge(products, ageCategory) {
  if (!ageCategory || ageCategory === "all") return products;
  return products.filter((product) => product.ageCategory === ageCategory);
}

export function emptyCatalogMessage(products) {
  return products.length === 0 ? "Hozircha mahsulotlar mavjud emas" : "";
}
