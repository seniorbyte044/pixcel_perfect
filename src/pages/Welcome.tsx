import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import "../index.css";
const Welcome = () => {
  const [activeTab, setActiveTab] = useState<"existing" | "new">("existing");
  const [selectedReport, setSelectedReport] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState("");
  const [googleBusiness, setGoogleBusiness] = useState("");
  const [cannotFind, setCannotFind] = useState(false);
  const navigate = useNavigate();
  const handleContinue = () => {
    if (activeTab === "existing" && selectedReport) {
      // For existing report, could go to dashboard
      navigate("/dashboard");
    } else if (activeTab === "new") {
      // For new report, go to grade form
      navigate("/grade");
    }
  };
  return (
    <div className="bg-black w-full h-[100vh]">
      {/*Vector Images*/}
      <div className="absolute top-0 right-0 z-10 max-lg:hidden">
        <img src="/lovable-uploads/Vector.svg" />
      </div>
      <div className="fixed bottom-0 right-0 z-10 max-lg:hidden">
        <img src="/lovable-uploads/Vector-1.svg" />
      </div>
      <div className="fixed bottom-0 left-0 z-10 max-lg:hidden">
        <img src="/lovable-uploads/Vector-2.svg" />
      </div>

      {/*Main Body*/}
      <div className="bg-black relative overflow-hidden mx-auto">
        {/* Logo */}
        <div className="absolute top-[36.74px] left-[64.33px] w-[43.89px] h-[66.28px]">
          <img src="/lovable-uploads/Venveo logo.svg" />
        </div>

        {/* Welcome Form */}
        <div
          className="bg-white mx-auto mt-[169px] rounded-lg pt-[47px] pl-[60px] pr-[55px] pb-[48px]
                     sm:px-16 w-[580px] relative flex flex-col z-20 max-md:w-[90%] max-lg:z-0 max-sm:mb-[140px]"
        >
          <div className="absolute w-[58px] h-[58px] top-[18px] right-[31px] bg-white rounded-full text-black text-[30px] flex items-center justify-center shadow-xl hover:shadow-md transition-shadow duration-300">
            <img src="/lovable-uploads/roundbtn.svg"></img>
          </div>
          <div className="w-[441px] h-[32px] mb-[25px]">
            <h3
              style={{
                fontFamily: "Sohne",
                // fontFamily: "MaisonNeue",
                fontWeight: "700",
                fontSize: "40px",
                fontStyle: "Dreiviertelfett",
                color: "black",
                lineHeight: "32px",

                textTransform: "uppercase",
              }}
            >
              WELCOME BACK
            </h3>
          </div>

          {/* Tabs */}
          <div
            className="rounded-full p-1 mb-[33px] flex"
            style={{
              backgroundImage:
                "url('/lovable-uploads/bfd55612-e120-4b75-b194-5e1a75c039f2.png')",
              backgroundRepeat: "repeat",
              backgroundSize: "auto",
            }}
          >
            <button
              onClick={() => setActiveTab("existing")}
              className={`font-MaisonNeue font-Demi font-[600] text-[14px] leading-[20px] flex-1 py-2.5 px-4 rounded-full tracking-[0] text-center capitalize ${
                activeTab === "existing"
                  ? "bg-white text-black"
                  : "text-gray-500"
              } max-md:p-0`}
              style={{
                height: "40px",
                ...(activeTab === "existing"
                  ? {
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                    }
                  : {}),
              }}
            >
              Existing Report
            </button>
            <button
              onClick={() => setActiveTab("new")}
              className={`font-MaisonNeue font-Demi font-[600] text-[14px] leading-[20px] flex-1 py-2.5 px-4 rounded-full transition-colors ${
                activeTab === "new" ? "bg-white text-black" : "text-gray-500"
              } max-md:p-0`}
              style={{
                height: "40px",
                ...(activeTab === "new"
                  ? {
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                    }
                  : {}),
              }}
            >
              New Report
            </button>
          </div>

          {activeTab === "existing" ? (
            <div>
              <div className="relative">
                <select
                  value={selectedReport}
                  onChange={(e) => setSelectedReport(e.target.value)}
                  className="font-MaisonNeue font-[400] text-[16px] leading-[20px] text-[#757575] w-full px-4 py-3 border border-black rounded bg-white appearance-none"
                >
                  <option value="">Select Previous Report</option>
                  <option value="report1">Business Report 1</option>
                  <option value="report2">Business Report 2</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="#666666"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-[10px]">
              <input
                type="text"
                placeholder="Website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full px-4 py-3 border border-black rounded text-black placeholder:font-MaisonNeue placeholder:text-[#757575] 
                    placeholder:font-[400] placeholder:text-[16px] placeholder:capitalize placeholder:leading-[20px]"
                style={{
                  height: "56px",
                }}
              />

              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded font-MaisonNeue font-[400] text-[16px] font-[400] leading-[20px] text-[#757575] bg-white appearance-none"
                  style={{
                    height: "56px",
                  }}
                >
                  <option value="">Select Category</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="retail">Retail</option>
                  <option value="services">Professional Services</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="automotive">Automotive</option>
                  <option value="real-estate">Real Estate</option>
                  <option value="beauty-wellness">Beauty & Wellness</option>
                  <option value="fitness">Fitness & Gym</option>
                  <option value="education">Education</option>
                  <option value="legal">Legal Services</option>
                  <option value="financial">Financial Services</option>
                  <option value="home-garden">Home & Garden</option>
                  <option value="pet-services">Pet Services</option>
                  <option value="travel-hospitality">
                    Travel & Hospitality
                  </option>
                  <option value="entertainment">Entertainment</option>
                  <option value="technology">Technology</option>
                  <option value="construction">Construction</option>
                  <option value="cleaning">Cleaning Services</option>
                  <option value="photography">Photography</option>
                  <option value="event-planning">Event Planning</option>
                  <option value="consulting">Consulting</option>
                  <option value="nonprofit">Non-Profit</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="#666666"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <input
                type="text"
                placeholder="Google Business Page"
                value={googleBusiness}
                onChange={(e) => setGoogleBusiness(e.target.value)}
                className="w-full px-4 py-3 border border-black rounded text-base font-normal text-black placeholder:font-MaisonNeue placeholder:text-[#757575] 
                    placeholder:font-[400] placeholder:text-[16px] placeholder:font-[400] placeholder:capitalize placeholder:leading-[20px]"
                style={{
                  height: "56px",
                }}
              />

              <div className="flex items-center space-x-2 pt-1 mb-6">
                <input
                  type="checkbox"
                  id="cannotFind"
                  checked={cannotFind}
                  onChange={(e) => setCannotFind(e.target.checked)}
                  className="w-[22px] h-[22px]"
                />
                <label
                  htmlFor="cannotFind"
                  className="font-MaisonNeue font-[400] text-[16px] font-[400] leading-[20px] text-[#757575]"
                >
                  Unable to find Google Business Profile
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleContinue}
            disabled={
              (activeTab === "existing" && !selectedReport) ||
              (activeTab === "new" && !website)
            }
            className="bg-brand-green-bright-2 w-full px-4 py-3 text-black rounded border border-brand-green-bright-2 text-base font-normal hover:opacity-90 transition-colors mt-[42px] disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span className="font-MaisonNeue font-[500] text-[16px]">
              Continue
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/*Footer*/}
      <div
        className="bg-black w-[100%] fixed bottom-0 pl-[60px] pr-[107px] pb-[65px] mx-auto 
                      font-MaisonNeue font-[400] text-[#7C7C7C] max-sm:mt-[20px] max-md:p-[5%]"
      >
        <div className="flex justify-between items-center">
          <div className="flex flex-row items-center">
            <img src="/lovable-uploads/Venveo Footer.svg"></img>
            <div
              className="flex items-center justify-center h-full ml-[38.11px] text-[11px]
               uppercase tracking-[0.06em] leading-[100%] text-center font-MaisonNeue font-[600]"
            >
              ©2025 Venveo
            </div>
          </div>
          <div className="flex flex-row items-center gap-[32px] max-md:gap-[0]">
            <div
              className="flex items-center justify-center h-full text-[11px] 
              uppercase tracking-[0.06em] leading-[100%] text-center font-MaisonNeue font-[600]"
            >
              Privacy Policy
            </div>
            <div
              className="flex items-center justify-center h-full text-[11px] 
              uppercase tracking-[0.06em] leading-[100%] text-center font-MaisonNeue font-[600]"
            >
              Terms and COnditions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Welcome;
