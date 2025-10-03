'use server';

import { summarizeGithubRepository, type SummarizeGithubRepositoryInput } from '@/ai/flows/summarize-github-repository';
import { z } from 'zod';

const inputSchema = z.object({
  repoUrl: z.string().url(),
});

type SummaryResponse = 
  | { success: true; summary: string }
  | { success: false; error: string };

export async function getRepoSummary(
  data: SummarizeGithubRepositoryInput
): Promise<SummaryResponse> {
  const validation = inputSchema.safeParse(data);
  
  if (!validation.success) {
    return { success: false, error: 'La URL proporcionada no es válida.' };
  }
  
  try {
    const result = await summarizeGithubRepository(validation.data);
    if (!result.summary || result.summary.trim() === '') {
        return { success: false, error: 'No se pudo generar un resumen. El repositorio podría no tener descripción o ser inaccesible.' };
    }
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error in summarizeGithubRepository flow:', error);
    return { success: false, error: 'Ocurrió un error al intentar resumir el repositorio. Por favor, verifica la URL e inténtalo de nuevo.' };
  }
}
