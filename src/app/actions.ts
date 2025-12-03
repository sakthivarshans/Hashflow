
'use server';

import { explainCodeLogic } from '@/ai/flows/explain-code-logic';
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
    const result = await explainCodeLogic({ code });
    return { explanation: result.explanation, error: null };
  } catch (error) {
    console.error('Error analyzing code:', error);
    return { error: 'An unexpected error occurred. Please try again.', explanation: null };
  }
}
