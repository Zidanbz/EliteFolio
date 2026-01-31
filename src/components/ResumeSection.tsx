
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, GraduationCap, Code2, PenTool } from 'lucide-react';

export function ResumeSection() {
  return (
    <section id="resume" className="py-24 px-6 max-w-5xl mx-auto overflow-hidden">
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-4">
          Experience & <span className="text-primary italic">Journey</span>
        </h2>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-muted-foreground text-lg">My professional path and academic milestones so far.</p>
          <Button variant="link" className="text-primary p-0 h-auto group font-bold">
            Download Full Resume <Download className="ml-2 h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
          </Button>
        </div>
      </div>

      <div className="relative">
        {/* Timeline Central Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent hidden md:block" />

        <div className="space-y-24 relative">
          
          {/* Item 1 - Left */}
          <div className="grid md:grid-cols-2 gap-8 items-center relative">
            <div className="glass-morphism p-8 rounded-3xl border-white/5 text-left relative group hover:border-primary/20 transition-all">
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-4 block">2023 - Present</span>
              <h4 className="text-2xl font-bold text-white mb-1">Frontend Engineer Intern</h4>
              <p className="text-muted-foreground font-medium mb-6">Tokopedia</p>
              <ul className="space-y-3 text-sm text-muted-foreground/80 leading-relaxed">
                <li>• Developed key components for the merchant dashboard using React & TypeScript.</li>
                <li>• Collaborated with UX team to improve accessibility scores by 25%.</li>
                <li>• Optimized load times for the main product listing page.</li>
              </ul>
            </div>
            <div className="hidden md:block" />
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 hidden md:block" />
          </div>

          {/* Item 2 - Right */}
          <div className="grid md:grid-cols-2 gap-8 items-center relative">
            <div className="hidden md:block" />
            <div className="glass-morphism p-8 rounded-3xl border-white/5 text-left relative group hover:border-secondary/20 transition-all">
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-all">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary mb-4 block">2020 - 2024</span>
              <h4 className="text-2xl font-bold text-white mb-1">Computer Science</h4>
              <p className="text-muted-foreground font-medium mb-6">University of Indonesia</p>
              <p className="text-sm text-muted-foreground/80 mb-4">Specializing in Software Engineering and Human-Computer Interaction.</p>
              <p className="text-sm font-bold text-white mb-4 italic">GPA: 3.89/4.00</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] bg-white/5 px-2 py-1 rounded-full border border-white/10">Head of UI/UX Club</span>
                <span className="text-[10px] bg-white/5 px-2 py-1 rounded-full border border-white/10">Hackathon Winner '22</span>
              </div>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background z-10 hidden md:block" />
          </div>

          {/* Item 3 - Left */}
          <div className="grid md:grid-cols-2 gap-8 items-center relative">
            <div className="glass-morphism p-8 rounded-3xl border-white/5 text-left relative group hover:border-primary/20 transition-all">
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <PenTool className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-4 block">2022 - 2023</span>
              <h4 className="text-2xl font-bold text-white mb-1">UI/UX Designer Freelance</h4>
              <p className="text-muted-foreground font-medium mb-6">Upwork & Self-Employed</p>
              <ul className="space-y-3 text-sm text-muted-foreground/80 leading-relaxed">
                <li>• Designed mobile app interfaces for 5+ international startup clients.</li>
                <li>• Created comprehensive design systems in Figma.</li>
                <li>• Delivered high-fidelity prototypes for stakeholder presentations.</li>
              </ul>
            </div>
            <div className="hidden md:block" />
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 hidden md:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
