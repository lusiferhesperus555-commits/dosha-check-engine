# Dosha Check Engine

A dependency-free JavaScript scorer for educational questionnaires with three
Ayurvedic constitution categories. Each completed answer adds one point to its
category. Categories within two points of the highest score are returned in descending score order. Ties preserve vata, pitta, kapha order.

```js
import { score } from "./index.mjs";

const result = score(["vata", "pitta", "vata", "vata", "vata"]);
console.log(result.leaders); // ["vata"]
```

Use Node.js 18 or later to run `node test.mjs`. Pass a nonempty array of
category labels. The caller supplies the questions and checks completeness
before scoring. The engine stores and transmits no data. It is intended for
educational questionnaires and provides no medical diagnosis.
