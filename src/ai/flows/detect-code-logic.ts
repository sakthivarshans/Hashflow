'use server';

/**
 * @fileOverview An AI agent to detect the main logic of a code snippet.
 *
 * - detectCodeLogic - A function that handles the code logic detection.
 * - DetectCodeLogicInput - The input type for the detectCodeLogic function.
 * - DetectCodeLogicOutput - The return type for the detectCodeLogic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectCodeLogicInputSchema = z.object({
  code: z.string().describe('The source code to be analyzed.'),
});
export type DetectCodeLogicInput = z.infer<typeof DetectCodeLogicInputSchema>;

const DetectCodeLogicOutputSchema = z.object({
  logicName: z.string().describe('The name of the main logic or algorithm in the code.'),
});
export type DetectCodeLogicOutput = z.infer<typeof DetectCodeLogicOutputSchema>;

export async function detectCodeLogic(input: DetectCodeLogicInput): Promise<DetectCodeLogicOutput> {
  return detectCodeLogicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectCodeLogicPrompt',
  input: {schema: DetectCodeLogicInputSchema},
  output: {schema: DetectCodeLogicOutputSchema},
  prompt: `You are an expert at analyzing source code. Your task is to identify the single, primary purpose or algorithm of the given code snippet. 
  
  Examples of what you should return: Fibonacci Series, Odd or Even Check, Factorial Calculation, Bubble Sort, Prime Number Check, Binary Search, Palindrome Check.
  
  Return ONLY the name of the logic. Do not add any extra words or explanations.

Source Code:
{{{code}}}`,
});

const detectCodeLogicFlow = ai.defineFlow(
  {
    name: 'detectCodeLogicFlow',
    inputSchema: DetectCodeLogicInputSchema,
    outputSchema: DetectCodeLogicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
