import { Card } from '@/components/ui/card';
import LogicNameDisplay from './logic-name-display';

interface ExplanationDisplayProps {
  explanation: string | null;
  logicName: string | null;
  isLoading: boolean;
}

const LoadingMessage = () => (
    <div className="flex items-center justify-center h-full">
        <div style={{color: '#6ee7ff', fontSize: '18px', fontWeight: 600, textAlign: 'center', marginTop: '20px'}}>
            ⏳ Please wait… I'm analyzing the code logic.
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
                <LoadingMessage />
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
