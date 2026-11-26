import { QdrantClient } from "@qdrant/js-client-rest";
import { randomUUID } from "node:crypto";
import "dotenv/config";

const qdrant = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY
});


await qdrant.createCollection("peopleDoc", {
  vectors: { size: 1536, distance: "Cosine" },
});

 qdrant.collectionExists("peopleDoc").then((exists) => {
  if (exists) {
    console.log("Collection 'peopleDoc' exists.");
  } else {
    console.log("Collection 'peopleDoc' does not exist.");
  }
}); 


export function storeEmbedding(filepath, chunks, embedding) {
  
    const points = chunks.map((chunk, index) => ({
        id: randomUUID(),
        vector: embedding[index],
        payload: { text: chunk, filepath: filepath, paragraphIndex: index + 1 },
    }));
    
    qdrant.upsert("peopleDoc", { points });
  
}