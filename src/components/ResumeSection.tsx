
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Briefcase, 
  GraduationCap, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Github, 
  Linkedin, 
  Twitter,
  Code2,
  Languages
} from 'lucide-react';

export function ResumeSection() {
  return (
    <section id="resume" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-12">
        
        {/* Left Sidebar - Profile Information */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-morphism p-8 rounded-3xl border-white/10 sticky top-32">
            <div className="mb-8">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-3xl font-bold text-primary-foreground mb-6 shadow-xl shadow-primary/20">
                AM
              </div>
              <h2 className="text-4xl font-headline font-bold text-white mb-2">Alex Morgan</h2>
              <p className="text-primary font-medium text-lg mb-6">Senior Product Designer</p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Passionate about crafting intuitive digital experiences that merge functionality with premium aesthetics. Over 6 years of experience transforming complex problems into elegant interface solutions.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>alex.morgan@design.co</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Globe className="h-4 w-4 text-primary" />
                <span>alexmorgan.design</span>
              </div>
            </div>

            <div className="flex gap-3 mb-8">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all">
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>

            <Button className="w-full h-14 bg-primary text-primary-foreground font-bold text-lg rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              <Download className="mr-2 h-5 w-5" /> Download PDF
            </Button>
          </div>
        </div>

        {/* Right Content - Experience & Education */}
        <div className="lg:col-span-8 space-y-16">
          
          {/* Experience Section */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-3xl font-headline font-bold text-white uppercase tracking-tight">Experience</h3>
            </div>

            <div className="space-y-12 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/5">
              {[
                {
                  title: 'Senior Product Designer',
                  company: 'TechFlow Systems',
                  date: '2021 — Present',
                  desc: [
                    'Led the redesign of the core enterprise dashboard, resulting in a 40% increase in user efficiency.',
                    'Managed a team of 4 junior designers, conducting weekly critiques and mentoring sessions.',
                    'Established a comprehensive design system in Figma, reducing development handoff time by 25%.'
                  ]
                },
                {
                  title: 'UI/UX Designer',
                  company: 'Creative Pulse Agency',
                  date: '2019 — 2021',
                  desc: [
                    'Collaborated with cross-functional teams to deliver web and mobile applications for fintech clients.',
                    'Conducted user research and usability testing to validate design concepts before development.',
                    'Created high-fidelity prototypes using Framer for stakeholder presentations.'
                  ]
                },
                {
                  title: 'Junior Designer',
                  company: 'Studio Alpha',
                  date: '2018 — 2019',
                  desc: [
                    'Assisted senior designers in creating visual assets for marketing campaigns.',
                    'Developed responsive landing pages using HTML/CSS and basic JavaScript.'
                  ]
                }
              ].map((job, i) => (
                <div key={i} className="relative pl-12 group">
                  <div className="absolute left-0 top-1.5 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h4 className="text-xl font-bold text-white">{job.title}</h4>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                      {job.date}
                    </span>
                  </div>
                  <p className="text-primary font-medium mb-4">{job.company}</p>
                  <ul className="space-y-2">
                    {job.desc.map((item, j) => (
                      <li key={j} className="text-muted-foreground text-sm flex gap-3">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="text-3xl font-headline font-bold text-white uppercase tracking-tight">Education</h3>
            </div>

            <div className="space-y-12 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/5">
              {[
                {
                  degree: 'Master of Interaction Design',
                  school: 'Design Institute of California',
                  date: '2016 — 2018',
                  desc: 'Specialized in Human-Computer Interaction (HCI) and accessible design patterns.'
                },
                {
                  degree: 'Bachelor of Arts, Graphic Design',
                  school: 'University of Arts London',
                  date: '2012 — 2016',
                  desc: 'Core focus on typography, color theory, and visual communication.'
                }
              ].map((edu, i) => (
                <div key={i} className="relative pl-12 group">
                  <div className="absolute left-0 top-1.5 w-10 h-10 rounded-full bg-background border-2 border-secondary/50 flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                      {edu.date}
                    </span>
                  </div>
                  <p className="text-secondary font-medium mb-2">{edu.school}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{edu.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Languages Grid */}
          <div className="grid md:grid-cols-2 gap-12 pt-8">
            {/* Technical Skills */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Code2 className="h-5 w-5 text-primary" />
                <h4 className="text-xl font-bold text-white">Technical Skills</h4>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  'Figma', 'Adobe XD', 'Framer', 'Protopie', 
                  'HTML5 & CSS3', 'Tailwind CSS', 'Webflow', 
                  'Design Systems', 'User Research'
                ].map((skill, i) => (
                  <Badge key={i} variant="outline" className="bg-white/5 border-white/10 text-muted-foreground px-4 py-1.5 rounded-xl hover:text-white hover:border-primary/50 transition-all cursor-default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Languages className="h-5 w-5 text-secondary" />
                <h4 className="text-xl font-bold text-white">Languages</h4>
              </div>
              <div className="space-y-6">
                {[
                  { lang: 'English', level: 'Native', value: 100 },
                  { lang: 'Spanish', level: 'Fluent', value: 85 },
                  { lang: 'German', level: 'Basic', value: 40 },
                ].map((l, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white font-medium">{l.lang}</span>
                      <span className="text-muted-foreground uppercase text-[10px] tracking-widest">{l.level}</span>
                    </div>
                    <Progress value={l.value} className="h-1.5 bg-white/5" />
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
