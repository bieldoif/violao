import Image from 'next/image';
import { type ImagePlaceholder } from '@/lib/placeholder-images';

type SolutionSectionProps = {
  solution: string;
  image: ImagePlaceholder | undefined;
};

export function SolutionSection({ solution, image }: SolutionSectionProps) {
  return (
    <section id="solution" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">A Solução</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Apresentando o Método Tocar de Ouvido
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              {solution}
            </p>
          </div>
          <div className="flex items-center justify-center">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={600}
                height={400}
                className="rounded-xl shadow-2xl"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
