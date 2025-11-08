import fs from "fs/promises";

try {
  const data = await fs.readFile("./utils/test.txt", "utf8");
  console.log(data);
} catch (err) {
  console.error("Error reading file:", err);
}
