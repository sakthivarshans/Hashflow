import { Cpu } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="container mx-auto px-4 py-4">
      <nav className="flex items-center justify-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <div className="p-2 bg-primary/20 text-primary rounded-full">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="text-foreground">HashFlow.AI</span>
        </Link>
      </nav>
    </header>
  );
}
