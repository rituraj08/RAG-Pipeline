

import { chunkDocument } from "./chunkDocument.js";
import { loadDocument } from "./loadDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { fileURLToPath } from "node:url";
import { storeEmbedding } from "./storeEmbedding.js";

const documentPath = fileURLToPath(new URL("../document/elon.txt", import.meta.url));


async function indexDocument(documentPath) {
  try {
    const data = await loadDocument(documentPath);
    const chunks = chunkDocument(data);
    const embeddings = await createEmbeddings(chunks);
    console.log("Embeddings created successfully.");
    console.log(embeddings);
    storeEmbedding(documentPath, chunks, embeddings);
  } catch (error) {
    console.error("Error indexing document:", error);
  }
}

indexDocument(documentPath);
