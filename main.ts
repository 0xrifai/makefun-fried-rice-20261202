// Entry for "The Seriously Upgraded Fried Rice Recipe" (make.fun).
// Writes one complete fried rice recipe as UTF-8 text to /output/entry.txt.
// Gate: 1-1000 chars, not only whitespace. This text is 990 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `CHARRED SWEETCORN & PAPRIKA FRIED RICE
3 cups day-old rice.
SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp lime juice, 1 tsp honey, 1 tsp smoked paprika, 1/2 tsp cumin.
PROTEIN: 1 cup chickpeas; 2 eggs, beaten.
VEG & AROMATICS: 1 cup sweetcorn, 1/2 red pepper, 3 spring onions, 3 garlic cloves minced, 1 tbsp ginger, zest of 1 lime.
1. Crisp chickpeas (1 tbsp oil, high, 4 min); char corn (same wok, high, 2 min); scramble egg (1 tsp oil, medium-high, 30 sec). Set aside.
2. Garlic, ginger in 1 tbsp oil, medium-high, 30 sec.
3. Rice in, press flat, high 2 min untouched for wok hei, toss 1 min.
4. Sauce round the edges, veg in, toss 1 min on high.
5. Fold in egg, chickpeas, lime zest.
VARIATIONS: (1) 150g prawns for chickpeas, seared 2 min a side. (2) Tom yum: swap paprika, cumin for 1 tbsp tom yum paste.
TIPS: (1) Day-old rice only; fresh rice steams and clumps. (2) Wok screaming hot, thin layer, so grains fry not steam. (3) Sauce round the edges, never on top, so it caramelises.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
