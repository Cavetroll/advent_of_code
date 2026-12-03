import fs from "fs";

function common(ids: number[]): number[] {
  const count: Map<number, number> = new Map<number, number>();

  ids.forEach((id) => {
    count.set(id, (count.get(id) ?? 0) + 1);
  });

  return [...count.entries()]
    .sort((a: [number, number], b: [number, number]) => {
      return b[1] - a[1];
    })
    .map((a: [number, number]) => {
      return a[0];
    });
}

fs.readFile(
  "input.txt",
  "utf8",
  (err: NodeJS.ErrnoException | null, data: string) => {
    if (err) {
      console.error(err);
      return;
    }

    const ids: number[] = [];

    data
      .trim()
      .split("\n")
      .forEach((line: string) => {
        ids.push(parseInt(line));
      });

    let p1: number = 1;
    let p2: number = 1;
    const freq: number[] = common(ids);
    for (const t of freq.slice(0, 3)) {
      p1 *= t;
    }
    for (const t of freq.slice(-3)) {
      p2 *= t;
    }
    console.log(p1);
    console.log(p2);
  },
);
