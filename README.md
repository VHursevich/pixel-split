# One hundred pixels, three columns

Independent rounding gives 33 + 33 + 33. A layout engine still has a pixel left.

```js
import { allocate } from "./allocate.mjs";
allocate(100, [1, 1, 1]); // [34, 33, 33]
allocate(14, [2, 0, 3]);  // [6, 0, 8]
```

Start each column at its floor quota. Give spare pixels to the largest remainders, with earlier columns winning exact ties. Arithmetic uses BigInt internally. Pass safe nonnegative integers and at least one positive weight.

The largest-remainder rule can make an individual column shrink when total width increases. Use a different rule when monotonicity matters more than quota.

`node --test test.mjs`
