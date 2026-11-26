import { readFile} from "node:fs/promises";
//const filepath = "./documents/elon.txt";


async function loadDocument(filepath) {
const data = await readFile(filepath, "utf-8");
console.log(`Loaded document from ${filepath}`);
return data;
}

export { loadDocument };
