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
      containerRef.current.innerHTML = ''; // Clear previous content
      const template = document.createElement('template');
      template.innerHTML = flowchartHtml;
      const content = template.content.cloneNode(true);
      
      const scriptElement = content.querySelector('script');
      if(scriptElement) {
        const newScript = document.createElement('script');
        newScript.textContent = scriptElement.textContent;
        content.appendChild(newScript);
        scriptElement.remove();
      }

      containerRef.current.appendChild(content);
    }
  }, [flowchartHtml]);


  return (
    <Card className="h-80 md:h-96 w-full bg-background/70 p-4 overflow-auto flex items-center justify-center">
        <div className="h-full w-full">
            {isLoading ? (
                <LoadingMessage />
            ) : flowchartHtml ? (
                <div 
                  ref={containerRef}
                  className="w-full h-full flex items-center justify-center"
                />
            ) : (
                <Placeholder />
            )}
        </div>
    </Card>
  );
}
