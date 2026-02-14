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

const QuizQuestionSchema = z.object({
  questionText: z.string().describe('The personalized quiz question, blending romantic and accessible tech themes.'),
  sense: z.enum(['Smell', 'Taste', 'Hearing', 'Touch', 'Sight']).describe('The sense associated with this question.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the tech concept in the question.'),
});

const GenerateQuizQuestionsInputSchema = z.object({
  partnerName: z.string().describe('The name of the partner for whom the quiz is being generated, used for personalization.'),
});
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema).describe('An array of generated quiz questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

export async function generateQuizQuestions(input: GenerateQuizQuestionsInput): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const generateQuizQuestionsPrompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: { schema: GenerateQuizQuestionsInputSchema },
  output: { format: 'json', schema: GenerateQuizQuestionsOutputSchema },
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are an AI assistant specialized in creating engaging quiz questions for couples.
The quiz is for a "Date Night Surprise" game, blending romantic themes with accessible tech concepts.
Your goal is to generate 5 unique questions, each associated with one of the five senses (Smell, Taste, Hearing, Touch, Sight).
The questions should be personalized for a partner named "{{{partnerName}}}".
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
Input: { "partnerName": "Alice" }
Output:
{
  "questions": [
    {
      "questionText": "If our love was a network packet, what protocol would it use to ensure every 'I love you' arrived reliably and in order for Alice?",
      "sense": "Hearing",
      "difficulty": "Easy"
    },
    {
      "questionText": "Imagine we're debugging a sweet memory. What's the 'API endpoint' for the taste of our first shared dessert, and how would you call it to relive that moment with Alice?",
      "sense": "Taste",
      "difficulty": "Medium"
    },
    {
      "questionText": "If our shared memories were stored in a romantic cloud database, what encryption standard would best protect the 'scent' of our favorite perfume for Alice, ensuring only we could access it?",
      "sense": "Smell",
      "difficulty": "Medium"
    },
    {
      "questionText": "Consider our touch as a haptic feedback system. What algorithm would precisely deliver the 'warmth' and 'comfort' of your hand in mine to Alice, even from a distance?",
      "sense": "Touch",
      "difficulty": "Hard"
    },
    {
      "questionText": "If our future together was a high-resolution render, what rendering engine would we use to visualize the 'sight' of our dream home with Alice, down to every romantic detail?",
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

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async (input) => {
    const { output } = await generateQuizQuestionsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz questions.');
    }
    return output;
  }
);
