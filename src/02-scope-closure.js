console.log("== block scope ==");

if (true) {
    let x = 1;
    const y = 2;
    console.log({ x, y });
}
// console.log(x); // ReferenceError

console.log("\n== const means no reassignment ==");

const arr = [];
arr.push(1);
console.log(arr);
// arr = [1, 2]; // TypeError

console.log("\n== closure: function remembers other variables ==");

function makeCounter() {
    let n = 0;
    return {
        inc() { n++; },
        dec() { n--; },
        step(k) { n += k; },
        value() { return n; },
        reset() { n = 0; },
    };
}

const c1 = makeCounter();
c1.inc();
c1.inc();
console.log("c1:", c1.value()); // 2

const c2 = makeCounter();
c2.dec();
console.log("c2:", c2.value()); // -1

c1.reset();
console.log("c1:", c1.value()); // 0

const c3 = makeCounter();
c3.step(10);
console.log("c3:", c3.value()); // 10
c3.step(-3);
console.log("c3:", c3.value()); // 7
