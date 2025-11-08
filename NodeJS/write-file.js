import fs from "fs/promises";

const writeFile = async (message) => {
  try {
    await fs.writeFile("./utils/write-file.txt", message, "utf8");
  } catch (error) {
    console.log(error);
  }
};
writeFile(" Hello, im from nodejs read file");
