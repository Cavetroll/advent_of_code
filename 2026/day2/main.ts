import fs from "fs";

const waystring: string = "roygbv";
const ws = new Map<string, number>([
  ["r", 0],
  ["o", 1],
  ["y", 2],
  ["g", 3],
  ["b", 4],
  ["v", 5],
]);

function dist(cur: number, way: string): number {
  const next: number = ws.get(way)!;
  if (next > cur) {
    return next - cur;
  } else if (next == cur) {
    return ws.size;
  } else {
    return ws.size - cur + next;
  }
}

function follow(inst: string): number {
  let cur: number = 0;
  for (let i = 0; i < inst.length; i++) {
    const way: string = inst[i];
    cur += dist(cur % ws.size, way);
  }
  return cur;
}

function rearrange(inst: string): number {
  const count = new Map<string, number>();
  for (let i = 0; i < inst.length; i++) {
    const way: string = inst[i];
    count.set(way, (count.get(way) ?? 0) + 1);
  }
  let tot: number = 0;

  tot += (count.get("r") ?? 0) * 6;
  for (let i = waystring.length - 1; i >= 1; i--) {
    if (count.has(waystring[i])) {
      tot += dist(tot % ws.size, waystring[i]);
      tot += (count.get(waystring[i])! - 1) * 6;
    }
  }
  return tot;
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
        console.log(follow(line));
        console.log(rearrange(line));
      });
  },
);
