// import { GoogleGenerativeAI } from '@google/generative-ai';

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// // 1. Embeddings (768 dimensions)

// // Embeddings are still needed for matching requests to providers
// export async function embed(text: string): Promise<number[]> {
//   const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });
//   const result = await model.embedContent(text);
//   return result.embedding.values;
// }

// // 2. Profile Extraction
// export async function extractProfile(rawText: string, name: string) {
//   const model = genAI.getGenerativeModel({ 
//     model: 'gemini-1.5-flash',
//     generationConfig: { responseMimeType: 'application/json' }
//   });

//   const prompt = `You convert a person's self-description into structured JSON.
// Return JSON only with keys:
// - category: one of ["tailoring","repair","cooking","tutoring","design","beauty","carpentry","cleaning","driving","other"]
// - skills: string[] (short tags, lowercase, max 8)
// - bio: string (2-3 sentences, first person, friendly, natural)
// - availability: string[] (e.g. ["Mon","Tue","Evening"]) — empty if not stated

// Name: ${name}
// Description: ${rawText}`;

//   const result = await model.generateContent(prompt);
//   const response = await result.response;
//   const text = response.text();
  
//   return JSON.parse(text) as {
//     category: string;
//     skills: string[];
//     bio: string;
//     availability: string[];
//   };
// }
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function embed(text: string): Promise<number[]> {
  // 1. Use the new model name
  const model = genAI.getGenerativeModel({ model: 'gemini-embedding-001' });
  
  // 2. Pass the output dimensionality to match your database (768)
  const result = await model.embedContent({
    content: { parts: [{ text }] },
    // This tells Gemini to return a 768-dimensional vector
    // instead of its default 3072, so it fits your schema.
    outputDimensionality: 768 
  } as any); // Use 'as any' if the SDK's types are outdated

  return result.embedding.values;
}