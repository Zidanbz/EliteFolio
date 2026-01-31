
"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Mail, Send, Github, Linkedin, Twitter, MessageSquare } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const { toast } = useToast();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  function onSubmit(data: ContactFormValues) {
    console.log(data);
    toast({
      title: 'Message Sent!',
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-32 px-6 max-w-5xl mx-auto">
      <div className="glass-morphism rounded-[3rem] p-12 md:p-20 text-center border-white/5 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-primary/20 blur-[100px] -z-10" />
        
        <h2 className="text-5xl md:text-7xl font-headline font-bold text-white mb-6">
          Have an idea? <br />
          <span className="text-muted-foreground">Let's build it.</span>
        </h2>
        
        <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto leading-relaxed">
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            className="bg-white text-black font-bold h-14 px-8 rounded-full hover:scale-105 transition-transform flex items-center gap-3"
            onClick={() => {
              const el = document.getElementById('contact-form');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Contact Me <Mail className="h-5 w-5" />
          </Button>
          
          <Button 
            variant="outline"
            className="glass-morphism border-white/10 text-white font-bold h-14 px-8 rounded-full hover:bg-white/5 transition-all flex items-center gap-3"
            onClick={() => window.open('https://wa.me/yourphonenumber', '_blank')}
          >
            Chat on WhatsApp <MessageSquare className="h-5 w-5 text-[#25D366]" />
          </Button>
        </div>

        {/* Traditional Form Section Below */}
        <div id="contact-form" className="mt-24 max-w-2xl mx-auto text-left">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-white/5 border-white/10 text-white focus:ring-primary h-12 rounded-xl" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" {...field} className="bg-white/5 border-white/10 text-white focus:ring-primary h-12 rounded-xl" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Your Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell me about your project..." {...field} className="bg-white/5 border-white/10 text-white focus:ring-primary min-h-[150px] rounded-xl" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary text-primary-foreground font-bold h-14 text-lg rounded-xl hover:opacity-90 transition-opacity">
                Send Message <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </Form>

          <div className="mt-12 flex justify-center gap-6">
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <button key={i} className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center border-white/10 hover:border-primary/50 hover:text-primary transition-all text-muted-foreground">
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
