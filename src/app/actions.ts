
'use server';

import { explainCodeLogic } from '@/ai/flows/explain-code-logic';
import { detectCodeLogic } from '@/ai/flows/detect-code-logic';
import { detectLanguage } from '@/ai/flows/detect-language';
import { z } from 'zod';

const codeSchema = z.object({
  code: z.string().min(10, 'Code must be at least 10 characters long.'),
});

export async function explainCodeAction(prevState: any, formData: FormData) {
  const code = formData.get('code') as string;

  const validatedFields = codeSchema.safeParse({ code });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.code?.join(', '),
    };
  }

  try {
    const [explanationResult, logicResult, languageResult] = await Promise.all([
      explainCodeLogic({ code }),
      detectCodeLogic({ code }),
      detectLanguage({ code }),
    ]);
    
    return { 
      explanation: explanationResult.explanation, 
      logicName: logicResult.logicName,
      language: languageResult.language,
      error: null 
    };
  } catch (error) {
    console.error('Error analyzing code:', error);
    return { 
        error: 'An unexpected error occurred. Please try again.', 
        explanation: null,
        logicName: null,
        language: null
    };
  }
}
