import HomeContent from './HomeContent';
import { FAQ_HOME } from '@/lib/faq';
import { faqPage, JsonLd } from '@/lib/productos/seo';
import { SCRIPT_APERTURA } from '@/app/lista/apertura';

// 13-nov-2026 (AI SEO): FAQPage con el mismo texto de las preguntas visibles (la portada se prerenderiza en español).
export default function Home() {
  return (
    <>
      {/* 25-nov-2026: la cinta del hero cambia con el modo apertura de /lista (data-apertura en <html>, antes de pintar). */}
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_APERTURA }} />
      <JsonLd data={faqPage(FAQ_HOME.es)} />
      <HomeContent />
    </>
  );
}
