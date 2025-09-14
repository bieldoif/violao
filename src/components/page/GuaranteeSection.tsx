import { ShieldCheck } from 'lucide-react';

type GuaranteeSectionProps = {
  guarantee: string;
};

export function GuaranteeSection({ guarantee }: GuaranteeSectionProps) {
  return (
    <section id="guarantee" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <ShieldCheck className="h-20 w-20 mx-auto text-accent" />
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Sua Satisfação ou seu Dinheiro de Volta
          </h2>
          <p className="text-xl text-muted-foreground">
            {guarantee}
          </p>
        </div>
      </div>
    </section>
  );
}
