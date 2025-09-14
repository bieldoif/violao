import { generateSalesCopy } from '@/ai/flows/generate-sales-copy';
import { suggestOffersAndBonus } from '@/ai/flows/suggest-offers-and-bonus';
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
  const productDescription = `
    The course is 'Método Tocar de Ouvido'. It's designed to teach students how to play popular songs on guitar or piano just by ear, even for absolute beginners. 
    The core of the method is a step-by-step guide to Harmony and Auditory Perception, freeing students from reliance on tabs and sheet music. 
    It addresses common frustrations like being tired of depending on written music, hearing a beloved song but being unable to play it by ear, and feeling demotivated by the belief that one 'doesn't have a good ear' or 'lacks talent'. 
    The course offers a structured method with both theory and practice, video lessons, and support materials (PDFs). 
    Key transformations and benefits for students include: developing auditory perception to identify notes, chords, and melodies; being able to play songs by ear without sheet music; applying harmony to improvise and memorize songs; and achieving musical autonomy. 
    Differentiators include direct support from the instructor and a community. The offer comes with a 7-day satisfaction guarantee.
    The main headline should be something strong and clear that shows the transformation, like: 'Play 200 popular songs on guitar/piano JUST BY EAR — even if you've never studied music before'.
    The subtitle should reinforce the promise with an additional benefit, like: 'Learn Harmony and Auditory Perception step by step, freeing yourself from tabs and playing your favorite songs without relying on them.'
  `;

  const salesCopyPromise = generateSalesCopy({
    productDescription,
    tone: 'motivational, personal, simple, emotional, transformational',
    keywords: 'play by ear, music theory, auditory perception, harmony, guitar, piano, musical independence',
  });

  const offersPromise = suggestOffersAndBonus({
    courseName: 'Método Tocar de Ouvido',
    courseDescription: 'A course that teaches students to play popular songs on guitar or piano by ear using a step-by-step method focused on Harmony and Auditory Perception.',
    targetAudience: 'Aspiring musicians, both beginners and those with some experience, who want to free themselves from sheet music and play songs intuitively.',
  });

  const [salesCopy, offers] = await Promise.all([salesCopyPromise, offersPromise]);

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
