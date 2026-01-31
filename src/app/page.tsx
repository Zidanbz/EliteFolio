
import React from 'react';
import Image from 'next/image';
import { ProjectSection } from '@/components/ProjectSection';
import { ResumeSection } from '@/components/ResumeSection';
import { ContactSection } from '@/components/ContactSection';
import { Button } from '@/components/ui/button';
import { ChevronDown, Code, Cpu, Layout, ArrowRight, Box } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-photo');

  return (
    <main className="relative bg-background overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">P</div>
          <span className="font-headline font-bold text-xl tracking-tight text-white uppercase">Portfolio</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground items-center">
          <a href="#about" className="text-white hover:text-primary transition-colors">Home</a>
          <a href="#work" className="hover:text-primary transition-colors">Work</a>
          <a href="#resume" className="hover:text-primary transition-colors">Resume</a>
        </div>
        <div className="hidden sm:block" />
      </nav>

      {/* Hero / About Section */}
      <section id="about" className="relative min-h-screen flex items-center pt-32 pb-20">
        <div className="container px-6 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left: Profile Image - Smaller & Compact */}
          <div className="lg:col-span-4 relative animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="relative aspect-[4/5] max-w-[360px] mx-auto lg:mx-0 rounded-[2rem] overflow-hidden border-2 border-white/5 group shadow-2xl shadow-primary/10">
              {profileImg && (
                <Image 
                  src={profileImg.imageUrl} 
                  alt="Rizky Pratama" 
                  fill 
                  className="object-cover"
                  data-ai-hint={profileImg.imageHint}
                />
              )}
              {/* Floating Glass Icon */}
              <div className="absolute top-6 right-6 w-12 h-12 glass-morphism rounded-xl flex items-center justify-center border-white/10 animate-float">
                <Box className="text-white h-6 w-6" />
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 blur-3xl -z-10" />
          </div>

          {/* Right: Content - More space for text */}
          <div className="lg:col-span-8 animate-in fade-in slide-in-from-right-12 duration-1000 delay-200">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold uppercase tracking-widest text-primary mb-6">
              About Me
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-8 leading-[1.1]">
              Beyond the <br />
              <span className="text-primary italic">Pixels</span>
            </h1>
            
            <div className="space-y-6 text-muted-foreground text-lg max-w-3xl mb-12">
              <p>
                Hello! I'm <span className="text-white font-semibold">Rizky Pratama</span>, a final-year Computer Science student based in Jakarta. I bridge the gap between <span className="text-primary">functional code</span> and <span className="text-secondary">visual storytelling</span>.
              </p>
              <p>
                My journey started with tweaking CSS on my personal blog and evolved into building scalable web applications. I believe that good design isn't just about how it looks, but how it works for the user.
              </p>
              <p>
                When I'm not coding, you can find me exploring Jakarta's coffee scene, capturing street photography, or contributing to open-source UI libraries.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-2xl">
              {[
                { label: 'Years Coding', value: '3+' },
                { label: 'Projects Done', value: '15+' },
                { label: 'Current GPA', value: '4.0' },
              ].map((stat, i) => (
                <div key={i} className="glass-morphism p-5 rounded-2xl border-white/5">
                  <p className="text-2xl md:text-3xl font-headline font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-[9px] md:text-[10px] text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Cards */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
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
      <div id="work">
        <ProjectSection />
      </div>

      {/* Resume Section Component */}
      <ResumeSection />

      {/* Contact Component */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center bg-white/[0.01]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center font-bold text-xs text-primary-foreground">P</div>
            <span className="font-headline font-bold text-lg text-white uppercase tracking-tighter">Portfolio</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2024 Portfolio Pro. Designed for high-end developers.</p>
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
