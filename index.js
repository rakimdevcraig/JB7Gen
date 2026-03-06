import Replicate from "replicate";
import fs from "node:fs";
import "dotenv/config";

const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

const model =
  "resilientcoders/jaylen-brown:f2426ded91167671c83f84d867a0ddeb17520af7527052d06e416a225844d271";

const input = {
  prompt: "",
};

console.log("Using model: %s", model);
console.log("With input: %O", input);

console.log("Running...");

const output = await replicate.run(model, { input });
console.log("Done!");

// Replicate returns a ReadableStream, which sends data in small chunks
// rather than all at once. We collect each chunk into an array,
// then combine them into a single buffer to save as a file.
const chunks = [];
for await (const chunk of output[0]) {
  chunks.push(chunk);
}
fs.writeFileSync("output.png", Buffer.concat(chunks));
console.log("Image saved as output.png");
