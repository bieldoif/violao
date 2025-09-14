import { CheckCircle2 } from 'lucide-react';

type BenefitsSectionProps = {
  benefits: string;
};

export function BenefitsSection({ benefits }: BenefitsSectionProps) {
  const benefitList = benefits.split('\n').filter(b => b.trim());

  return (
    <section id="benefits" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Sua Transformação</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">O que você vai conquistar</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Este não é apenas um curso. É o seu caminho para a liberdade e autonomia musical.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <ul className="grid gap-6">
            {benefitList.slice(0, Math.ceil(benefitList.length / 2)).map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <p className="text-lg text-muted-foreground">{benefit}</p>
              </li>
            ))}
          </ul>
           <ul className="grid gap-6">
            {benefitList.slice(Math.ceil(benefitList.length / 2)).map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <p className="text-lg text-muted-foreground">{benefit}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
