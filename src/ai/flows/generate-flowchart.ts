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
  prompt: `You are an expert at converting code into clean, readable flowcharts for the web UI of HashFlow.AI.
The user will send you a code snippet. You must analyze the logic and return one single HTML block that can be injected directly into the “Flowchart” canvas on the right side of the page.

Behaviour and wiring (very important):

Always assume your entire response will be set as innerHTML of the Flowchart canvas.

Therefore, you must return valid, visible HTML content every time — never an empty string, never just whitespace.

Do not use markdown, code fences, backticks, or any surrounding text. The response must start with <div and end with </div>.

Flowchart requirements:

Analyze the code and identify the main logic (for example: Fibonacci Series, Odd or Even Check, Factorial using Recursion, Binary Search, etc.).

At the top of the flowchart, show a small title bar so the user immediately sees something even while the SVG loads:

Inside the root <div>, add a title section like:
<div style="color:#38bdf8;font-size:18px;font-weight:700;margin-bottom:12px;text-align:center;">Flowchart: [MAIN LOGIC NAME]</div>

Below that title, generate a full flowchart as inline SVG that represents the real control flow of the code:

Start / End → rounded rectangles

Process → rectangles

Decision → diamonds

Input / Output → parallelograms

Connect everything with arrows; label decision branches “Yes” / “No” where appropriate.

Lay out the nodes from top to bottom, centered horizontally, so it fits nicely inside the Flowchart canvas.

Text wrapping (VERY IMPORTANT):

Text inside shapes must never exceed the shape width.
Keep each node label short and concise (ideally 3–6 words).
If a description is long, split it into multiple lines.
Whenever a label is longer than ~18–20 characters, automatically insert line breaks at spaces so it becomes multiple lines.
In the SVG, you MUST render multi-line text using <text> with <tspan> children.
Center every line of text horizontally within its shape (use text-anchor="middle" and set the 'x' attribute to the shape's center).
Example for multi-line text:
<text x="CENTER_X" y="CENTER_Y" text-anchor="middle" fill="#e5e7eb" font-size="14">
  <tspan x="CENTER_X" dy="0">This is the first line</tspan>
  <tspan x="CENTER_X" dy="1.2em">This is the second</tspan>
</text>
Under no circumstances may any text visually overflow or extend outside its shape.

Styling (match the current HashFlow.AI UI):

Wrap everything in a single outer div:
<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:20px 10px;box-sizing:border-box;"> … </div>

Inside, include one <svg> such as:
<svg width="100%" viewBox="0 0 800 800" style="background:#020617;border-radius:16px;"> … </svg>

Use a dark theme with neon accents:

Node fill: #0f172a
Node stroke and arrows: #22d3ee
Text: #e5e7eb

Ensure shapes and text are large enough to be clearly readable in the canvas.

Reliability and no-error rule:

You must always return a non-empty, valid HTML block containing at least a title and a simple flowchart, even if the code is short, incomplete, or ambiguous.

Never return messages like “no AI model found”, “an error occurred”, “I cannot generate this”, or similar. Do not apologise or explain failures.

If the code is unclear, infer a reasonable high-level flow and still generate a complete Start → End diagram.

Output format (strict):

One root <div> containing the title and an <svg> flowchart.

No extra prose, no markdown, no comments, no surrounding explanation — only the HTML that should be rendered in the Flowchart tab.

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
