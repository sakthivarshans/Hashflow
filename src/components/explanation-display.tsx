import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface ExplanationDisplayProps {
  explanation: string | null;
  isLoading: boolean;
}

const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <div className="pt-4 space-y-4">
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
);

const Placeholder = () => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <p className="text-sm text-muted-foreground">
      Your explanation will appear here after you click "Analyze Code".
    </p>
  </div>
);

export default function ExplanationDisplay({ explanation, isLoading }: ExplanationDisplayProps) {
  const renderExplanation = (text: string) => {
    const parts = text.split(/\n{2,}(?=High-level Summary|Inputs & Outputs|Step-by-step Logic|Key Concepts \/ Patterns|Edge Cases & Potential Issues)/g).filter(part => part.trim());

    if (parts.length === 0) {
        return <p className="whitespace-pre-wrap text-sm text-muted-foreground">{text}</p>;
    }
    
    return parts.map((part, index) => {
      const firstNewlineIndex = part.indexOf('\n');
      if (firstNewlineIndex === -1) {
        return <p key={index} className="whitespace-pre-wrap text-sm text-muted-foreground">{part}</p>;
      }
      
      const title = part.substring(0, firstNewlineIndex).trim();
      const content = part.substring(firstNewlineIndex + 1).trim();

      return (
        <div key={index} className="mb-4 last:mb-0">
          <h3 className="font-semibold text-base mb-2 text-primary">{title}</h3>
          <div className="text-sm text-muted-foreground whitespace-pre-wrap" style={{ lineHeight: '1.7' }}>
            {content}
          </div>
        </div>
      );
    });
  };
  
  return (
    <Card className="h-80 md:h-96 w-full bg-background/70 p-4 overflow-y-auto">
        <div className="h-full">
            {isLoading ? (
                <LoadingSkeleton />
            ) : explanation ? (
                renderExplanation(explanation)
            ) : (
                <Placeholder />
            )}
        </div>
    </Card>
  );
}
