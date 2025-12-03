import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Footer() {
  const logos = PlaceHolderImages.filter(img => img.id.startsWith('logo'));

  return (
    <footer className="container mx-auto px-4 py-8 mt-16">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm text-muted-foreground">
          Trusted by dev teams to quickly understand legacy code.
        </p>
        <div className="flex items-center justify-center gap-8 flex-wrap opacity-40">
          {logos.map((logo) => (
            <div key={logo.id}>
              <Image
                src={logo.imageUrl}
                alt={logo.description}
                width={120}
                height={40}
                className="object-contain"
                data-ai-hint={logo.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
