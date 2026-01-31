
import React from 'react';
import { ThreeScene } from '@/components/ThreeScene';
import { ProjectSection } from '@/components/ProjectSection';
import { AIReviewSection } from '@/components/AIReviewSection';
import { ContactSection } from '@/components/ContactSection';
import { Button } from '@/components/ui/button';
import { ChevronDown, Code, Cpu, Layout, ArrowRight } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="relative bg-background overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">E</div>
          <span className="font-headline font-bold text-xl tracking-tight text-white uppercase">Elitefolio</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#ai-review" className="hover:text-primary transition-colors">AI Auditor</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <Button variant="outline" className="glass-morphism border-white/10 text-white hidden sm:flex">Hire Me</Button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 -z-10 animate-gradient-shift" />
        
        <div className="container px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-secondary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              Available for new projects
            </div>
            <h1 className="text-6xl md:text-8xl font-headline font-bold text-white mb-6 leading-none">
              Engineering <br />
              <span className="text-primary italic">Digital Excellence</span>
            </h1>
            <p className="text-muted-foreground text-xl max-w-xl mb-10 leading-relaxed">
              Computer Science student specialized in building premium web architectures and interactive user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground font-bold px-8 h-14 text-lg hover:scale-105 transition-transform">
                Explore Work <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="glass-morphism border-white/10 text-white font-bold h-14 px-8 text-lg">
                View Resume
              </Button>
            </div>
          </div>

          <div className="relative flex items-center justify-center animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="absolute w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            <ThreeScene />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground opacity-50">
          <ChevronDown className="h-8 w-8" />
        </div>
      </section>

      {/* Expertise Stats */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="container px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Lines of Code', value: '150K+' },
            { label: 'Finished Projects', value: '24' },
            { label: 'Tech Stack', value: '12+' },
            { label: 'Client Satisfaction', value: '100%' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-4xl font-headline font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise Cards */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Code, title: 'Clean Architecture', desc: 'Focusing on maintainable, scalable and modular codebase using industry standards.' },
            { icon: Layout, title: 'UX/UI Engineering', desc: 'Designing high-end interfaces that prioritize accessibility and interactive joy.' },
            { icon: Cpu, title: 'Fullstack Systems', desc: 'Building robust backend infrastructures paired with lightning-fast frontend solutions.' },
          ].map((item, i) => (
            <div key={i} className="glass-morphism p-8 rounded-2xl border-white/5 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-headline font-semibold text-white mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Component */}
      <ProjectSection />

      {/* AI Tool Component */}
      <AIReviewSection />

      {/* Contact Component */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center bg-white/[0.01]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center font-bold text-xs text-primary-foreground">E</div>
            <span className="font-headline font-bold text-lg text-white uppercase tracking-tighter">Elitefolio</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2024 Elitefolio Pro. Designed for high-end developers.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </footer>

      <Toaster />
    </main>
  );
}
