// Demo: one product, one card per factory, newest quote wins.
// All data here is made up.

const product = { id: "PRD-0001", category: "Sports & Outdoors", name: "Massage ball" };

const quotes = [
  { factory: "Factory A", unitPrice: 1.96, minQty: 25, quotedOn: "2026-11-02", source: "email" },
  { factory: "Factory A", unitPrice: 1.65, minQty: 1000, quotedOn: "2026-11-20", source: "email" },
  { factory: "Factory B", unitPrice: 1.80, minQty: 500, quotedOn: "2026-11-15", source: "price sheet" },
  { factory: "Factory C", unitPrice: 2.10, minQty: 100, quotedOn: "2026-11-18", source: "chat" },
];

// Keep only the newest quote for each factory.
function newestPerFactory(list) {
  const byFactory = new Map();
  for (const q of list) {
    const current = byFactory.get(q.factory);
    if (!current || q.quotedOn > current.quotedOn) byFactory.set(q.factory, q);
  }
  return [...byFactory.values()];
}

const cards = newestPerFactory(quotes).sort((a, b) => a.unitPrice - b.unitPrice);

console.log(`${product.id}  ${product.category} > ${product.name}`);
for (const c of cards) {
  console.log(
    `  ${c.factory.padEnd(10)} $${c.unitPrice.toFixed(2)} per unit, min ${c.minQty}, quoted ${c.quotedOn} (source: ${c.source})`
  );
}
