import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { interviewQuestions } from '@/lib/data';
import { GraduationCap, BrainCircuit } from 'lucide-react';

export default function InterviewPrepPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center mb-8">
        <GraduationCap className="mx-auto h-12 w-12 text-primary mb-2" />
        <h1 className="text-3xl font-bold tracking-tight font-headline">Interview Prep</h1>
        <p className="text-muted-foreground mt-1">
          Ace your next interview with our curated question library.
        </p>
      </header>

      <div className="space-y-6">
        {interviewQuestions.map((category, index) => (
          <div key={index}>
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2 font-headline">
              <BrainCircuit className="h-6 w-6 text-accent" />
              {category.category}
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {category.questions.map((q) => (
                <AccordionItem value={q.id} key={q.id}>
                  <AccordionTrigger className="text-left font-semibold">
                    {q.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground whitespace-pre-line">
                    {q.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
