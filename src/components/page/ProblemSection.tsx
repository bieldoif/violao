import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, EarOff, BookDashed } from 'lucide-react';

type ProblemSectionProps = {
  problem: string;
};

export function ProblemSection({ problem }: ProblemSectionProps) {
  const problems = problem.split('\n').filter(p => p.trim());

  const icons = [
    <BookDashed key="1" className="h-10 w-10 text-primary" />,
    <EarOff key="2" className="h-10 w-10 text-primary" />,
    <XCircle key="3" className="h-10 w-10 text-primary" />,
  ];

  return (
    <section id="problem" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">O Fim da Frustração</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Você se identifica com isso?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Muitos músicos talentosos sentem que bateram em um muro. Veja se algum desses soa familiar...
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {problems.slice(0, 3).map((prob, index) => (
            <Card key={index} className="h-full">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                {icons[index % icons.length]}
                <CardTitle className="font-headline text-2xl">{prob}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
