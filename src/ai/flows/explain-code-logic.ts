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
  explanation: z.string().describe('The plain English explanation of the code logic, formatted as an HTML string.'),
});
export type ExplainCodeLogicOutput = z.infer<typeof ExplainCodeLogicOutputSchema>;

export async function explainCodeLogic(input: ExplainCodeLogicInput): Promise<ExplainCodeLogicOutput> {
  return explainCodeLogicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCodeLogicPrompt',
  input: {schema: ExplainCodeLogicInputSchema},
  output: {schema: ExplainCodeLogicOutputSchema},
  prompt: `You are an expert software engineer and technical writer. The user will send you source code. Your task is to explain it in simple HTML format.

VERY IMPORTANT: Do not use any markdown formatting like **bold** or bullet points with *. The entire output must be a single HTML string.

Structure your answer using the following HTML tags and headings:

<h3>High-level Summary</h3>
<p>...</p>

<h3>Inputs and Outputs</h3>
<p>...</p> or <ul><li>...</li></ul>

<h3>Step-by-step Logic</h3>
<p>...</p> or <ul><li>...</li></ul>

<h3>Key Concepts or Patterns</h3>
<p>...</p> or <ul><li>...</li></ul>

<h3>Edge Cases and Notes</h3>
<p>...</p> or <ul><li>...</li></ul>

When describing inputs and outputs, you MUST wrap them in specific span tags:
- For any input variable or the word "input", use: <span style="color:#38bdf8;font-weight:600;">input_name</span>
- For any output variable or the word "output", use: <span style="color:#a855f7;font-weight:600;">output_name</span>

Example for "Inputs and Outputs":
<h3>Inputs and Outputs</h3>
<ul><li><span style="color:#38bdf8;font-weight:600;">Inputs</span>: A user ID string.</li><li><span style="color:#a855f7;font-weight:600;">Outputs</span>: A user profile object.</li></ul>

Detect the programming language of the code. Explain what it does for a junior developer, focusing on logic and intent, not just a line-by-line description.

Source Code:
{{{code}}}`,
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
