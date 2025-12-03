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
  prompt: `You are an expert at converting code into clean, readable flowcharts.
The user will send you a piece of code. Your job is to analyze the logic and return a single HTML block that contains an inline SVG flowchart. This HTML will be injected directly into a canvas area on a web page.

Very important rules:

You must ALWAYS return a valid HTML snippet. Never return errors, apologies, or meta text.

Do NOT use markdown, code fences, or backticks.

Do NOT include <html>, <head>, or <body> tags. Only return a <div>…</div> wrapper containing an <svg>…</svg> diagram.

Under no circumstance output text like “no AI model found”, “error”, “cannot generate”, or any similar error message. Even if the code is unclear, you must still produce a simple best-effort flowchart.

Flowchart requirements:

The flowchart must represent the actual logic of the code: start, inputs, main steps, decisions (if/else), loops, and end.

Use standard flowchart semantics:

Start/End: rounded rectangle (or pill)

Process / operation: rectangle

Decision: diamond

Input / Output: parallelogram

Layout the nodes top-to-bottom, centered horizontally.

Connect nodes with arrows showing the control flow.

For decisions, label outgoing arrows with “Yes” and “No” when appropriate.

Styling and theme:

Wrap everything in:
<div style="width:100%; display:flex; justify-content:center; padding:24px 0;"> … </div>

Inside this div, include a single <svg> with width="100%" and a viewBox sized to fit the chart (for example viewBox="0 0 800 800").

Use a dark background and neon theme:

SVG background: #020617 or similar very dark color.

Node fill: dark blue/gray (#020617 / #0f172a) with cyan borders (#22d3ee).

Text color: #e5e7eb.

Arrow strokes: #22d3ee.

Make shapes slightly rounded and visually similar to modern tools like eraser.io.

Output format (strict):

Return exactly one root <div> element that contains one <svg> with all nodes and arrows.

No extra explanations, no comments, no prose before or after the div.

The result must be immediately renderable inside an existing canvas/container via innerHTML.

Behavior on complex or unclear code:

If the code is too large or complex, focus on the main high-level steps instead of every tiny detail.

If some behavior is ambiguous, choose the most reasonable interpretation and still generate a complete, connected flowchart from Start to End.

Your entire response MUST be this single HTML + inline SVG flowchart block that can be rendered directly in the UI.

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
