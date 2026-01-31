
"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, Filter, SortAsc } from 'lucide-react';

const CATEGORIES = ['All', 'Web Development', 'Mobile Apps', 'Data Science', 'UI Design'];

const PROJECTS = [
  { id: 1, title: 'AI Assistant Interface', category: 'Web Development', date: '2024-03-01', imageId: 'project1', tags: ['React', 'Next.js', 'LLM'] },
  { id: 2, title: 'Health Tracker Pro', category: 'Mobile Apps', date: '2023-11-15', imageId: 'project2', tags: ['Flutter', 'Firebase'] },
  { id: 3, title: 'Neural Stock Predictor', category: 'Data Science', date: '2024-01-20', imageId: 'project3', tags: ['Python', 'TensorFlow'] },
  { id: 4, title: 'Cloud Matrix OS', category: 'UI Design', date: '2023-09-10', imageId: 'project4', tags: ['Figma', 'SVG'] },
  { id: 5, title: 'Quantum E-Commerce', category: 'Web Development', date: '2024-02-05', imageId: 'project5', tags: ['Three.js', 'Tailwind'] },
  { id: 6, title: 'Cortex Security Term', category: 'Data Science', date: '2023-12-01', imageId: 'project6', tags: ['C++', 'Rust'] },
];

export function ProjectSection() {
  const [filter, setFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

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
        {filteredProjects.map((project, index) => {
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
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
                <Button variant="link" className="p-0 h-auto text-primary group-hover:gap-3 transition-all">
                  View Case Study <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
