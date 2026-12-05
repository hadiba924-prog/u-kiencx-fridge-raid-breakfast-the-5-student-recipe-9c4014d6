// Fridge Raid Breakfast — "The Smoky Sunrise Pan"
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22 stdlib only. The entry text is 1-1000 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `THE SMOKY SUNRISE PAN

One pan, 10 minutes, about 24g protein. Smoky beans, runny-yolk eggs, buttery toast — the breakfast that makes an 8am lecture survivable.

Serves 1

Ingredients
- 2 eggs
- 120g canned kidney beans, drained (half a tin)
- 1 slice bread
- 1 tsp smoked paprika
- 1 garlic clove, sliced (or 1/2 tsp garlic powder)
- 1 tsp oil or butter
- Pinch of salt, hot sauce to taste

Steps
1. Toast the bread. Heat the oil in a small pan over medium heat.
2. Fry the garlic for 30 seconds, then stir in the paprika for 10 seconds.
3. Add the beans and 2 tbsp water, mash a few beans, and simmer for 2 minutes.
4. Make 2 wells, crack in the eggs, lid on, and cook 3 minutes until the whites set and the yolks stay runny.
5. Slide the beans and eggs onto the toast, season, and add hot sauce if you like.

Protein: about 24g per serving (rough estimate).`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry length ${RECIPE.length} is outside the 1-1000 character gate`);
}
if (!RECIPE.trim()) {
  throw new Error("entry must not be only whitespace");
}
// The gate counts characters, so check the character count (not bytes);
// the text is plain ASCII, so both agree here.
if (Buffer.byteLength(RECIPE, "utf8") > 4000) {
  throw new Error("entry is unexpectedly large in bytes");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${outPath}`);
