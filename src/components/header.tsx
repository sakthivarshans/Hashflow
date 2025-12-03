import { Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  const navLinks = [
    { name: 'Why us', href: '#' },
    { name: 'Features', href: '#' },
    { name: 'How it works', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'FAQ', href: '#' },
  ];

  return (
    <header className="container mx-auto px-4 py-4">
      <nav className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <div className="p-2 bg-primary/20 text-primary rounded-full">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="text-foreground">HashFlow.AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Button size="sm" className="rounded-full">Get Started</Button>
      </nav>
    </header>
  );
}
