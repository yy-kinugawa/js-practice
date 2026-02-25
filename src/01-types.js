console.log("== primitives(copy value)==");
let a = 1;
let b = a;
b = 2;
console.log({ a, b }); // a stays 1

console.log("\n== references (copy reference) ==");
const o1 = { x: 1 };
const o2 = o1;
o2.x = 999;
console.log({ o1, o2 }); // both 999

console.log("\n== equality ==");
console.log("1 === '1' ->", 1 === "1"); // false
console.log("null == undefined ->", null == undefined); // true(special case)
console.log("null === undefined ->", null === undefined); // false

console.log("\n== reference equality ==");
console.log("{x:1} === {x:1} ->", ({ x: 1 } === { x: 1 })); // false
const p = { x: 1 };
console.log("p === p ->", p === p); // true

console.log("\n== null/undefined presence checks ==");
const obj = {};
console.log("obj.missing ->", obj.missing); //undefined
const v = null;
console.log("v == null ->", v == null); // true (null or undefined)

console.log("\n== truthy/falsy ==");
const values = [false, 0, "", null, undefined, NaN, "0", [], {}, -1];
for (const x of values) {
    console.log(JSON.stringify(x), "=>", Boolean(x));
}

console.log("\n== copy (shallow vs deep-ish) ==");
const base = { a: 1, nested: { b: 2 } };
const shallow = { ...base };
const deep = structuredClone(base);

shallow.nested.b = 999;
console.log("base.nested.b (changed by shallow) ->", base.nested.b); // 999
deep.nested.b = 555;
console.log("base.nested.b (unchanged by deep) ->", base.nested.b); //999

console.log("\n== coercion quick test(暗黙変換テスト) ==");
// +は文字連結になりやすい
console.log("'1' + 1 ->", "1" + 1); // "11"
console.log("1 + '1' ->", 1 + "1"); // "11"

// - * / は数値化されやすい
console.log("'1' - 1 ->", "1" - 1); // 0
console.log("'2' * 3 ->", "2" * 3); // 6
console.log("'8' / 2 ->", "8" / 2); // 4

// 真偽値も数値になる
console.log("true + 1 ->", true + 1); // 2
console.log("false + 1 ->", false + 1); // 1

// ==は型変換して比較する(基本使わない)
console.log("false == 0 ->", false == 0); // true
console.log("'' == 0 ->", "" == 0); // true
console.log("'0' == 0 ->", "0" == 0); // true

// 明示変換(安全)
console.log("Number('') ->", Number(""));  // 0
console.log("Number(undefined) ->", Number(undefined)); //NaN
console.log("String(null) ->", String(null));  // "null"

console.log("\n== arrray reference(配列参照の罠) ==");

const a1 = [1, 2];
const a2 = a1;
a2.push(3);
console.log({ a1, a2 });
console.log("a1 === a2 ->", a1 === a2); // true

// 対策：別の配列を作る
const b1 = [1, 2];
const b2 = [...b1];
b2.push(3);

console.log({ b1, b2 });
console.log("b1 === b2 ->", b1 === b2); // false(別参照)