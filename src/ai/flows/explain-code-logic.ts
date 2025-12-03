'use server';

/**
 * @fileOverview An AI agent to explain code logic in plain English.
 *
 * - explainCodeLogic - A function that handles the code explanation process.
 * - ExplainCodeLogicInput - The input type for the explainCodeLogic function.
 * - ExplainCodeLogicOutput - The return type for the explainCodeLogic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainCodeLogicInputSchema = z.object({
  code: z.string().describe('The source code to be explained.'),
});
export type ExplainCodeLogicInput = z.infer<typeof ExplainCodeLogicInputSchema>;

const ExplainCodeLogicOutputSchema = z.object({
  explanation: z.string().describe('The plain English explanation of the code logic.'),
});
export type ExplainCodeLogicOutput = z.infer<typeof ExplainCodeLogicOutputSchema>;

export async function explainCodeLogic(input: ExplainCodeLogicInput): Promise<ExplainCodeLogicOutput> {
  return explainCodeLogicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCodeLogicPrompt',
  input: {schema: ExplainCodeLogicInputSchema},
  output: {schema: ExplainCodeLogicOutputSchema},
  prompt: `You are an expert software engineer and technical writer. The user will send you some source code in any language.

Detect the programming language.

Explain clearly what this code does in simple English, as if to a junior developer.

Structure your answer with the following headings:

High-level Summary

Inputs & Outputs

Step-by-step Logic

Key Concepts / Patterns

Edge Cases & Potential Issues

Focus on the logic and intent, not just line-by-line description.

Keep the explanation concise but complete.

Source Code:
{{{code}}} `,
});

const explainCodeLogicFlow = ai.defineFlow(
  {
    name: 'explainCodeLogicFlow',
    inputSchema: ExplainCodeLogicInputSchema,
    outputSchema: ExplainCodeLogicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
