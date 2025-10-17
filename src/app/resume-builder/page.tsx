import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { resumeTemplates } from '@/lib/data';
import { FileText, Download } from 'lucide-react';

export default function ResumeBuilderPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <header className="text-center mb-8">
        <FileText className="mx-auto h-12 w-12 text-primary mb-2" />
        <h1 className="text-3xl font-bold tracking-tight font-headline">Resume Builder</h1>
        <p className="text-muted-foreground mt-1">
          Create a professional resume that stands out.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resumeTemplates.map((template) => (
          <Card key={template.id} className="flex flex-col overflow-hidden">
            <CardHeader>
              <CardTitle className='font-headline'>{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center p-0">
              <div className="aspect-[3/4] w-full bg-muted overflow-hidden">
                <Image
                  src={template.imageUrl}
                  alt={template.name}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover object-top"
                  data-ai-hint="resume template"
                />
              </div>
            </CardContent>
            <CardFooter className="p-4 bg-background/80">
              <Button className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Use Template
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
