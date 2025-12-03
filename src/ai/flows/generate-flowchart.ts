'use server';

/**
 * @fileOverview An AI agent to generate a flowchart from code logic.
 *
 * - generateFlowchart - A function that handles the flowchart generation.
 * - GenerateFlowchartInput - The input type for the generateFlowchart function.
 * - GenerateFlowchartOutput - The return type for the generateFlowchart function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFlowchartInputSchema = z.object({
  code: z.string().describe('The source code to be converted into a flowchart.'),
});
export type GenerateFlowchartInput = z.infer<typeof GenerateFlowchartInputSchema>;

const GenerateFlowchartOutputSchema = z.object({
  flowchartHtml: z.string().describe('The complete flowchart formatted as a self-contained HTML block with inline SVG.'),
});
export type GenerateFlowchartOutput = z.infer<typeof GenerateFlowchartOutputSchema>;

export async function generateFlowchart(input: GenerateFlowchartInput): Promise<GenerateFlowchartOutput> {
  return generateFlowchartFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFlowchartPrompt',
  input: {schema: GenerateFlowchartInputSchema},
  output: {schema: GenerateFlowchartOutputSchema},
  prompt: `PHASE 2 – Flowchart Generation Prompt

You are an expert software engineer specializing in converting code logic into flowcharts.
The user will provide a code snippet and you must generate a complete flowchart of the logic, visually structured and formatted in HTML + SVG so that it can be displayed directly in the browser (no images from external links).

Guidelines & Requirements:

Convert the actual working logic of the code into a flowchart — not a general explanation.

Follow correct flowchart standards:

Oval → Start / End

Rectangle → Process

Diamond → Decision (Yes / No)

Parallelogram → Input / Output

Ensure every branch, loop, function call, or return statement is represented.

Keep the flowchart clear, clean, and readable, similar to the style used in eraser.io.

Maintain a visually attractive theme using dark background and neon blue/cyan accents to match the UI.

The output must be a self-contained HTML block containing inline SVG (no external scripts, no images, no links).

The result must be fully generated in one response. Never show an intermediate state, unfinished diagram, or partial code.

Error-prevention rules:

Never respond with: “no AI model found”, “an error occurred”, “I cannot generate this”, “model error”, or anything similar.

If the input code is too short or unclear, infer the most reasonable structure and still produce a complete flowchart.

Output must always succeed. Under no circumstance should the model return an error message.

Output Format (mandatory):

Output only the finished flowchart in HTML + inline SVG — nothing else.

Do not include explanations, headings, markdown, or backticks.

Final Goal:
Always produce a professional, high-quality, visually appealing flowchart that accurately represents the logic of the provided code and can be displayed instantly in a browser.

Source Code:
{{{code}}}`,
});

const generateFlowchartFlow = ai.defineFlow(
  {
    name: 'generateFlowchartFlow',
    inputSchema: GenerateFlowchartInputSchema,
    outputSchema: GenerateFlowchartOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
