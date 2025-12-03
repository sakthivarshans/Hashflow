'use client';

import { useEffect, useRef, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Wand2, X, Bot, FileCode } from 'lucide-react';
import { explainCodeAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import ExplanationDisplay from '@/components/explanation-display';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="rounded-full font-bold shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
    >
      {pending ? (
        <>
          <Bot className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Analyze Code
        </>
      )}
    </Button>
  );
}

export default function MainSection() {
  const initialState = { explanation: null, logicName: null, language: null, error: null };
  const [state, formAction] = useActionState(explainCodeAction, initialState);
  const [code, setCode] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const { pending } = useFormStatus();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  const handleClear = () => {
    setCode('');
    // @ts-ignore
    state.explanation = null;
    // @ts-ignore
    state.logicName = null;
    // @ts-ignore
    state.language = null;
    // @ts-ignore
    state.error = null;
    formRef.current?.reset();
  };

  return (
    <div className="flex flex-col items-center text-center">
      <Badge variant="outline" className="mb-4 border-primary/50 text-primary bg-primary/10">
        Smarter Code Understanding
      </Badge>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
        Trust AI to explain any piece of code
      </h1>
      <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg mb-8">
        Paste your code, and HashFlow.AI will analyze the logic, highlight the main concepts, and explain what it actually does in simple language.
      </p>

      <form ref={formRef} action={formAction} className="w-full max-w-5xl">
        <Card className="bg-card/50 backdrop-blur-lg border border-border/30 shadow-2xl shadow-black/20">
          <CardContent className="p-4 md:p-6">
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="code-input" className="text-left text-sm font-medium text-muted-foreground flex items-center">
                  <FileCode className="w-4 h-4 mr-2" />
                  Paste your code here
                </label>
                <Textarea
                  id="code-input"
                  name="code"
                  placeholder="// Paste any function, script, or program…"
                  className="h-80 md:h-96 bg-background/70 font-code text-sm resize-none focus:ring-2 focus:ring-primary"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground text-left mt-1">
                  Phase 1: We detect the language and explain the logic. Flowchart generation is coming soon.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-left text-sm font-medium text-muted-foreground flex items-center">
                  <Bot className="w-4 h-4 mr-2" />
                  What your code does
                </label>
                <ExplanationDisplay
                  explanation={state.explanation}
                  logicName={state.logicName}
                  language={state.language}
                  isLoading={pending}
                />
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-4 mt-6">
              <SubmitButton />
              <Button type="button" variant="outline" onClick={handleClear} className="rounded-full">
                <X className="mr-2 h-4 w-4" />
                Clear
              </Button>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button type="button" variant="outline" disabled className="rounded-full">
                      Generate Flowchart
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Flowchart generation coming in Phase 2</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
