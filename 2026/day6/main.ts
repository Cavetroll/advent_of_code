import fs from "fs";

type coord = {
  x: number;
  y: number;
};

fs.readFile(
  "input.txt",
  "utf8",
  (err: NodeJS.ErrnoException | null, data: string) => {
    if (err) {
      console.error(err);
      return;
    }
    const grid: number[][] = [];
    const nodes: Map<number, number[]> = new Map();
    data
      .trim()
      .split("\n")
      .forEach((line: string) => {
        const n: number = parseInt(line.split("-")[0]);
        if (!nodes.has(n)) {
          nodes.set(n, []);
        }
        line
          .split("-")[1]
          .split(",")
          .forEach((s: string) => {
            const v: number = parseInt(s);
            nodes.get(n)!.push(v);
            if (nodes.has(v)) {
              nodes.get(v)!.push(n);
            } else {
              nodes.set(v, [n]);
            }
          });
      });
    let cur: number = 0;
    nodes.forEach((v: number[], n: number) => {
      if (v.length == 2) {
        cur = n;
      }
    });
    const keys: Map<number, coord> = new Map();
    function setKey(n: number, c: coord) {
      if (keys.has(n)) {
        keys.set(n, c);
      }
    }
    keys.set(1, { x: 0, y: 0 });
    keys.set(2, { x: 0, y: 0 });
    keys.set(3, { x: 0, y: 0 });
    keys.set(2026, { x: 0, y: 0 });
    const visited: Map<number, boolean> = new Map();
    const row: number[] = [cur];
    visited.set(cur, true);
    setKey(cur, { x: 0, y: 0 });
    while (true) {
      let next: number = 0;
      nodes.get(cur)!.forEach((n: number) => {
        if (
          !visited.has(n) &&
          (next == 0 || nodes.get(n)!.length < nodes.get(next)!.length)
        ) {
          next = n;
        }
      });
      row.push(next);
      visited.set(next, true);
      cur = next;
      setKey(cur, { x: row.length, y: 0 });
      if (nodes.get(cur)!.length == 2) {
        break;
      }
    }
    grid.push(row);
    while (visited.size != nodes.size) {
      const row: number[] = [];
      grid[grid.length - 1].forEach((n: number) => {
        nodes.get(n)!.forEach((v: number) => {
          if (!visited.has(v)) {
            row.push(v);
            setKey(v, { x: row.length, y: grid.length });
            visited.set(v, true);
          }
        });
      });
      grid.push(row);
    }
    console.log(grid[Math.trunc(grid.length / 2)][Math.trunc(grid.length / 2)]);

    const goal: Map<number, coord> = new Map();
    goal.set(1, { x: 47, y: 30 });
    goal.set(2, { x: 29, y: 59 });
    goal.set(3, { x: 56, y: 35 });

    let newKeys: Map<number, coord> = keys;
    if (check(newKeys, goal)) {
      console.log(
        diff(newKeys.get(2026)!, diff(newKeys.get(1)!, goal.get(1)!)),
      );
    }

    newKeys = flip(grid.length, true, keys);
    if (check(newKeys, goal)) {
      console.log(
        diff(newKeys.get(2026)!, diff(newKeys.get(1)!, goal.get(1)!)),
      );
    }

    newKeys = flip(grid.length, false, keys);
    if (check(newKeys, goal)) {
      console.log(
        diff(newKeys.get(2026)!, diff(newKeys.get(1)!, goal.get(1)!)),
      );
    }

    newKeys = flip(grid.length, true, flip(grid.length, false, keys));
    if (check(newKeys, goal)) {
      console.log(
        diff(newKeys.get(2026)!, diff(newKeys.get(1)!, goal.get(1)!)),
      );
    }

    newKeys = rot(grid.length, false, keys);
    if (check(newKeys, goal)) {
      console.log(
        diff(newKeys.get(2026)!, diff(newKeys.get(1)!, goal.get(1)!)),
      );
    }

    newKeys = rot(grid.length, true, keys);
    if (check(newKeys, goal)) {
      console.log(
        diff(newKeys.get(2026)!, diff(newKeys.get(1)!, goal.get(1)!)),
      );
    }
  },
);

function flip(
  size: number,
  vert: boolean,
  keys: Map<number, coord>,
): Map<number, coord> {
  const ret: Map<number, coord> = new Map();
  keys.forEach((v: coord, k: number) => {
    if (vert) {
      ret.set(k, { x: v.x, y: size - v.y });
    } else {
      ret.set(k, { x: size - v.x, y: v.y });
    }
  });
  return ret;
}

function rot(
  size: number,
  cw: boolean,
  keys: Map<number, coord>,
): Map<number, coord> {
  const ret: Map<number, coord> = new Map();
  keys.forEach((v: coord, k: number) => {
    if (cw) {
      ret.set(k, { x: size - v.y, y: v.x });
    } else {
      ret.set(k, { x: v.y, y: size - v.x });
    }
  });
  return ret;
}

function diff(a: coord, b: coord): coord {
  return { x: a.x - b.x, y: a.y - b.y };
}

function eq(a: coord, b: coord): boolean {
  return a.x == b.x && a.y == b.y;
}

function check(tr: Map<number, coord>, goal: Map<number, coord>): boolean {
  return (
    eq(diff(tr.get(1)!, tr.get(2)!), diff(goal.get(1)!, goal.get(2)!)) &&
    eq(diff(tr.get(2)!, tr.get(3)!), diff(goal.get(2)!, goal.get(3)!)) &&
    eq(diff(tr.get(3)!, tr.get(1)!), diff(goal.get(3)!, goal.get(1)!))
  );
}
