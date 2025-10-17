'use client';
import { useState } from 'react';
import { skillMatcherJobPrioritization, SkillMatcherJobPrioritizationOutput } from '@/ai/flows/skill-matcher-job-prioritization';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Loader2, BarChart, AlertTriangle, BookOpen } from 'lucide-react';
import { Gauge } from '@/components/ui/gauge';

const formSchema = z.object({
  userSkills: z.string().min(2, {
    message: "Please enter at least one skill.",
  }).describe('A list of skills the user possesses, separated by commas.'),
  jobDescription: z.string().min(50, {
    message: "Job description must be at least 50 characters.",
  }).describe('The full text description of the job.'),
});

export default function SkillMatcherPage() {
  const [result, setResult] = useState<SkillMatcherJobPrioritizationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userSkills: "",
      jobDescription: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const aiResult = await skillMatcherJobPrioritization(values);
      setResult(aiResult);
    } catch (e) {
      console.error(e);
      setError("An error occurred while analyzing the job description. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center mb-8">
        <Lightbulb className="mx-auto h-12 w-12 text-primary mb-2" />
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Skill Matcher</h1>
        <p className="text-muted-foreground mt-1">
          See how your skills stack up against a job description.
        </p>
      </header>

      <Card className="mb-8">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="userSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Your Skills</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., JavaScript, React, Node.js, Python, SQL"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Enter your skills, separated by commas.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jobDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Job Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste the full job description here..."
                        className="min-h-[200px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Match'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive bg-destructive/10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                    <AlertTriangle/> Analysis Failed
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p>{error}</p>
            </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-center">Analysis Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="col-span-3 md:col-span-1 flex flex-col items-center justify-center p-6">
                 <h3 className="text-lg font-semibold mb-4 font-headline flex items-center gap-2"><BarChart className="h-5 w-5"/>Alignment Score</h3>
                <Gauge value={result.jobAlignmentScore} />
              </Card>
              <div className="col-span-3 md:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold font-headline flex items-center gap-2"><BookOpen className="h-5 w-5"/>Priority Reasoning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{result.priorityReasoning}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold font-headline flex items-center gap-2"><AlertTriangle className="h-5 w-5"/>Missing Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {result.missingSkills.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                        {result.missingSkills.split(',').map((skill, index) => (
                            <Badge key={index} variant="secondary">{skill.trim()}</Badge>
                        ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground">No missing skills identified. Great match!</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
