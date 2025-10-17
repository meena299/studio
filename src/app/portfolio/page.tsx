import Image from 'next/image';
import { portfolioData } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Link as LinkIcon,
  Briefcase,
  GraduationCap,
  Award,
  Trophy
} from 'lucide-react';

export default function PortfolioPage() {
  const {
    name,
    title,
    avatarUrl,
    contact,
    summary,
    education,
    projects,
    achievements,
    certificates,
  } = portfolioData;

  const contactInfo = [
    { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, text: contact.phone, href: `tel:${contact.phone}` },
    { icon: Linkedin, text: contact.linkedin, href: `https://${contact.linkedin}` },
    { icon: Github, text: contact.github, href: `https://${contact.github}` },
    { icon: LinkIcon, text: contact.website, href: `https://${contact.website}` },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Section */}
      <Card>
        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
          <Image
            src={avatarUrl}
            alt={name}
            width={128}
            height={128}
            className="rounded-full border-4 border-primary shadow-lg"
            data-ai-hint="portrait person"
          />
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold font-headline">{name}</h1>
            <p className="text-xl text-primary font-semibold">{title}</p>
            <Separator className="my-4" />
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
              {contactInfo.map(({ icon: Icon, text, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  {text}
                </a>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* About Me */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">About Me</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground whitespace-pre-line">{summary}</p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Education */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><GraduationCap className='text-primary'/> Education</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {education.map((edu, i) => (
              <div key={i}>
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-muted-foreground">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.period}</p>
                <p className="text-sm mt-1">{edu.details}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Briefcase className='text-primary'/> Projects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {projects.map((proj, i) => (
              <div key={i}>
                <h3 className="font-semibold">{proj.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{proj.description}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.technologies.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Trophy className='text-primary'/> Achievements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {achievements.map((ach, i) => (
              <div key={i}>
                <h3 className="font-semibold">{ach.title} - <span className="text-muted-foreground font-normal">{ach.year}</span></h3>
                <p className="text-sm text-muted-foreground">{ach.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Certificates */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Award className='text-primary'/> Certificates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {certificates.map((cert, i) => (
              <div key={i}>
                <h3 className="font-semibold">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">{cert.issuer} - {cert.year}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
