
"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, ExternalLink, Github, Code2, Rocket, Target, Cpu, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from '@/components/ui/scroll-area';

const CATEGORIES = ['All', 'Web Development', 'Mobile Apps', 'Data Science', 'UI Design'];

interface Project {
  id: number;
  title: string;
  category: string;
  date: string;
  imageId: string;
  tags: string[];
  description: string;
  fullDescription: string;
  features: string[];
  links?: {
    github?: string;
    demo?: string;
  };
}

const PROJECTS: Project[] = [
  { 
    id: 1, 
    title: 'AI Assistant Interface', 
    category: 'Web Development', 
    date: '2024-03-01', 
    imageId: 'project1', 
    tags: ['React', 'Next.js', 'LLM'],
    description: 'A cutting-edge interface for interacting with large language models.',
    fullDescription: 'Developed a responsive and intuitive dashboard that allows users to prompt various LLMs. It features real-time streaming of responses, markdown rendering, and local chat history persistence using IndexedDB.',
    features: ['Real-time streaming', 'Markdown & Code syntax highlighting', 'Customizable system prompts', 'Local storage persistence'],
    links: { github: '#', demo: '#' }
  },
  { 
    id: 2, 
    title: 'Health Tracker Pro', 
    category: 'Mobile Apps', 
    date: '2023-11-15', 
    imageId: 'project2', 
    tags: ['Flutter', 'Firebase'],
    description: 'Comprehensive health monitoring mobile application.',
    fullDescription: 'A cross-platform mobile app built to help users track their daily health metrics including water intake, calories, and sleep cycles. Integrated with Firebase for real-time sync and push notifications for reminders.',
    features: ['Biometric authentication', 'Real-time data sync', 'Interactive charts', 'Offline support'],
    links: { github: '#' }
  },
  { 
    id: 3, 
    title: 'Neural Stock Predictor', 
    category: 'Data Science', 
    date: '2024-01-20', 
    imageId: 'project3', 
    tags: ['Python', 'TensorFlow'],
    description: 'Predictive modeling for stock market trends.',
    fullDescription: 'Leveraged LSTM neural networks to analyze historical stock data and predict future price movements. The system achieves a 78% accuracy rate on mid-cap stocks within a 5-day prediction window.',
    features: ['LSTM architecture', 'Automated data pipeline', 'Backtesting engine', 'Portfolio risk analysis'],
    links: { github: '#' }
  },
  { 
    id: 4, 
    title: 'Cloud Matrix OS', 
    category: 'UI Design', 
    date: '2023-09-10', 
    imageId: 'project4', 
    tags: ['Figma', 'SVG'],
    description: 'A conceptual operating system for cloud computing.',
    fullDescription: 'Designed a comprehensive design system for a browser-based OS. Focused on micro-interactions, accessibility, and a futuristic aesthetic inspired by brutalist architecture.',
    features: ['Unified design system', 'Custom icon pack', 'Dark/Light mode optimized', 'Atomic components'],
    links: { demo: '#' }
  },
  { 
    id: 5, 
    title: 'Quantum E-Commerce', 
    category: 'Web Development', 
    date: '2024-02-05', 
    imageId: 'project5', 
    tags: ['Three.js', 'Tailwind'],
    description: 'Immersive 3D shopping experience.',
    fullDescription: 'Created a unique e-commerce platform where users can interact with products in 3D before purchasing. Built using Three.js for rendering and React Three Fiber for component management.',
    features: ['3D Product Viewer', 'Smooth scroll animations', 'Optimized assets', 'Dynamic lighting'],
    links: { demo: '#' }
  },
  { 
    id: 6, 
    title: 'Cortex Security Term', 
    category: 'Data Science', 
    date: '2023-12-01', 
    imageId: 'project6', 
    tags: ['C++', 'Rust'],
    description: 'High-performance security monitoring terminal.',
    fullDescription: 'A low-level terminal interface for monitoring network traffic and detecting anomalies. Built for speed and reliability in critical infrastructure environments.',
    features: ['Packet sniffing', 'Anomaly detection engine', 'Minimal memory footprint', 'Native CLI interface'],
    links: { github: '#' }
  },
];

export function ProjectSection() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold uppercase tracking-widest text-primary mb-4">
            My Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">Featured Projects</h2>
        </div>
        <div className="flex flex-wrap gap-2 p-1 glass-morphism rounded-xl border-white/5">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                filter === cat 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                  : 'text-muted-foreground hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => {
          const img = PlaceHolderImages.find(p => p.id === project.imageId);
          return (
            <Card key={project.id} className="group overflow-hidden glass-morphism border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                {img && (
                  <Image
                    src={img.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={img.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <Badge className="glass-morphism text-white border-white/10 backdrop-blur-md px-3 py-1 text-[10px] font-bold tracking-wider uppercase">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-headline font-bold mb-3 group-hover:text-primary transition-colors line-clamp-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">{project.description}</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {project.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[9px] font-bold uppercase tracking-tighter text-muted-foreground border border-white/5 px-2 py-0.5 rounded-md bg-white/[0.02]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary text-xs font-bold group-hover:gap-2 transition-all"
                    onClick={() => setSelectedProject(project)}
                  >
                    Details <ChevronRight className="ml-0.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Responsive Case Study Dialog */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden glass-morphism border-white/10 bg-background/95 backdrop-blur-2xl">
          {selectedProject && (
            <div className="flex flex-col max-h-[90vh]">
              {/* Image Header */}
              <div className="relative w-full aspect-[21/9] border-b border-white/5">
                {PlaceHolderImages.find(p => p.id === selectedProject.imageId) && (
                  <Image
                    src={PlaceHolderImages.find(p => p.id === selectedProject.imageId)!.imageUrl}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                    data-ai-hint={PlaceHolderImages.find(p => p.id === selectedProject.imageId)!.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-6 left-8 right-8">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20 text-[10px] font-bold uppercase">
                      {selectedProject.category}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(selectedProject.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                    </div>
                  </div>
                  <DialogTitle className="text-3xl font-headline font-bold text-white tracking-tight">
                    {selectedProject.title}
                  </DialogTitle>
                </div>
              </div>

              <ScrollArea className="flex-1 p-8">
                <div className="grid md:grid-cols-5 gap-10">
                  {/* Left Column: Details */}
                  <div className="md:col-span-3 space-y-8">
                    <div>
                      <h4 className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest mb-4">
                        <Target className="h-4 w-4 text-primary" /> Project Overview
                      </h4>
                      <p className="text-muted-foreground leading-relaxed text-[15px]">
                        {selectedProject.fullDescription}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest mb-4">
                        <Cpu className="h-4 w-4 text-primary" /> Key Features
                      </h4>
                      <ul className="space-y-3">
                        {selectedProject.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground/90 group">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Meta */}
                  <div className="md:col-span-2 space-y-8">
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-widest mb-4">
                        <Code2 className="h-3.5 w-3.5 text-primary" /> Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map(tag => (
                          <span key={tag} className="text-[10px] font-bold bg-white/5 border border-white/10 text-white/80 px-2.5 py-1 rounded-lg">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      {selectedProject.links?.demo && (
                        <Button className="w-full bg-primary text-primary-foreground font-bold h-11 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform group" onClick={() => window.open(selectedProject.links?.demo, '_blank')}>
                          Live Preview <Rocket className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      )}
                      {selectedProject.links?.github && (
                        <Button variant="outline" className="w-full glass-morphism border-white/10 text-white font-bold h-11 rounded-xl hover:bg-white/5" onClick={() => window.open(selectedProject.links?.github, '_blank')}>
                          Source Code <Github className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
