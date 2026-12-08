import fs from "fs";

function uniq(pattern: string): number {
  const chars: Set<string> = new Set(pattern);
  const l: number = [...chars].length;
  if (chars.has("?")) {
    return l - 1;
  }
  return l;
}

function instructions(pattern: string): number {
  for (let i = Math.max(1, uniq(pattern)); i < pattern.length; i++) {
    const pat: string[] = new Array(i).fill("?");
    let valid: boolean = true;
    for (let t = 0; t < pattern.length; t += i) {
      for (let j = 0; j < i && j + t < pattern.length; j++) {
        if (pat[j] == "?") {
          pat[j] = pattern[t + j];
          continue;
        }

        if (pattern[t + j] == "?") {
          continue;
        }

        if (pat[j] == pattern[t + j]) {
          continue;
        }
        valid = false;
        break;
      }
      if (!valid) {
        break;
      }
    }
    if (valid) {
      return i;
    }
  }
  return pattern.length;
}

fs.readFile(
  "input.txt",
  "utf8",
  (err: NodeJS.ErrnoException | null, data: string) => {
    if (err) {
      console.error(err);
      return;
    }
    let count: number = 0;
    data
      .trim()
      .split("\n")
      .forEach((line: string) => {
        count += instructions(line);
      });
    console.log(count);
    console.log(instructions(data.trim().replaceAll("\n", "")));
  },
);
