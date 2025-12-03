import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function SecondaryNav() {
  const navLinks = [
    { name: 'Why us', href: '#' },
    { name: 'Features', href: '#' },
    { name: 'How it works', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'FAQ', href: '#' },
  ];

  return (
    <nav className="border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-20">
      <div className="container mx-auto px-4 py-2 flex items-center justify-center gap-6">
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
      </div>
    </nav>
  );
}
