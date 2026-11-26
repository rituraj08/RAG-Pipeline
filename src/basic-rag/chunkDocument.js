export function chunkDocument(text) {

    // splitting by paragraphs, assuming paragraphs are separated by two newlines
   const chunks = text.split("\n\n").map(paragraph => paragraph.trim()).filter(paragraph => paragraph.length > 0);

   console.log(chunks);

   return chunks;
}