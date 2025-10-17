import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Index = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation - in real app you'd authenticate
    if (email && password) {
      navigate("/welcome");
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

        {/* Login Form */}
        <div
          className="bg-white mx-auto mt-[169px] rounded-lg pt-[47px] pl-[60px] pr-[55px] pb-[48px]
                     sm:px-16 w-[580px] relative flex flex-col z-20 max-md:w-[90%] max-lg:z-0"
        >
          <h1
            style={{
              fontFamily: "Sohne",
              fontWeight: 700,
              fontSize: "40px",
              lineHeight: "32px",
              letterSpacing: "0.4px",
              textTransform: "uppercase",
              color: "#000000",
              display: "block",
              margin: "0 0 25px 0",
              padding: 0,
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
            }}
          >
            LOGIN
          </h1>

          <form
            onSubmit={handleLogin}
            className="space-y-6 flex flex-col flex-1 font-MaisonNeue font-[400]"
          >
            <div className="space-y-[13px]">
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 font-MaisonNeue font-[400] placeholder:MaisonNeue placeholder:font-[400] 
                      border border-black rounded text-black"
                  required
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 font-MaisonNeue font-[400] placeholder:MaisonNeue placeholder:font-[400]
                   border border-black rounded text-base text-black"
                  required
                />
                <div className="text-right mt-1">
                  <button
                    type="button"
                    className="font-MaisonNeue font-[400] text-[16px] leading-[20px] text-[#757575] hover:text-gray-700 mt-[9px]"
                  >
                    Forgot password
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="font-MaisonNeue font-[500] text-[16px] tracking-[0] bg-brand-green-bright-2 w-full text-black py-3 rounded 
                          border border-brand-green-bright-2 hover:opacity-90 transition-colors mt-[23px]"
            >
              Sign In →
            </button>
          </form>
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
export default Index;
