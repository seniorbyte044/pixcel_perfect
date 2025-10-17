import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

const Analysis = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [insights, setInsights] = useState(12661);
  const businessName = searchParams.get("businessName") || "YOURWEBSITE.COM";

  // Clean up the business name for display - remove protocol and trailing slashes
  const displayName = businessName
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "")
    .toUpperCase();

  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const steps = [
      { step: 1, insights: 12661, delay: 0 },
      { step: 2, insights: 15847, delay: 400 },
      { step: 3, insights: 19203, delay: 800 },
      { step: 4, insights: 23456, delay: 1200 },
      { step: 5, insights: 28792, delay: 1600 },
      { step: 6, insights: 34156, delay: 2000 },
    ];

    steps.forEach(({ step, insights: targetInsights, delay }) => {
      setTimeout(() => {
        setCurrentStep(step);
        setInsights(targetInsights);

        // Redirect to dashboard when loading completes
        if (step === 6) {
          setTimeout(() => {
            navigate(`/dashboard?businessName=${encodeURIComponent(businessName)}`);
          }, 1000);
        }
      }, delay);
    });
  }, [businessName, navigate]);

  return (
    <div className="bg-black text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-6 absolute top-0 left-0 right-0 z-10">
        <div className="flex items-center">
          <img
            src="/lovable-uploads/68b473fd-0da6-4b67-91a6-120ff2a404da.png"
            alt="Venveo Logo"
            className="h-20 w-auto"
          />
        </div>
        <button
          onClick={() => navigate("/")}
          className="text-white hover:text-gray-300 text-2xl font-[300] leading-none"
        >
          ×
        </button>
      </div>

      {/* Main content - centered in viewport */}
      <div className="min-h-screen flex flex-col items-center pt-[190px] text-center">
        <div className="w-full max-w-4xl">
          <p className="text-white mb-[6px] font-MaisonNeue font-[300] text-[30px] leading-[100%] tracking-[0%]">Analyzing</p>

          <div className="mb-[36px] font-Sohne font-[700] text-[80px] leading-[70px] tracking-[0] uppercase">
            {displayName}
          </div>

          <div className="max-w-2xl mx-auto mb-[115px]">
            <p
              className="font-MaisonNeueMono text-[15px] leading-[20px] tracking-[0] text-white max-w-2xl text-center mx-auto"
              style={{
                fontSize: "15px",
                lineHeight: "20px",
                letterSpacing: "0%",
                fontFamily: "Maison Neue, monospace",
              }}
            >
              We have{" "}
              <span className="font-normal">
                {insights.toLocaleString()}
              </span>{" "}
              critical insights. The data pipeline starting, customer
              <br className="hidden sm:block" />
              flow analysis is in its early on-demand.
            </p>
          </div>
        </div>

        {/* 6-Step Progress Tracker - Full Width */}
        <div className="w-full">
          <div className="relative w-full h-6 flex items-center">
            {/* Background line (dark gray) */}
            <div className="absolute w-full h-0.5 bg-gray-600"></div>

            {/* Progress line (bright lime green) */}
            <div
              className="absolute h-0.5 bg-[#D2F038] transition-all duration-500 ease-out"
              style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
            ></div>

            {/* Step indicators */}
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div
                key={step}
                className="absolute transform -translate-x-1/2 flex items-center justify-center"
                style={{ left: `${((step - 1) / 5) * 100}%` }}
              >
                {step === currentStep ? (
                  // Current step - solid lime green dot with thin ring
                  <div className="relative">
                    <div className="w-[6px] h-[6px] bg-[#D2F038] rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[28px] h-[28px] border border-[#D2F038] border-[3px] rounded-full"></div>
                  </div>
                ) : step < currentStep ? (
                  // Completed step - solid lime green dot
                  <div className="w-2 h-2 bg-[#D2F038] rounded-full"></div>
                ) : (
                  // Future step - dim gray dot
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Black Section */}
      <div
        className="relative bg-black"
        style={{
          height: "60vh",
        }}
      ></div>

      {/* Footer */}
      <div
        className="relative bg-black"
        style={{
          height: "25vh",
        }}
      >
        <div className="w-full h-full px-8 flex justify-between items-end text-white pb-8">
          <div className="flex items-center">
            <img
              src="/lovable-uploads/fe19c919-16a0-40a6-a2a9-25ed2078a29a.png"
              alt="Venveo Footer Logo"
              className="h-20 w-auto mr-6"
            />
            <span className="text-gray-500 text-sm">©2025 VENVEO</span>
          </div>
          <div className="flex gap-6">
            <button className="hover:underline text-gray-500 text-sm">
              PRIVACY POLICY
            </button>
            <button className="hover:underline text-gray-500 text-sm">
              TERMS AND CONDITIONS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
