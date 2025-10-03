"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getRepoSummary } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Wand2, Terminal } from 'lucide-react';

const formSchema = z.object({
  repoUrl: z.string().url({ message: 'Por favor, introduce una URL de GitHub válida.' }).refine(
    (url) => url.startsWith('https://github.com/'),
    { message: 'La URL debe ser de un repositorio de GitHub (https://github.com/...).' }
  ),
});

type FormValues = z.infer<typeof formSchema>;

type SummaryResult = {
  summary?: string;
  error?: string;
};

export default function GithubSummarizer() {
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      repoUrl: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    const response = await getRepoSummary(data);
    if (response.success) {
      setResult({ summary: response.summary });
    } else {
      setResult({ error: response.error });
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="repoUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL del Repositorio de GitHub</FormLabel>
                <FormControl>
                  <Input placeholder="https://github.com/jorgevejarano/api-grafico" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generando...
                </>
            ) : (
                <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generar Resumen
                </>
            )}
          </Button>
        </form>
      </Form>
      
      {isLoading && (
        <div className="space-y-4 pt-4">
            <Skeleton className="h-6 w-1/4" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        </div>
      )}

      {result && (
        <div className="pt-4">
          {result.summary && (
            <Alert>
              <Wand2 className="h-4 w-4" />
              <AlertTitle>Resumen del Repositorio</AlertTitle>
              <AlertDescription>
                <p className="prose prose-sm dark:prose-invert max-w-none">{result.summary}</p>
              </AlertDescription>
            </Alert>
          )}
          {result.error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {result.error}
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  );
}
