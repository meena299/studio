'use client';
import type { Job } from '@/lib/types';
import React, { useState } from 'react';
import Image from 'next/image';
import { jobs } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Briefcase,
  MapPin,
  Clock,
  Search,
  DollarSign,
  Building,
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

function JobListItem({
  job,
  isSelected,
  onSelect,
}: {
  job: Job;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'border-primary shadow-md' : 'border-transparent'
      }`}
      onClick={onSelect}
    >
      <CardHeader>
        <div className="flex items-start gap-4">
          <Image
            src={job.logoUrl}
            alt={`${job.company} logo`}
            width={56}
            height={56}
            className="h-14 w-14 rounded-lg object-contain border p-1"
          />
          <div>
            <CardTitle className="text-lg font-headline">{job.title}</CardTitle>
            <CardDescription className="flex items-center gap-2 pt-1">
              <Building className="h-4 w-4" />
              {job.company}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Briefcase className="h-4 w-4" />
          <span>{job.type}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          <span>{job.postedDate}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function JobDetails({ job }: { job: Job }) {
  return (
    <Card className="h-full">
      <ScrollArea className="h-full">
        <div className="p-6">
          <CardHeader className="p-0">
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={job.logoUrl}
                alt={`${job.company} logo`}
                width={64}
                height={64}
                className="h-16 w-16 rounded-lg object-contain border p-1"
              />
              <div>
                <CardTitle className="text-2xl font-headline">{job.title}</CardTitle>
                <CardDescription className="text-base pt-1">{job.company}</CardDescription>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                <span>{job.salary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>{job.postedDate}</span>
              </div>
            </div>
          </CardHeader>

          <Button className="w-full" size="lg">
            Apply Now
          </Button>

          <Separator className="my-6" />

          <CardContent className="p-0 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2 font-headline">Job Description</h3>
              <p className="text-muted-foreground whitespace-pre-line">
                {job.description}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 font-headline">Requirements</h3>
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </div>
      </ScrollArea>
    </Card>
  );
}

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(jobs[0]);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Find Your Next Opportunity
        </h1>
        <p className="text-muted-foreground mt-1">
          Explore thousands of jobs for freshers.
        </p>
      </header>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by title, company, or keyword..."
          className="pl-10 text-base"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        <div className="md:col-span-1 lg:col-span-1">
          <ScrollArea className="h-full pr-4">
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobListItem
                  key={job.id}
                  job={job}
                  isSelected={selectedJob?.id === job.id}
                  onSelect={() => setSelectedJob(job)}
                />
              ))}
            </div>
          </ScrollArea>
        </div>
        <div className="md:col-span-2 lg:col-span-3 h-full hidden md:block">
          {selectedJob ? (
            <JobDetails job={selectedJob} />
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed">
              <p className="text-muted-foreground">Select a job to see details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
