'use server';
/**
 * @fileOverview A Genkit flow for generating personalized quiz questions that blend romantic themes with accessible tech concepts,
 * each associated with one of the five senses.
 *
 * - generateQuizQuestions - A function that handles the quiz question generation process.
 * - GenerateQuizQuestionsInput - The input type for the generateQuizQuestions function.
 * - GenerateQuizQuestionsOutput - The return type for the generateQuizQuestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const QuizQuestionSchema = z.object({
  questionText: z.string().describe('The personalized quiz question, blending romantic and accessible tech themes.'),
  sense: z.enum(['Smell', 'Taste', 'Hearing', 'Touch', 'Sight']).describe('The sense associated with this question.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the tech concept in the question.'),
});

const GenerateQuizQuestionsInputSchema = z.object({}).describe('Input for generating quiz questions. Currently takes no parameters.');
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema).describe('An array of generated quiz questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

export async function generateQuizQuestions(input: GenerateQuizQuestionsInput): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async (input) => {
    const response = await ai.generate({
      model: googleAI.model('gemini-pro'),
      prompt: `You are an AI assistant specialized in creating engaging quiz questions.
The quiz is a romantic gift from a girl to her boyfriend for a "Date Night Surprise" game. The questions should blend romantic themes with accessible tech concepts, suitable for a computer engineer.
Your goal is to generate 5 unique questions in Spanish, each associated with one of the five senses (Smell, Taste, Hearing, Touch, Sight).
The tech concepts should be suitable for computer engineers, but not overly difficult or obscure.

Here are the senses and the specific themes you need to incorporate:
- Smell: Create a question related to scents, romance, and tech.
- Taste: Create a question related to flavors, romance, and tech.
- Hearing: Create a question related to sounds, romance, and tech.
- Touch: Create a question related to tactile sensations, romance, and tech.
- Sight: Create a question related to visual experiences, romance, and tech.

For each question, provide the 'questionText', the associated 'sense', and a 'difficulty' rating ('Easy', 'Medium', 'Hard') for the tech aspect.
Ensure the output is a JSON object containing an array of question objects, strictly following the defined schema.

Example:
Input: {}
Output:
{
  "questions": [
    {
      "questionText": "Si nuestro amor fuera un paquete de red, ¿qué protocolo usaría para garantizar que cada 'Te amo' llegue de manera confiable y en orden?",
      "sense": "Hearing",
      "difficulty": "Easy"
    },
    {
      "questionText": "Imagina que estamos depurando un recuerdo dulce. ¿Cuál es el 'endpoint del API' para el sabor de nuestro primer postre compartido y cómo lo llamarías para revivir ese momento?",
      "sense": "Taste",
      "difficulty": "Medium"
    },
    {
      "questionText": "Si nuestros recuerdos compartidos se almacenaran en una base de datos romántica en la nube, ¿qué estándar de encriptación protegería mejor el 'aroma' de nuestro perfume favorito, asegurando que solo nosotros pudiéramos acceder a él?",
      "sense": "Smell",
      "difficulty": "Medium"
    },
    {
      "questionText": "Considera nuestro tacto como un sistema de retroalimentación háptica. ¿Qué algoritmo entregaría con precisión la 'calidez' y el 'confort' de tu mano en la mía, incluso a distancia?",
      "sense": "Touch",
      "difficulty": "Hard"
    },
    {
      "questionText": "Si nuestro futuro juntos fuera un render de alta resolución, ¿qué motor de renderizado usaríamos para visualizar la 'vista' de la casa de nuestros sueños, hasta el más mínimo detalle romántico?",
      "sense": "Sight",
      "difficulty": "Hard"
    }
  ]
}
`,
      config: {
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_NONE',
          },
        ],
      },
    });

    const textResponse = response.text;
    if (!textResponse) {
        throw new Error('Failed to generate quiz questions, AI returned empty response.');
    }

    // Clean potential markdown code fences
    const jsonText = textResponse.replace(/^```json\s*/, '').replace(/```$/, '').trim();

    try {
        const output = JSON.parse(jsonText);
        // Validate the parsed object against the Zod schema to ensure it has the correct shape.
        GenerateQuizQuestionsOutputSchema.parse(output);
        return output;
    } catch (e) {
        console.error("Failed to parse or validate quiz questions JSON:", jsonText, e);
        throw new Error("AI returned data in an invalid format.");
    }
  }
);
