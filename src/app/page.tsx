import { PlaceHolderImages } from '@/lib/placeholder-images';

import { Header } from '@/components/page/Header';
import { HeroSection } from '@/components/page/HeroSection';
import { ProblemSection } from '@/components/page/ProblemSection';
import { SolutionSection } from '@/components/page/SolutionSection';
import { BenefitsSection } from '@/components/page/BenefitsSection';
import { TestimonialsSection } from '@/components/page/TestimonialsSection';
import { OfferSection } from '@/components/page/OfferSection';
import { GuaranteeSection } from '@/components/page/GuaranteeSection';
import { FaqSection } from '@/components/page/FaqSection';
import { FinalCtaSection } from '@/components/page/FinalCtaSection';
import { Footer } from '@/components/page/Footer';

export default async function Home() {
  const salesCopy = {
    headline: 'Toque 200 músicas populares no violão/piano SÓ DE OUVIDO — mesmo que você nunca tenha estudado música antes',
    subHeadline: 'Aprenda Harmonia e Percepção Auditiva passo a passo, libertando-se das tablaturas e tocando suas músicas favoritas sem depender delas.',
    problem: 'Cansado de depender de cifras e tablaturas?\nOuve uma música que ama, mas não consegue tocar de ouvido?\nAcha que não tem "dom" ou "ouvido bom" para a música?',
    solution: 'O curso \'Método Tocar de Ouvido\' foi desenhado para ensinar estudantes a tocar músicas populares no violão ou piano apenas de ouvido, mesmo para iniciantes. O núcleo do método é um guia passo a passo de Harmonia e Percepção Auditiva, libertando os alunos da dependência de cifras e partituras.',
    benefits: 'Desenvolva a percepção auditiva para identificar notas, acordes e melodias.\nToque suas músicas favoritas de ouvido, sem precisar de cifras.\nEntenda a estrutura das músicas para improvisar e criar arranjos.\nGanhe autonomia e confiança para tocar em qualquer situação.',
    socialProof: '"Este curso mudou minha vida! Finalmente consigo tocar as músicas que amo."\n"Didática incrível! O professor explica tudo de forma clara e simples."\n"Nunca pensei que seria capaz de tocar de ouvido, mas este método tornou isso possível."',
    offer: 'Acesso vitalício ao curso completo.\nMaterial de apoio em PDF.\nSuporte direto com o professor para tirar dúvidas.',
    guarantee: 'Você tem 7 dias para experimentar o curso. Se não ficar satisfeito, devolvemos 100% do seu dinheiro, sem perguntas.',
    faq: 'Preciso ter algum conhecimento prévio?\nR: Não, o curso é para todos, do iniciante ao avançado.\nServe para violão e teclado/piano?\nR: Sim, os conceitos se aplicam a ambos.\nEm quanto tempo vejo resultados?\nR: Com dedicação, você notará grande progresso nas primeiras semanas.'
  };

  const offers = {
    bonusSuggestions: [
      'Apostila com 50 Músicas Cifradas para Iniciantes',
      'Acesso a um grupo exclusivo de alunos no WhatsApp',
      'Aula ao vivo mensal para tirar dúvidas'
    ]
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');
  const solutionImage = PlaceHolderImages.find(img => img.id === 'solution');
  const testimonialImages = [
    PlaceHolderImages.find(img => img.id === 'testimonial1'),
    PlaceHolderImages.find(img => img.id === 'testimonial2'),
    PlaceHolderImages.find(img => img.id === 'testimonial3'),
  ].filter(Boolean);

  const testimonials = salesCopy.socialProof.split('\n').filter(t => t.trim().length > 5).map((t, i) => ({
    quote: t.replace(/"/g, ''),
    name: `Aluno Satisfeito ${i + 1}`,
    role: 'Método Tocar de Ouvido',
    image: testimonialImages[i] || testimonialImages[0],
  }));

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection
          headline={salesCopy.headline}
          subheadline={salesCopy.subHeadline}
          image={heroImage}
        />
        <ProblemSection problem={salesCopy.problem} />
        <SolutionSection solution={salesCopy.solution} image={solutionImage} />
        <BenefitsSection benefits={salesCopy.benefits} />
        <TestimonialsSection testimonials={testimonials} />
        <OfferSection offer={salesCopy.offer} bonuses={offers.bonusSuggestions} />
        <GuaranteeSection guarantee={salesCopy.guarantee} />
        <FaqSection faq={salesCopy.faq} />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
