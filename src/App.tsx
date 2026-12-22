import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConditionsSection } from './components/ConditionsSection';
import { CareJourneySection } from './components/CareJourneySection';
import { OutcomesAndTeamSection } from './components/OutcomesAndTeamSection';
import { ClinicsCostFaqSection } from './components/ClinicsCostFaqSection';
import { BookingAndFooter } from './components/BookingAndFooter';

export function App() {
  return (
    <div className="min-h-screen bg-[#f7f8f5] text-[#0b2e26]">
      <Navbar />
      <main>
        <HeroSection />
        <ConditionsSection />
        <CareJourneySection />
        <OutcomesAndTeamSection />
        <ClinicsCostFaqSection />
        <BookingAndFooter />
      </main>
    </div>
  );
}

export default App;
