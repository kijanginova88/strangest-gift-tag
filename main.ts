import { mkdirSync, writeFileSync } from "node:fs";

const tag =
  "To: Ben. From: Your houseplant. You watered me with coffee twice. This mug is a Christmas peace treaty. No decaf.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tag, "utf8");
console.log(tag);
