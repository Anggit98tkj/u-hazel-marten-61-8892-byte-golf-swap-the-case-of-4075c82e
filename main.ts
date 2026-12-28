const fs = require("node:fs");

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const data = fs.readFileSync(input + "/" + name);

for (let i = 0; i < data.length; i++) {
  const code = data[i] | 32;
  if (code >= 97 && code <= 122) data[i] ^= 32;
}

fs.writeFileSync(output + "/" + name.slice(0, -2) + "out", data);
