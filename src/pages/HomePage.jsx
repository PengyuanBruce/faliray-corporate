import HeroCampus from '../components/home/HeroCampus';
import StatsBand from '../components/home/StatsBand';
import CategoryGrid from '../components/home/CategoryGrid';
import Capability from '../components/home/Capability';
import QuoteSection from '../components/home/QuoteSection';
import Insights from '../components/home/Insights';
import Testimonials from '../components/home/Testimonials';

export default function HomePage() {
  return (
    <>
      <HeroCampus />
      <StatsBand />
      <CategoryGrid />
      <Capability />
      <QuoteSection />
      <Insights />
      <Testimonials />
    </>
  );
}
