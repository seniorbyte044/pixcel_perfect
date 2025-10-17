import { Check } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="flex-1 max-w-2xl">
      <div className="mb-8">
        <p className="text-brand-blue text-sm mb-4 font-[500]">Get your website graded</p>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6">
          BETTER RESULTS START WITH<br />
          <span className="block">BETTER DATA</span>
        </h1>
        
        <div className="flex items-center mb-8">
          <div className="flex text-yellow-400 mr-2">
            {"★".repeat(5)}
          </div>
          <span className="text-sm text-muted-foreground">5.0 on Google</span>
        </div>
      </div>
      
      <div className="mb-8">
        <p className="text-muted-foreground text-sm mb-6 uppercase tracking-wide">WE SERVE BUSINESSES WHO:</p>
        
        <div className="space-y-6">
          <div className="flex items-start">
            <div className="w-6 h-6 bg-brand-green rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <Check className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-2">Instantly Uncover Digital Gaps</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our tool delivers a clear report on SEO, compliance, and reputation so you immediately see where you're losing ground—and why.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-6 h-6 bg-brand-green rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <Check className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-2">Confidently Benchmark Against Competitors</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Side-by-side grading of up to three rivals plus actionable ranking reveals that shows exactly how you stack up and where to invest for the biggest advantage.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-6 h-6 bg-brand-green rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <Check className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-2">Win Clients (or Budgets) Faster with Ready-Made Reports</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                A branded, consultant-first PDF—complete with data-driven recommendations. Transform insights into a polished proposal you can send in minutes instead of days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;