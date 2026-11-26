import { createEmbeddings } from "./createEmbeddings";
import { retrieveChunks } from "./retreiveChunks";
import { buildContext } from "./buildContext";
import { generateLLMResponse } from "./generateLLMResponse";

const query = "When was Elon Musk born?";

const [queryEmbedding] = await createEmbeddings([query]);

const relevantChunks = await retrieveChunks(queryEmbedding);

console.log("Relevant Chunks:", relevantChunks);

const context = buildContext(relevantChunks);
console.log("Context for the query:", context);

const response = await generateLLMResponse(context, query);