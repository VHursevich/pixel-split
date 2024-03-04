import { allocate } from "./allocate.mjs";
import assert from "node:assert/strict";
import test from "node:test";
test("ties", () => assert.deepEqual(allocate(100, [1,1,1]), [34,33,33]));
test("conservation and quota", () => {
  for (let width = 0; width < 1000; width++) {
    const weights = [3,0,4,8];
    const a = allocate(width, weights);
    assert.equal(a.reduce((x,y) => x + y, 0), width);
    a.forEach((v,i) => assert(Math.abs(v - width * weights[i] / 15) < 1));
  }
});
test("zero weight", () => assert.throws(() => allocate(10,[0,0])));
