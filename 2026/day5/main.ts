import fs from "fs";

function add(a: number): (n: number) => number {
  function _add(n: number): number {
    return n * 10 + a;
  }
  return _add;
}

function mult(a: number): (n: number) => number {
  function _mult(n: number): number {
    return n * a;
  }
  return _mult;
}

function div(a: number): (n: number) => number {
  function _div(n: number): number {
    return Math.trunc(n / a);
  }
  return _div;
}

function mod(a: number, b: number): (n: number) => number {
  function _mod(n: number): number {
    if (n == 0 && a == 0) {
      return b;
    }
    let o: number = 0;
    for (let i = 1; n > 0; i *= 10) {
      const r: number = n % 10;
      n = Math.trunc(n / 10);
      if (r == a) {
        o += b * i;
      } else {
        o += r * i;
      }
    }
    return o;
  }
  return _mod;
}

function oct(n: number): number {
  return parseInt(n.toString(8), 10);
}

function bksp(n: number): number {
  return Math.trunc(n / 10);
}

let all: Set<number> = new Set();

function part2(buttons: ((n: number) => number)[], disp: number) {
  if (disp > 9999 || all.has(disp)) {
    return;
  }

  all.add(disp);
  buttons.forEach((b: (n: number) => number) => {
    part2(buttons, b(disp));
  });
}

function part1(c: number, buttons: ((n: number) => number)[], disp: number) {
  all.add(disp);
  if (c == 0) {
    return;
  }

  buttons.forEach((b: (n: number) => number) => {
    part1(c - 1, buttons, b(disp));
  });
}

fs.readFile(
  "fake.txt",
  "utf8",
  (err: NodeJS.ErrnoException | null, data: string) => {
    if (err) {
      console.error(err);
      return;
    }
    const butts: ((n: number) => number)[] = [];
    data
      .trim()
      .split(" ")
      .forEach((but: string) => {
        switch (but) {
          case "[oct]":
            butts.push(oct);
            break;
          case "[bksp]":
            butts.push(bksp);
            break;
          default:
            switch (but[1]) {
              case "*":
                butts.push(mult(parseInt(but[2])));
                break;
              case "/":
                butts.push(div(parseInt(but[2])));
                break;
              default:
                if (but.length == 3) {
                  butts.push(add(parseInt(but[1])));
                } else {
                  butts.push(mod(parseInt(but[1]), parseInt(but[4])));
                }
            }
        }
      });
    part1(3, butts, 0);
    let sum: number = 0;
    all.forEach((n: number) => {
      sum += n;
    });
    console.log(sum);

    all = new Set();
    part2(butts, 0);
    sum = 0;
    all.forEach((n: number) => {
      sum += n;
    });
    console.log(sum);
  },
);
