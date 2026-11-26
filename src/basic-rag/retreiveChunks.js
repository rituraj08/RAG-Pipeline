import { QdrantClient } from "./qdrantClient.js";


const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY
});

export const retrieveChunks = async (queryEmbedding) => {

   const results = await qdrant.query("peopleDoc", {
       query: queryEmbedding,
       with_payload: true,
       limit: 5,
   });
   return results.points;
}