import { About } from './About';
import { Approach } from './Approach';
import { BrandStrip } from './BrandStrip';
import { Capabilities } from './Capabilities';
import { Contact } from './Contact';
import { CtaBanner } from './CtaBanner';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { Process } from './Process';
import { Services } from './Services';

/** The single-page marketing site. */
export const LandingPage = () => (
  <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">
      Skip to content
    </a>
    <Header />
    <main id="main">
      <span id="home" />
      <Hero />
      <BrandStrip />
      <About />
      <Services />
      <Capabilities />
      <Approach />
      <Process />
      <CtaBanner />
      <Contact />
    </main>
    <Footer />
    <FloatingActions />
  </>
);
