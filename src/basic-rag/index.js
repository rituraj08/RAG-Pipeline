

import { chunkDocument } from "./chunkDocument.js";
import { loadDocument } from "./loadDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { fileURLToPath } from "node:url";

const documentPath = fileURLToPath(new URL("../document/elon.txt", import.meta.url));
const data = await loadDocument(documentPath);

const chunks =  chunkDocument(data);

const embeddings = await createEmbeddings(chunks);

console.log("Embeddings created successfully.");
console.log(embeddings);

storeEmbedding(documentPath, chunks, embeddings);
