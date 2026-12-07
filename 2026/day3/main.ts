import fs from "fs";

type Pair = {
  x1: number;
  x2: number;
};

const grid: boolean[][] = [];

function inBounds(p: Pair): boolean {
  return p.x1 >= 0 && p.x2 >= 0 && p.x1 < grid[0].length && p.x2 < grid.length;
}

function check(p: Pair): boolean {
  return inBounds(p) && grid[p.x1][p.x2];
}

function part1(): number {
  let count: number = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let t = 0; t < grid[i].length; t++) {
      for (let j = t + 1; j < grid[i].length; j++) {
        if (grid[i][t] && grid[i][j]) {
          const d: number = j - t;
          if (i + d < grid.length && grid[i + d][t] && grid[i + d][j]) {
            count += 1;
          }
        }
      }
    }
  }
  return count;
}

function isSquare(c: Pair, d: Pair): boolean {
  const tl: Pair = { x1: c.x1, x2: c.x2 };
  const tr: Pair = { x1: c.x1 + d.x1, x2: c.x2 + d.x2 };
  const bl: Pair = { x1: c.x1 - d.x2, x2: c.x2 + d.x1 };
  const br: Pair = { x1: bl.x1 + d.x1, x2: bl.x2 + d.x2 };

  return check(tl) && check(tr) && check(bl) && check(br);
}

function part2(): number {
  let count: number = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let t = 0; t < grid[i].length; t++) {
      if (check({ x1: i, x2: t })) {
        const d: Pair = { x1: 0, x2: 0 };
        for (d.x1 = 1; d.x1 < grid.length; d.x1++) {
          for (d.x2 = 1; d.x2 < grid[0].length; d.x2++) {
            if (!(d.x1 == 0 && d.x2 == 0) && isSquare({ x1: i, x2: t }, d)) {
              count += 1;
            }
          }
        }
      }
    }
  }

  return count;
}

fs.readFile(
  "input.txt",
  "utf8",
  (err: NodeJS.ErrnoException | null, data: string) => {
    if (err) {
      console.error(err);
      return;
    }
    data
      .trim()
      .split("\n")
      .forEach((line: string) => {
        const row: boolean[] = [];
        for (let i = 0; i < line.length; i++) {
          row.push(line[i] == "#");
        }
        grid.push(row);
      });
    const p1: number = part1();
    const p2: number = part2();
    console.log(p1);
    console.log(p1 + p2);
  },
);
