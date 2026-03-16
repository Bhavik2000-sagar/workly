import { Navbar } from "./components/navbar";
import { HeroSection } from "./pages/hero";
import { IndustriesSection } from "./pages/industries";
import { ProblemSection } from "./pages/problem";
import { HowItWorksSection } from "./pages/how-it-works";
import { TwoFoundationsSection } from "./pages/two-foundations";
import { WhyNowSection } from "./pages/why-now";
import { GlobalPlatformSection } from "./pages/global-platform";
import { TrustSection } from "./pages/trust";
import { FounderSection } from "./pages/founder";
import { FoundingMembersSection } from "./pages/founding-members";
import { FooterSection } from "./components/footer";

type Props = {};

const App = ({}: Props) => {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <IndustriesSection />
      <ProblemSection />
      <HowItWorksSection />
      <TwoFoundationsSection />
      <WhyNowSection />
      <GlobalPlatformSection />
      <TrustSection />
      <FounderSection />
      <FoundingMembersSection />
      <FooterSection />
    </main>
  );
};

export default App;
