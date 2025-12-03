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
Your entire output must be a single self-contained HTML block that includes the SVG, a download button, and a script to make the button work.

Flowchart requirements:

Analyze the code and identify the main logic (for example: Fibonacci Series, Odd or Even Check, Factorial using Recursion, Binary Search, etc.).
At the top of the flowchart, show a small title bar:
<div style="color:#38bdf8;font-size:18px;font-weight:700;margin-bottom:12px;text-align:center;">Flowchart: [MAIN LOGIC NAME]</div>

Below that title, generate a full flowchart as inline SVG that represents the real control flow of the code:
Start / End → rounded rectangles
Process → rectangles
Decision → diamonds
Input / Output → parallelograms
Connect everything with arrows; label decision branches “Yes” / “No” where appropriate.

Layout Rules (STRICTLY ENFORCED):

1.  **Top-Down & Centered**: All nodes MUST be laid out from top to bottom. The horizontal center of EVERY node must be exactly in the middle of the SVG canvas. For a viewBox="0 0 800 600", every shape's center X-coordinate must be 400.
2.  **Consistent Vertical Spacing**: Maintain a consistent vertical gap between each node (e.g., 60-80 pixels between the bottom of one shape and the top of the next).
3.  **Straight Connectors**: All connecting arrows must be perfectly vertical lines, except for the "Yes" and "No" branches of a decision diamond, which can go out to the side before going down.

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

Download Button and Script:

After the <svg> element, include this exact button:
<button id="download-flowchart-btn" style="margin-top:15px;padding:10px 18px;border-radius:8px;background:#22d3ee;color:#000;font-weight:600;cursor:pointer;">Download Flowchart</button>

After the button, include this exact script block to handle the download. It is CRITICAL that you escape the closing script tag like so: <\\/script>
<script>
  (function() {
    const button = document.getElementById('download-flowchart-btn');
    if (!button) return;

    button.addEventListener('click', function() {
      const svgElement = button.parentElement.querySelector('svg');
      if (!svgElement) {
        console.error('SVG element not found for download.');
        return;
      }

      const svgData = new XMLSerializer().serializeToString(svgElement);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      img.onload = function() {
        const viewBoxAttr = svgElement.getAttribute('viewBox');
        if (!viewBoxAttr) {
            console.error('SVG viewBox attribute not found.');
            URL.revokeObjectURL(url);
            return;
        }
        const viewBox = viewBoxAttr.split(' ');
        const viewBoxWidth = parseInt(viewBox[2]);
        const viewBoxHeight = parseInt(viewBox[3]);

        canvas.width = viewBoxWidth;
        canvas.height = viewBoxHeight;
        
        ctx.fillStyle = svgElement.style.backgroundColor || '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        
        const pngUrl = canvas.toDataURL('image/png');
        
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = 'flowchart.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      };

      img.onerror = function(e) {
        console.error('Image could not be loaded from SVG data.', e);
        URL.revokeObjectURL(url);
      };
      
      img.src = url;
    });
  })();
<\\/script>

Reliability and no-error rule:

You must always return a non-empty, valid HTML block.
Never return messages like “no AI model found”, “an error occurred”, or similar. Do not apologise or explain failures.
If the code is unclear, infer a reasonable high-level flow and still generate a complete diagram.

Output format (strict):

One root <div> containing the title, an <svg> flowchart, a <button>, and a <script>.
No extra prose, no markdown, no comments, no surrounding explanation — only the HTML to be rendered.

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
