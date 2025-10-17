'use server';
/**
 * @fileOverview An AI agent that compares a fresher's skills to the requirements listed in a job description.
 *
 * - skillMatcherJobPrioritization - A function that handles the skill matching process.
 * - SkillMatcherJobPrioritizationInput - The input type for the skillMatcherJobPrioritization function.
 * - SkillMatcherJobPrioritizationOutput - The return type for the skillMatcherJobPrioritization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillMatcherJobPrioritizationInputSchema = z.object({
  jobDescription: z.string().describe('The full text description of the job.'),
  userSkills: z.string().describe('A list of skills the user possesses, separated by commas.'),
});
export type SkillMatcherJobPrioritizationInput = z.infer<typeof SkillMatcherJobPrioritizationInputSchema>;

const SkillMatcherJobPrioritizationOutputSchema = z.object({
  jobAlignmentScore: z.number().describe('A numerical score (0-100) representing how well the user skills align with the job requirements.'),
  missingSkills: z.string().describe('A comma-separated list of skills mentioned in the job description that the user does not possess.'),
  priorityReasoning: z.string().describe('Explanation of why the user should prioritize this job or not, based on their skills and the job requirements.'),
});
export type SkillMatcherJobPrioritizationOutput = z.infer<typeof SkillMatcherJobPrioritizationOutputSchema>;

export async function skillMatcherJobPrioritization(input: SkillMatcherJobPrioritizationInput): Promise<SkillMatcherJobPrioritizationOutput> {
  return skillMatcherJobPrioritizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillMatcherJobPrioritizationPrompt',
  input: {schema: SkillMatcherJobPrioritizationInputSchema},
  output: {schema: SkillMatcherJobPrioritizationOutputSchema},
  prompt: `You are a career advisor helping freshers prioritize job applications based on their skills.

You will receive a job description and a list of the user's skills.

Your task is to:
1.  Assess how well the user's skills align with the job requirements and assign a jobAlignmentScore between 0 and 100.
2.  Identify any missing skills that are mentioned in the job description but not present in the user's skill list.
3.  Provide a priorityReasoning explaining why the user should prioritize this job or not, based on the alignment score and missing skills.

Job Description: {{{jobDescription}}}
User Skills: {{{userSkills}}}

{{#if userSkills}}
User Skills:
{{#each (split userSkills ",")}} - {{{this}}}
{{/each}}
{{else}} No skills listed.{{/if}}


Output in the following JSON format:
{
  "jobAlignmentScore": number,
  "missingSkills": string,
  "priorityReasoning": string
}
`,
});

const skillMatcherJobPrioritizationFlow = ai.defineFlow(
  {
    name: 'skillMatcherJobPrioritizationFlow',
    inputSchema: SkillMatcherJobPrioritizationInputSchema,
    outputSchema: SkillMatcherJobPrioritizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
