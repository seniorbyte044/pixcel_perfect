import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Grade = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState("");
  const [googleBusiness, setGoogleBusiness] = useState("");
  const [cannotFind, setCannotFind] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to analysis page with the website parameter
    const params = new URLSearchParams();
    if (website) {
      params.set("businessName", website);
    }
    navigate(`/analysis?${params.toString()}`);
  };

  return (
    <div className="bg-black w-full">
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

        {/*Grade Form*/}
        <div
          className="bg-white mx-auto mt-[169px] rounded-lg pt-[47px] pl-[60px] pr-[55px] pb-[48px]
                     sm:px-16 w-[580px] relative flex flex-col z-20 mb-[120px] max-md:w-[90%] max-lg:z-0"
        >
          <h1
            style={{
              fontFamily: "Sohne",
              fontWeight: 700,
              fontStyle: "Dreiviertelfett",
              fontSize: "40px",
              lineHeight: "32px",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              color: "#000000",
              display: "block",
              margin: 0,
              padding: 0,
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
            }}
            className="mb-4"
          >
            GRADE YOUR ONLINE PRESENCE
          </h1>
          <p
            className="text-gray-600 max-w-[369px] mb-6 mt-4 font-maison font-normal text-left"
            style={{
              color: "black",
              fontWeight: "400",
              fontSize: "14px",
              lineHeight: "18px",
              letterSpacing: "0%",
              fontFamily: "MaisonNeue",
              fontStyle: "Mono",
            }}
          >
            We'll gather the necessary information for your digital audit
          </p>

          <form onSubmit={handleSubmit}>
            <div className="flex gap-[13px] mb-[17px] max-[680px]:flex-col">
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="flex-1 p-3 border border-gray-600 rounded text-gray-700 placeholder:text-gray-500 placeholder:font-normal"
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="flex-1 p-3 border border-gray-600 rounded text-gray-700 placeholder:text-gray-500 placeholder:font-normal"
                required
              />
            </div>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-600 rounded text-gray-700 placeholder:text-gray-500 placeholder:font-normal mb-[13px]"
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border border-gray-600 rounded text-gray-700 placeholder:text-gray-500 placeholder:font-normal mb-[10px]"
              required
            />

            <input
              type="text"
              placeholder="Website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full p-3 border border-gray-600 rounded text-gray-700 placeholder:text-gray-500 placeholder:font-normal mb-[10px]"
              required
            />

            <div className="relative mb-[10px]">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full p-3 pr-8 border border-gray-600 rounded bg-white appearance-none ${
                  category === "" ? "text-gray-500" : "text-gray-700"
                }`}
                required
              >
                <option value="">Select Category</option>
                <option value="restaurant">Restaurant</option>
                <option value="retail">Retail</option>
                <option value="services">Services</option>
                <option value="healthcare">Healthcare</option>
                <option value="automotive">Automotive</option>
                <option value="real-estate">Real Estate</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg width="10" height="6" viewBox="0 0 12 8" fill="none">
                  <path
                    d="M1 1L6 6L11 1"
                    stroke="#666666"
                    strokeWidth="2"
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
              className="w-full p-3 border border-gray-600 rounded text-gray-700 placeholder:text-gray-500 placeholder:font-normal mb-[16px]"
            />

            <div className="flex items-center space-x-2 mb-[48px]">
              <input
                type="checkbox"
                id="cannotFindProfile"
                checked={cannotFind}
                onChange={(e) => setCannotFind(e.target.checked)}
                className="w-4 h-4"
              />
              <label
                htmlFor="cannotFindProfile"
                className="font-MaisonNeue font-[400] text-[16px] font-[400] leading-[20px] text-[#757575]"
              >
                Unable to find Google Business Profile
              </label>
            </div>

            <button
              type="submit"
              className="font-MaisonNeue font-[500] text-[16px] leading-[100%] tracking-[0%] w-full text-black py-3 rounded hover:opacity-90 "
              style={{ backgroundColor: "#c8fc1c" }}
            >
              Submit →
            </button>
          </form>
        </div>
      </div>

      {/*Footer*/}
      <div
        className="bg-black w-[100%] bottom-0 pl-[60px] pr-[107px] pb-[65px] mx-auto 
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

export default Grade;
