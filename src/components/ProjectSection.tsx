
"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, Filter, SortAsc, ExternalLink, Github, Code2, Rocket, Target } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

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
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    let result = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    return result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [filter, sortOrder]);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-headline font-bold mb-4 text-white">Featured Projects</h2>
          <p className="text-muted-foreground max-w-lg">A selection of my recent works in software engineering and digital design.</p>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex gap-2 p-1 glass-morphism rounded-lg">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-md text-sm transition-all ${
                  filter === cat ? 'bg-primary text-primary-foreground font-medium' : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={() => setSortOrder(s => s === 'newest' ? 'oldest' : 'newest')} className="glass-morphism border-white/10 hover:bg-white/5 text-white">
            <SortAsc className="mr-2 h-4 w-4" />
            {sortOrder === 'newest' ? 'Newest' : 'Oldest'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => {
          const img = PlaceHolderImages.find(p => p.id === project.imageId);
          return (
            <Card key={project.id} className="group overflow-hidden glass-morphism border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2">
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
                <Badge className="absolute top-4 left-4 glass-morphism text-white border-white/10">{project.category}</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-headline font-semibold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] text-muted-foreground bg-white/5 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-primary group-hover:gap-3 transition-all font-bold"
                  onClick={() => setSelectedProject(project)}
                >
                  View Case Study <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Case Study Dialog */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-morphism border-white/10 bg-background/95 backdrop-blur-xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20">{selectedProject.category}</Badge>
                  <span className="text-xs text-muted-foreground">{new Date(selectedProject.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                </div>
                <DialogTitle className="text-4xl font-headline font-bold text-white mb-4">{selectedProject.title}</DialogTitle>
              </DialogHeader>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-8 border border-white/5">
                {PlaceHolderImages.find(p => p.id === selectedProject.imageId) && (
                  <Image
                    src={PlaceHolderImages.find(p => p.id === selectedProject.imageId)!.imageUrl}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                    data-ai-hint={PlaceHolderImages.find(p => p.id === selectedProject.imageId)!.imageHint}
                  />
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-8">
                  <div>
                    <h4 className="flex items-center gap-2 text-white font-headline font-bold text-xl mb-4">
                      <Target className="h-5 w-5 text-primary" /> Overview
                    </h4>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {selectedProject.fullDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-white font-headline font-bold text-xl mb-4">
                      <Code2 className="h-5 w-5 text-primary" /> Core Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground bg-white/5 p-4 rounded-xl border border-white/5">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="glass-morphism p-6 rounded-2xl border-white/5">
                    <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="bg-white/5 border-white/10 text-white">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {selectedProject.links?.demo && (
                      <Button className="w-full bg-primary text-primary-foreground font-bold h-12 rounded-xl group" onClick={() => window.open(selectedProject.links?.demo, '_blank')}>
                        Live Preview <Rocket className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </Button>
                    )}
                    {selectedProject.links?.github && (
                      <Button variant="outline" className="w-full glass-morphism border-white/10 text-white font-bold h-12 rounded-xl" onClick={() => window.open(selectedProject.links?.github, '_blank')}>
                        View Source <Github className="ml-2 h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
