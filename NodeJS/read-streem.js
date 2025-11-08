import fs from "fs";
const stream = fs.createReadStream("./utils/test.txt", "utf8");
stream.on("data", (chunk) => console.log(chunk));
stream.on("end", () => console.log("Done reading"));
stream.on("error", (err) => console.error("Error:", err));
