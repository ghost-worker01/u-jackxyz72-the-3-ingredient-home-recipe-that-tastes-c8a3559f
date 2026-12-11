// The 3-Ingredient Home Recipe That Tastes Expensive
// The trick is two-stage cooking: a dry-pan char first, then a cream bake,
// so humble leeks turn silky under a golden parmesan crust.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Leeks, cream, parmesan: char 4 halved leeks cut-side down 5 min in a dry hot pan, add 200ml cream, bake 200C 18 min till silky and gold under 40g parmesan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
