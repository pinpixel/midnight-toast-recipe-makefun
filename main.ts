import { mkdirSync, writeFileSync } from "node:fs";

// The midnight toast recipe: one slice, five ingredients,
// maximum comfort at 1 a.m.
const line =
  "Midnight Miso-Honey Butter Toast: toast 1 thick slice of bread until deep golden and crisp at the edges. Mash 1 tbsp soft butter with 1 tsp white miso and 1 tsp honey; spread edge to edge while hot. Top with a jammy egg (6½ minutes in boiling water, peeled, halved). Finish with chilli crisp, sesame seeds and snipped chives. Sweet, salty, umami-rich and crunchy — five ingredients, one slice, zero regrets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
