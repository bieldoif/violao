'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { type ImagePlaceholder } from '@/lib/placeholder-images';

type HeroSectionProps = {
  headline: string;
  subheadline: string;
  image: ImagePlaceholder | undefined;
};

export function HeroSection({ headline, subheadline, image }: HeroSectionProps) {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] max-h-[800px] flex items-center justify-center text-center text-white overflow-hidden">
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={image.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl font-headline font-bold tracking-tight text-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
            {headline}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            {subheadline}
          </p>
          <Button size="lg" asChild className="text-lg font-bold">
            <Link href="#offer">Quero Tocar de Ouvido Agora</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
