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

const questionsPrompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: { schema: GenerateQuizQuestionsInputSchema },
  output: { schema: GenerateQuizQuestionsOutputSchema },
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


const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async (input) => {
    const { output } = await questionsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz questions.');
    }
    return output;
  }
);