import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});
export async function generateLLMResponse(context, userQuery) {
    // Can use any LLM API here. For example, OpenAI's GPT-3 API, Claude.
    // Make instrustion that is groundend and polite. Use the context to answer the question. If the answer is not in the context, say "I don't know".
    const instructions = `You are an AI assistant. Use the following context to answer the question. If the answer is not in the context, say "I don't know".\n\nContext:\n${context}\n\nQuestion: ${userQuery}\nAnswer:`;

    const response = await openai.responses.create({
        model: "text-davinci-003",
        instructions: instructions,
        input: 'Question: ' + userQuery + 'Context:' + context
    });

    const data = await response.json();
    return data.choices[0].message.content.trim();
}