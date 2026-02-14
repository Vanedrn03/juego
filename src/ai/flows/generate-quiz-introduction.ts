'use server';
/**
 * @fileOverview A Genkit flow for generating a captivating introduction message for a quiz.
 *
 * - generateQuizIntroduction - A function that generates the quiz introduction.
 * - GenerateQuizIntroductionInput - The input type for the generateQuizIntroduction function.
 * - GenerateQuizIntroductionOutput - The return type for the generateQuizIntroduction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizIntroductionInputSchema = z.object({});
export type GenerateQuizIntroductionInput = z.infer<typeof GenerateQuizIntroductionInputSchema>;

const GenerateQuizIntroductionOutputSchema = z.string().describe('A captivating introduction message for the quiz.');
export type GenerateQuizIntroductionOutput = z.infer<typeof GenerateQuizIntroductionOutputSchema>;

export async function generateQuizIntroduction(input: GenerateQuizIntroductionInput): Promise<GenerateQuizIntroductionOutput> {
  return generateQuizIntroductionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizIntroductionPrompt',
  input: {schema: GenerateQuizIntroductionInputSchema},
  output: {schema: GenerateQuizIntroductionOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are an AI assistant tasked with crafting a captivating and personalized introduction message for a quiz designed for a loving couple, both of whom are IT engineers.

The introduction should:
- Weave together romantic sentiments with subtle, engaging tech references.
- Clearly hint that a truly special surprise awaits at the quiz's completion.
- Emphasize the importance of thoughtful and careful answers, suggesting that each response contributes to the final outcome.

Your goal is to build excitement and anticipation for what's to come, encouraging a delightful and engaging experience.`,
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

const generateQuizIntroductionFlow = ai.defineFlow(
  {
    name: 'generateQuizIntroductionFlow',
    inputSchema: GenerateQuizIntroductionInputSchema,
    outputSchema: GenerateQuizIntroductionOutputSchema,
  },
  async (input) => {
    const response = await prompt(input);
    return response.text;
  }
);
