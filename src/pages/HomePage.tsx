import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import PartnersBanner from '@/components/PartnersBanner';
import BusinessUnitsGrid from '@/components/BusinessUnitsGrid';
import HvacCalculator from '@/components/HvacCalculator';
import ContactForm from '@/components/ContactForm';
import EscuelaBanner from '@/components/EscuelaBanner';

interface HomePageProps {
  onNavigate: (page: 'home', section?: string) => void;
  onNavigateUnit: (unitId: number) => void;
}

export default function HomePage({
  onNavigate,
  onNavigateUnit,
}: HomePageProps) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <AboutSection />
      <BusinessUnitsGrid onNavigateUnit={onNavigateUnit} onNavigate={onNavigate} />
      <EscuelaBanner />
      <HvacCalculator />
      <PartnersBanner />
      <ContactForm onNavigate={onNavigate} />
    </main>
  );
}
