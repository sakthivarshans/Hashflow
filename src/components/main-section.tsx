'use client';

import { useEffect, useRef, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Wand2, X, Bot, FileCode, Workflow } from 'lucide-react';
import { explainCodeAction, generateFlowchartAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import ExplanationDisplay from '@/components/explanation-display';
import FlowchartDisplay from './flowchart-display';

function AnalyzeButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      name="intent"
      value="explain"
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

function FlowchartButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      name="intent"
      value="flowchart"
      variant="outline"
      disabled={pending}
      className="rounded-full"
    >
      {pending ? (
        <>
          <Bot className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Workflow className="mr-2 h-4 w-4" />
          Generate Flowchart
        </>
      )}
    </Button>
  );
}


export default function MainSection() {
  const initialState = { explanation: null, logicName: null, language: null, flowchart: null, error: null };
  
  const [explainState, explainFormAction] = useActionState(explainCodeAction, initialState);
  const [flowchartState, flowchartFormAction] = useActionState(generateFlowchartAction, { ...initialState, ...explainState });

  const [code, setCode] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('explanation');

  const { pending, data } = useFormStatus();
  const intent = data?.get('intent');

  const state = intent === 'flowchart' ? flowchartState : explainState;

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  useEffect(() => {
    if (state?.flowchart) {
      setActiveTab('flowchart');
    }
    if (state?.explanation) {
      setActiveTab('explanation');
    }
  }, [state]);

  const handleClear = () => {
    setCode('');
    explainState.explanation = null;
    explainState.logicName = null;
    explainState.language = null;
    explainState.flowchart = null;
    explainState.error = null;
    flowchartState.flowchart = null;
    flowchartState.error = null;
    formRef.current?.reset();
    setActiveTab('explanation');
  };
  
  const formAction = (formData: FormData) => {
    const intent = (formData.get('intent') as string) || 'explain';
    if (intent === 'flowchart') {
      flowchartFormAction(formData);
    } else {
      explainFormAction(formData);
    }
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
        Paste your code, and HashFlow.AI will analyze the logic, highlight the main concepts, and explain what it actually does in simple language or as a flowchart.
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
              </div>

              <div className="flex flex-col gap-2">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="explanation">
                      <Bot className="w-4 h-4 mr-2" />
                      Explanation
                    </TabsTrigger>
                    <TabsTrigger value="flowchart">
                      <Workflow className="w-4 h-4 mr-2" />
                      Flowchart
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="explanation">
                    <ExplanationDisplay
                      explanation={state.explanation}
                      logicName={state.logicName}
                      language={state.language}
                      isLoading={pending && intent !== 'flowchart'}
                    />
                  </TabsContent>
                  <TabsContent value="flowchart">
                    <FlowchartDisplay
                      flowchartHtml={state.flowchart}
                      isLoading={pending && intent === 'flowchart'}
                    />
                  </TabsContent>
                </Tabs>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-4 mt-6">
              <AnalyzeButton />
              <FlowchartButton />
              <Button type="button" variant="outline" onClick={handleClear} className="rounded-full">
                <X className="mr-2 h-4 w-4" />
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
