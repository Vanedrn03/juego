'use server';
/**
 * @fileOverview A Genkit flow for generating an animated 3D collage as a reward.
 *
 * - generateAnimatedSightCollage - A function that handles the generation of the animated collage.
 * - GenerateAnimatedSightCollageInput - The input type for the generateAnimatedSightCollage function.
 * - GenerateAnimatedSightCollageOutput - The return type for the generateAnimatedSightCollage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { Readable } from 'stream'; // Imported for completeness, though not directly used in the final base64 conversion.

// Define Input Schema
const GenerateAnimatedSightCollageInputSchema = z
  .object({}) // Currently, no specific input parameters are needed for this collage.
  .describe('Input for generating an animated sight collage. Currently takes no parameters.');
export type GenerateAnimatedSightCollageInput = z.infer<
  typeof GenerateAnimatedSightCollageInputSchema
>;

// Define Output Schema
const GenerateAnimatedSightCollageOutputSchema = z
  .object({
    videoDataUri: z
      .string()
      .describe(
        "The generated animated collage video, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
      ),
  })
  .describe('Output containing the generated animated collage video data URI.');
export type GenerateAnimatedSightCollageOutput = z.infer<
  typeof GenerateAnimatedSightCollageOutputSchema
>;

/**
 * Generates an animated 3D collage video based on a predefined set of interests.
 * @param input - An empty object, as all parameters for generation are hardcoded in the prompt.
 * @returns A promise that resolves to an object containing the videoDataUri of the generated collage.
 */
export async function generateAnimatedSightCollage(
  input: GenerateAnimatedSightCollageInput
): Promise<GenerateAnimatedSightCollageOutput> {
  return generateAnimatedSightCollageFlow(input);
}

// Genkit Flow Definition
const generateAnimatedSightCollageFlow = ai.defineFlow(
  {
    name: 'generateAnimatedSightCollageFlow',
    inputSchema: GenerateAnimatedSightCollageInputSchema,
    outputSchema: GenerateAnimatedSightCollageOutputSchema,
  },
  async (input) => {
    // Initiate video generation using the Veo 3 model.
    // The prompt describes the desired animated 3D collage with specific items and aesthetic.
    let { operation } = await ai.generate({
      model: googleAI.model('veo-3.0-generate-preview'),
      prompt:
        'An animated 3D collage featuring a cute teddy bear, delicious sushi, a friendly Minecraft monkey character, and the iconic Discord logo. The items are dynamically interacting and playfully arranged within a whimsical, romantic scene with soft lavender and dusky rose accents. The collage should have subtle animations to enhance engagement.',
      config: {
        aspectRatio: '16:9',
        // Veo 3 defaults duration to 8 seconds and handles prompt enhancement internally.
        // 'personGeneration: 'allow_all'' could be used if people were explicitly part of the prompt.
      },
    });

    if (!operation) {
      throw new Error('Expected the model to return an operation for video generation.');
    }

    // Poll the operation status until the video generation is complete.
    while (!operation.done) {
      operation = await ai.checkOperation(operation);
      // Wait for a few seconds before checking again to avoid excessive API calls.
      await new Promise((resolve) => setTimeout(resolve, 5000)); // 5 seconds wait
    }

    if (operation.error) {
      console.error('Video generation failed:', operation.error);
      throw new Error('Failed to generate video: ' + operation.error.message);
    }

    const videoPart = operation.output?.message?.content.find((p) => !!p.media);
    if (!videoPart?.media?.url) {
      throw new Error('Failed to find the generated video media in the operation output.');
    }

    // Dynamically import 'node-fetch' as it's a server-side dependency.
    const fetch = (await import('node-fetch')).default;

    // Construct the video download URL, appending the API key as per Genkit documentation for direct media fetches.
    const videoDownloadUrl = `${videoPart.media.url}&key=${process.env.GEMINI_API_KEY}`;

    const videoResponse = await fetch(videoDownloadUrl);

    if (!videoResponse.ok || !videoResponse.body) {
      throw new Error(
        `Failed to fetch video from URL: ${videoDownloadUrl}. Status: ${videoResponse.status}`
      );
    }

    // Read the video content into an ArrayBuffer and then convert to a Buffer.
    const arrayBuffer = await videoResponse.arrayBuffer();
    const videoBuffer = Buffer.from(arrayBuffer);

    // Determine content type; default to 'video/mp4' if not explicitly provided.
    const contentType = videoPart.media.contentType || 'video/mp4';

    // Encode the video Buffer to base64 and format it as a data URI.
    const videoDataUri = `data:${contentType};base64,${videoBuffer.toString('base64')}`;

    return { videoDataUri };
  }
);
