import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function FinalCtaSection() {
  return (
    <section id="final-cta" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Pronto para se libertar das cifras?
          </h2>
          <p className="text-xl text-muted-foreground">
            A sua jornada para a independência musical começa agora. As vagas com preço especial são limitadas. Não perca essa chance.
          </p>
          <Button asChild size="lg" className="text-lg font-bold">
            <Link href="#offer">Sim, Quero Tocar de Ouvido!</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
