import assert from "node:assert/strict";
import { score } from "./index.mjs";

assert.deepEqual(score(["vata", "pitta", "vata", "vata", "vata"]), {
  scores: { vata: 4, pitta: 1, kapha: 0 },
  leaders: ["vata"],
});
assert.deepEqual(score(["kapha", "pitta"]).leaders, ["pitta", "kapha", "vata"]);
assert.deepEqual(score(["kapha", "pitta", "vata"]).leaders, ["vata", "pitta", "kapha"]);
for (const input of [[], ["unknown"], ["constructor"], null, [1], Array(1)]) {
  assert.throws(() => score(input), TypeError);
}
assert.deepEqual(score(["kapha", "kapha", "kapha", "pitta"]).leaders, ["kapha", "pitta"]);
