import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

export function PageShell({ label, title, intro, children }: { label: string; title: string; intro: string; children: ReactNode }) {
  return <main className="min-h-screen bg-background">
    <header className="flex-band"><div className="section-shell flex h-16 items-center justify-between">
      <Link to="/" className="flex-wordmark text-[14px] text-ink">AI FLEX <span className="text-crimson">Connect</span></Link>
      <Link to="/" className="flex-nav inline-flex items-center gap-1 text-sm"><ArrowLeft className="h-4 w-4" /> Home</Link>
    </div></header>
    <article className="section-shell section-space max-w-3xl">
      <p className="section-label text-crimson">{label}</p>
      <h1 className="display-heading mt-2 text-3xl md:text-4xl">{title}</h1>
      <p className="mt-3 text-muted-foreground">{intro}</p>
      <div className="mt-10 space-y-8">{children}</div>
    </article>
    <footer className="border-t border-border py-6"><div className="section-shell flex flex-wrap gap-4 text-sm text-muted-foreground">
      <Link to="/about" className="hover:text-crimson">About</Link>
      <Link to="/privacy" className="hover:text-crimson">Privacy</Link>
      <Link to="/terms" className="hover:text-crimson">Terms</Link>
      <span className="ml-auto">© 2026 AI FLEX Connect</span>
    </div></footer>
  </main>;
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2 className="font-display text-xl font-bold">{title}</h2><div className="mt-2 space-y-3 leading-relaxed text-muted-foreground">{children}</div></section>;
}
