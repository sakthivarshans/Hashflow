'use client';
import { Card } from '@/components/ui/card';
import { useEffect, useRef } from 'react';

interface FlowchartDisplayProps {
  flowchartHtml: string | null;
  isLoading: boolean;
}

const LoadingMessage = () => (
    <div className="flex items-center justify-center h-full">
        <div style={{color: '#6ee7ff', fontSize: '18px', fontWeight: 600, textAlign: 'center', marginTop: '20px'}}>
            ⏳ Please wait… I'm generating the flowchart.
        </div>
    </div>
);

const Placeholder = () => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <p className="text-sm text-muted-foreground">
      Your flowchart will appear here after you click "Generate Flowchart".
    </p>
  </div>
);

export default function FlowchartDisplay({ flowchartHtml, isLoading }: FlowchartDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (flowchartHtml && containerRef.current) {
      const container = containerRef.current;
      container.innerHTML = ''; // Clear previous content

      // Create a temporary div to parse the incoming HTML
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = flowchartHtml;

      // Find the script tag and extract its content
      const scriptElement = tempDiv.querySelector('script');
      const scriptContent = scriptElement?.textContent;
      
      // Remove the original script from the content to be injected
      scriptElement?.remove();

      // Append the HTML (SVG and button) to the container
      while (tempDiv.firstChild) {
        container.appendChild(tempDiv.firstChild);
      }
      
      // If there was a script, create a new script element and append it
      // This is the standard way to make scripts execute when added via innerHTML
      if (scriptContent) {
        const newScript = document.createElement('script');
        newScript.textContent = scriptContent;
        container.appendChild(newScript);
      }
    }
  }, [flowchartHtml]);


  return (
    <Card className="h-80 md:h-96 w-full bg-background/70 p-4 overflow-auto flex items-center justify-center">
        <div ref={containerRef} className="h-full w-full">
            {isLoading ? (
                <LoadingMessage />
            ) : !flowchartHtml ? (
                <Placeholder />
            ) : null}
        </div>
    </Card>
  );
}
