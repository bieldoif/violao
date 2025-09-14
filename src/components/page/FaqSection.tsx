import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type FaqSectionProps = {
  faq: string;
};

const parseFaq = (faqString: string): { question: string; answer: string }[] => {
  if (!faqString) return [];
  const faqs: { question: string; answer: string }[] = [];
  const parts = faqString.split(/\s*(?:\d+\.|Q:)\s*/).filter(p => p.trim() !== '');

  for (const part of parts) {
    const qaSplit = part.split(/\s*A:\s*/);
    if (qaSplit.length === 2) {
      const question = qaSplit[0].replace(/\?$/, '').trim() + '?';
      const answer = qaSplit[1].trim();
      if (question && answer) {
        faqs.push({ question, answer });
      }
    } else if (part.includes('?')) {
        const [question, ...answerParts] = part.split('?');
        const answer = answerParts.join('?').trim();
        if (question && answer) {
            faqs.push({ question: question.trim() + '?', answer });
        }
    }
  }
  return faqs;
};


export function FaqSection({ faq }: FaqSectionProps) {
  const faqList = parseFaq(faq);

  return (
    <section id="faq" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Perguntas Frequentes</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Ainda tem dúvidas?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Aqui estão as respostas para as perguntas mais comuns que recebemos.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl w-full pt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqList.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left font-semibold">{item.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
