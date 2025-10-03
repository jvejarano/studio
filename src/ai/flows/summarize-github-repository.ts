'use server';
/**
 * @fileOverview Summarizes a GitHub repository's purpose.
 *
 * - summarizeGithubRepository - A function that summarizes the GitHub repository.
 * - SummarizeGithubRepositoryInput - The input type for the summarizeGithubRepository function.
 * - SummarizeGithubRepositoryOutput - The return type for the summarizeGithubRepository function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeGithubRepositoryInputSchema = z.object({
  repoUrl: z
    .string()
    .describe(
      'The URL of the GitHub repository to summarize, e.g., https://github.com/example/example-repo.'
    ),
});
export type SummarizeGithubRepositoryInput = z.infer<
  typeof SummarizeGithubRepositoryInputSchema
>;

const SummarizeGithubRepositoryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the repository.'),
});
export type SummarizeGithubRepositoryOutput = z.infer<
  typeof SummarizeGithubRepositoryOutputSchema
>;

export async function summarizeGithubRepository(
  input: SummarizeGithubRepositoryInput
): Promise<SummarizeGithubRepositoryOutput> {
  return summarizeGithubRepositoryFlow(input);
}

const getRepoDescription = ai.defineTool({
  name: 'getRepoDescription',
  description: 'Fetches the description of a GitHub repository given its URL.',
  inputSchema: z.object({
    repoUrl: z
      .string()
      .describe(
        'The URL of the GitHub repository, e.g., https://github.com/example/example-repo.'
      ),
  }),
  outputSchema: z.string(),
},
async (input) => {
  const repoUrl = input.repoUrl;
  try {
    const apiUrl = repoUrl.replace(
      'github.com', 'api.github.com/repos'
    );
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.description || 'No description available.';
  } catch (error) {
    console.error('Error fetching repository description:', error);
    return 'Failed to fetch repository description.';
  }
});

const prompt = ai.definePrompt({
  name: 'summarizeGithubRepositoryPrompt',
  tools: [getRepoDescription],
  input: {schema: SummarizeGithubRepositoryInputSchema},
  output: {schema: SummarizeGithubRepositoryOutputSchema},
  prompt: `You are a software developer who specializes in understanding Github repositories.

  Summarize the Github repository based on its description using the getRepoDescription tool.

  Github Repository URL: {{{repoUrl}}}
  Summary:`, 
});

const summarizeGithubRepositoryFlow = ai.defineFlow(
  {
    name: 'summarizeGithubRepositoryFlow',
    inputSchema: SummarizeGithubRepositoryInputSchema,
    outputSchema: SummarizeGithubRepositoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
