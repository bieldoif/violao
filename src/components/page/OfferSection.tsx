import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Sparkles } from 'lucide-react';

type OfferSectionProps = {
  offer: string;
  bonuses: string[];
};

export function OfferSection({ offer, bonuses }: OfferSectionProps) {
  const offerDetails = offer.split('\n').filter(o => o.trim());

  return (
    <section id="offer" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Oferta Imperdível</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Sua vaga para a maestria musical está aqui
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Tudo que você precisa para se tornar o músico que sempre sonhou, com um desconto por tempo limitado.
            </p>
            <div className="space-y-4 pt-4">
              <h3 className="font-headline font-bold text-xl flex items-center gap-2">
                <Sparkles className="text-accent h-6 w-6" />
                Bônus Exclusivos para esta turma:
              </h3>
              <ul className="space-y-2">
                {bonuses.map((bonus, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-accent" />
                    <span className="text-muted-foreground">{bonus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex justify-center">
            <Card className="w-full max-w-md shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-headline">Método Tocar de Ouvido</CardTitle>
                <CardDescription>Acesso Vitalício</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <div className="text-center">
                  <p className="line-through text-muted-foreground">De R$997</p>
                  <p className="text-5xl font-bold font-headline text-primary">4x R$4,99</p>
                  <p className="text-muted-foreground">ou R$19,99 à vista</p>
                </div>
                <ul className="w-full space-y-2 text-sm text-muted-foreground">
                  {offerDetails.map((detail, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className="w-full text-lg">
                  <Link href="#">Quero minha vaga agora!</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
