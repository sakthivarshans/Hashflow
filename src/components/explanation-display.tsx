import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import LogicNameDisplay from './logic-name-display';

interface ExplanationDisplayProps {
  explanation: string | null;
  logicName: string | null;
  isLoading: boolean;
}

const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-8 w-1/2 mb-4" />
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

export default function ExplanationDisplay({ explanation, logicName, isLoading }: ExplanationDisplayProps) {
  return (
    <Card className="h-80 md:h-96 w-full bg-background/70 p-4 overflow-y-auto">
        <div className="h-full">
            {isLoading ? (
                <LoadingSkeleton />
            ) : explanation ? (
                <>
                  {logicName && <LogicNameDisplay logicName={logicName} />}
                  <div 
                    className="prose prose-sm dark:prose-invert text-left text-muted-foreground [&_h3]:text-primary [&_h3]:font-semibold [&_h3]:text-base [&_h3]:mb-2 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1"
                    dangerouslySetInnerHTML={{ __html: explanation }} 
                  />
                </>
            ) : (
                <Placeholder />
            )}
        </div>
    </Card>
  );
}
