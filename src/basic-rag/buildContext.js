export function buildContext(relevantChunks) {
    // Combine the text of the relevant chunks into a single context string
    const context = relevantChunks.map(chunk =>  {
        const { text, filepath, paragraphIndex } = chunk.payload;
        return `File : ${filepath} - Paragraph ${paragraphIndex} - ${text}`;
    }).join("\n\n");
    return context;
}