import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, FileText, Monitor, Settings, Users, MapPin, Search, BarChart3, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";


const Export = () => {
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);


  const renderCoverPage = () => (
    <div className="bg-white w-full h-full p-12 relative">
      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-start pl-12">
        {/* LocaliQ Logo above title */}
        <div className="flex items-center gap-4 mb-8">
          <img 
            src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
            alt="LocaliQ Logo" 
            className="w-12"
          />
          <span className="text-4xl font-semibold text-gray-900">LocaliQ</span>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-relaxed tracking-normal whitespace-pre-line" style={{fontKerning: 'normal'}}>{`Pristine Pool Services\nLocaliQ Grader Report`}</h1>
        <p className="text-gray-600">Aug 1, 2024</p>
      </div>

      {/* Bottom Right Logo */}
      <div className="absolute bottom-12 right-12 flex items-center gap-4">
        <img 
          src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
          alt="LocaliQ Logo" 
          className="w-12"
        />
        <span className="text-3xl font-semibold text-gray-900">LocaliQ</span>
      </div>
    </div>
  );

  const renderReportPage = () => (
    <div className="bg-white w-full h-full p-8 relative">
      {/* Header with Score */}
      <div className="flex items-start gap-8 mb-8">
        <div className="flex flex-col items-center">
          <div className="relative w-24 h-24 mb-2">
            {/* Circular progress */}
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#fbbf24"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${62 * 2.51} 251`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-900">62</span>
            </div>
          </div>
          <span className="text-sm font-[500] text-gray-600">AVERAGE</span>
        </div>
        
        <div className="flex-1">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Grader score of 62</strong> indicates an average overall digital health. <strong>43 percent of businesses in Home & Home Improvement</strong> have a higher score. This business may not be doing enough to drive traffic or promote its brand due to the gaps in <strong>advertising tactics</strong>. Also, it may not be driving enough visitors on search engines due to the issues found with <strong>Search Engine Optimization</strong>. Finally, it might not be building enough relationships on social sites due to the issues found with <strong>Social Presence</strong>.
          </p>
        </div>
      </div>

      {/* Grading Cards Grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {/* Website Build */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-end mb-3">
            <div className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-xs font-semibold text-gray-900">GOOD</span>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
              <Monitor className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Website Build</h3>
          </div>
          <p className="text-xs text-gray-600 mb-4">
            A professionally designed, mobile-responsive website helps you get more leads and act as a central destination for your digital identity.
          </p>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="text-sm font-bold text-gray-900">1</span>
              </div>
              <span className="text-xs text-gray-600">Issues</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="text-sm font-bold text-gray-900">6</span>
              </div>
              <span className="text-xs text-gray-600">Optimized</span>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-end mb-3">
            <div className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="text-xs font-semibold text-gray-900">AVERAGE</span>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
              <Settings className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">SEO</h3>
          </div>
          <p className="text-xs text-gray-600 mb-4">
            Get found in search results and local listings, boost your website in organic search results and help drive more local traffic to your business.
          </p>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span>
                <span className="text-sm font-bold text-gray-900">2</span>
              </div>
              <span className="text-xs text-gray-600">Issues</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span>
                <span className="text-sm font-bold text-gray-900">6</span>
              </div>
              <span className="text-xs text-gray-600">Optimized</span>
            </div>
          </div>
        </div>

        {/* Social Presence */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-end mb-3">
            <div className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-xs font-semibold text-gray-900">POOR</span>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
              <Users className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Social Presence</h3>
          </div>
          <p className="text-xs text-gray-600 mb-4">
            Build your brand and reputation on popular social media platforms with compelling posts and engaging regularly with your fans and followers.
          </p>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-sm font-bold text-gray-900">1</span>
            </div>
            <span className="text-xs text-gray-600">Social Profiles</span>
          </div>
        </div>

        {/* Google Business Profile */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-end mb-3">
            <div className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-xs font-semibold text-gray-900">GOOD</span>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
              <MapPin className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Google Business Profile</h3>
          </div>
          <p className="text-xs text-gray-600 mb-4">
            Getting your business listed correctly on Google and relevant online directories helps you get found and drive traffic to your business.
          </p>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="text-sm font-bold text-gray-900">5</span>
              </div>
              <span className="text-xs text-gray-600">Avg. Rating</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="text-sm font-bold text-gray-900">2</span>
              </div>
              <span className="text-xs text-gray-600">Reviews</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="text-sm font-bold text-gray-900">0</span>
              </div>
              <span className="text-xs text-gray-600">Issues</span>
            </div>
          </div>
        </div>

        {/* Advertising */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-end mb-3">
            <div className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-xs font-semibold text-gray-900">POOR</span>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
              <Search className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Advertising</h3>
          </div>
          <p className="text-xs text-gray-600 mb-4">
            Grow your business by staying top of mind with your target audience throughout their buyer journey when they search, surf and socialize.
          </p>
          <div className="flex items-center justify-between text-center">
            <div>
              <div className="text-red-500 mb-1">
                <X className="w-4 h-4 mx-auto" />
              </div>
              <span className="text-xs text-gray-600">Search Ads</span>
            </div>
            <div>
              <div className="text-red-500 mb-1">
                <X className="w-4 h-4 mx-auto" />
              </div>
              <span className="text-xs text-gray-600">Display Ads</span>
            </div>
            <div>
              <div className="text-red-500 mb-1">
                <X className="w-4 h-4 mx-auto" />
              </div>
              <span className="text-xs text-gray-600">Facebook Ads</span>
            </div>
          </div>
        </div>

        {/* Analytics */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-end mb-3">
            <div className="flex items-center gap-1">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-xs font-semibold text-gray-900">GOOD</span>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Analytics</h3>
          </div>
          <p className="text-xs text-gray-600 mb-4">
            It's hard to know what marketing is working to reach your goals. Track your marketing activity and understand what's growing your business.
          </p>
          <div className="text-center">
            <div className="text-green-500 mb-1">
              <Check className="w-4 h-4 mx-auto" />
            </div>
            <span className="text-xs text-gray-600">Analytics</span>
          </div>
        </div>
      </div>

      {/* Bottom Logo */}
      <div className="absolute bottom-8 right-8 flex items-center gap-4">
        <img 
          src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
          alt="LocaliQ Logo" 
          className="w-12"
        />
        <span className="text-3xl font-semibold text-gray-900">LocaliQ</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="export-header sticky top-0 z-50 border-b bg-white p-4 print:hidden">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-black bg-white hover:bg-gray-50 border-gray-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Button>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="secondary" 
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white border-none"
              onClick={() => navigate("/print")}
            >
              <FileText className="h-4 w-4" />
              Export as PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div ref={contentRef} className="max-w-4xl mx-auto space-y-6 py-8 print:max-w-none print:mx-0 print:space-y-0 print:py-0 print:px-0">
          {/* Cover Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            {renderCoverPage()}
          </div>

          {/* Report Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            {renderReportPage()}
          </div>

          {/* Business Benchmark Summary - Additional page as shown in reference */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Business Benchmark Summary</h2>
              <p className="text-sm text-gray-600 mb-8">This section indicates how well business stack up against each other.</p>
              
              {/* Business Comparison Header */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div></div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Pristine Pool Services</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">62</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Rebel Pools and Spas</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">57</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Premier Pools & Spas | Oxford</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-green-500 text-white px-3 py-1 rounded font-bold">93</div>
                </div>
              </div>

              {/* Get Found Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Get Found</div>
                
                {/* Website Build */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-900">Website Build</div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">!</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Search Engine Optimization */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-900">Search Engine Optimization (S...</div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">!</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Social Presence and Engagement */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-900">Social Presence and Engagem...</div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">!</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">!</span>
                    </div>
                  </div>
                </div>

                {/* Google Business Profile */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-900">Google Business Profile</div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>


              {/* Convert & Keep Customers Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Convert & Keep Customers</div>
                
                {/* Analytics */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-900">Analytics</div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Benchmark Section */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Business Benchmark</h2>
              <p className="text-gray-600 mb-8">This section indicates how well business stack up against each other.</p>

              {/* Business Comparison Table */}
              <div className="border border-gray-200">
                {/* Header Row */}
                <div className="grid grid-cols-4 bg-gray-50 border-b border-gray-200">
                  <div className="p-3"></div>
                  <div className="p-3 text-center border-l border-gray-200">
                    <div className="flex flex-col items-center justify-between h-28">
                      <div className="font-semibold text-sm text-gray-900">Pristine Pool Services</div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-xs text-gray-600">Oxford, MS</div>
                        <div className="inline-block bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">62</div>
                      </div>
                    </div>
                    <img
                      src="/lovable-uploads/5afa4819-a5e9-4645-ada9-7856504ba41c.png"
                      alt="Pristine Pool Services website"
                      className="w-full h-36 object-cover rounded border"
                    />
                  </div>
                  <div className="p-3 text-center border-l border-gray-200">
                    <div className="flex flex-col items-center justify-between h-28">
                      <div className="font-semibold text-sm text-gray-900">Rebel Pools and Spas</div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-xs text-gray-600">Oxford, MS</div>
                        <div className="inline-block bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">57</div>
                      </div>
                    </div>
                    <img
                      src="/lovable-uploads/70cb929a-8e62-4e55-af2d-26d78d66fa4a.png"
                      alt="Rebel Pools and Spas website"
                      className="w-full h-36 object-cover rounded border"
                    />
                  </div>
                  <div className="p-3 text-center border-l border-gray-200">
                    <div className="flex flex-col items-center justify-between h-28">
                      <div className="font-semibold text-sm text-gray-900">Premier Pools & Spas | Oxford</div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-xs text-gray-600">Oxford, MS</div>
                        <div className="inline-block bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">93</div>
                      </div>
                    </div>
                    <img
                      src="/lovable-uploads/459893cb-e736-4518-a1aa-19242f2a66c6.png"
                      alt="Premier Pools & Spas website"
                      className="w-full h-36 object-cover rounded border"
                    />
                  </div>
                </div>

                {/* Get Found Section Header */}
                <div className="bg-gray-100 p-3 border-b border-gray-200">
                  <h4 className="font-semibold text-gray-900">Get Found</h4>
                </div>

                {/* Website Build Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 font-[500] text-gray-900 bg-gray-50">Website Build</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="inline-flex items-center justify-center w-6 h-6 bg-green-500 rounded-full text-white text-xs">✓</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="inline-flex items-center justify-center w-6 h-6 bg-yellow-500 rounded-full text-white text-xs">!</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="inline-flex items-center justify-center w-6 h-6 bg-green-500 rounded-full text-white text-xs">✓</div>
                  </div>
                </div>

                {/* Mobile Friendly Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Mobile Friendly</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-red-600">● Not Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                </div>

                {/* Tablet Friendly Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Tablet Friendly</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-red-600">● Not Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                </div>

                {/* Code Quality Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Code Quality</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                </div>

                {/* Sitemap Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Sitemap</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Valid</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Valid</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Valid</div>
                  </div>
                </div>

                {/* Images Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Images</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                </div>

                {/* Alternative Text Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Alternative Text</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-red-600">● Issues Detected</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                </div>

                {/* Website Size Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">Website Size</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● 29+ pages found (5 pages tested)</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● 4+ pages found (4 pages tested)</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● 66+ pages found (5 pages tested)</div>
                  </div>
                </div>

                {/* CMS Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">CMS</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● WordPress</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● Not Detected</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● WordPress</div>
                  </div>
                </div>

                {/* E-Commerce Row */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <div className="p-3 text-sm text-gray-700">E-Commerce</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● Not Detected</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● Not Detected</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-gray-600">● Amazon Webstore</div>
                  </div>
                </div>

                {/* Live Chat Row */}
                <div className="grid grid-cols-4">
                  <div className="p-3 text-sm text-gray-700">Live Chat</div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="p-3 text-left border-l border-gray-200">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Benchmark Summary Continuation - SEO Details */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              
              {/* Business Comparison Header */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div></div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Pristine Pool Services</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">62</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Rebel Pools and Spas</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">57</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Premier Pools & Spas | Oxford</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-green-500 text-white px-3 py-1 rounded font-bold">93</div>
                </div>
              </div>

              {/* Get Found Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Get Found</div>
                
                {/* Search Engine Optimization Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Search Engine Optimization (S...</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-xs font-bold text-white">!</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Content</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                </div>

                {/* Titles and Descriptions */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Titles and Descriptions</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Issues Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                </div>

                {/* Headings */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Headings</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● No Issues</div>
                  </div>
                </div>

                {/* SSL (HTTPS) */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">SSL (HTTPS)</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Secure</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Secure</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Secure</div>
                  </div>
                </div>

                {/* Internal Links */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Internal Links</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Optimized</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Issues Detected</div>
                  </div>
                </div>

                {/* Backlinks */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Backlinks</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● From website to website</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● From website to website</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● 4481 from website 713 to website</div>
                  </div>
                </div>

                {/* Broken Links */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Broken Links</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● None</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● None</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● None</div>
                  </div>
                </div>

                {/* Domain Age */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Domain Age</div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● Aug. 2014</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● Dec. 2016</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● May. 2003</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Benchmark Summary - Social Presence and Engagement */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              
              {/* Business Comparison Header */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div></div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Pristine Pool Services</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">62</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Rebel Pools and Spas</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">57</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Premier Pools & Spas | Oxford</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-green-500 text-white px-3 py-1 rounded font-bold">93</div>
                </div>
              </div>

              {/* Get Found Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Get Found</div>
                
                {/* Social Presence and Engagement Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Social Presence and Engagem...</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-xs font-bold text-white">!</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Facebook Page */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Facebook Page</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Unable to verify</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● 243 likes</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Found: Unable to verify</div>
                  </div>
                </div>

                {/* X (Twitter) Profile */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">X (Twitter) Profile</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">LinkedIn</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                 {/* Snapchat */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Snapchat</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Business Profile Details Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              
              {/* Business Comparison Header */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div></div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Pristine Pool Services</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">62</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Rebel Pools and Spas</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">57</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Premier Pools & Spas | Oxford</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-green-500 text-white px-3 py-1 rounded font-bold">93</div>
                </div>
              </div>

              {/* Get Found Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Get Found</div>
                
                {/* Google Business Profile Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Google Business Profile</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Business Profile */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Business Profile</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Business Name */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Business Name</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Business Website */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Business Website</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Business Phone */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Business Phone</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Business Address */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Business Address</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Business Hours</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Average Rating */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Average Rating</div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★★★★★</span>
                      <span className="text-xs text-gray-600">5.0</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★★★★☆</span>
                      <span className="text-xs text-gray-600">4.0</span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★★★★★</span>
                      <span className="text-xs text-gray-600">5.0</span>
                    </div>
                  </div>
                </div>

                {/* Google Reviews */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Google Reviews</div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● 2 reviews</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● 13 reviews</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● 1 review</div>
                  </div>
                </div>

                {/* Photos */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Photos</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scale Your Business - Search Advertising Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              
              {/* Business Comparison Header */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div></div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Pristine Pool Services</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">62</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Rebel Pools and Spas</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">57</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Premier Pools & Spas | Oxford</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-green-500 text-white px-3 py-1 rounded font-bold">93</div>
                </div>
              </div>

              {/* Scale Your Business Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Scale Your Business</div>
                
                {/* Search Advertising Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Search Advertising</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Search advertising */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Search advertising</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Detected</div>
                  </div>
                </div>

                {/* Example Google search phrases */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-start">
                  <div className="font-[500] text-gray-700 pl-4">Example Google search phrases:</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-600">● pool companies near me, pool service, pool maintenance services, pool repair near me, pool cleaning, pool contractors near me</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scale Your Business - Display Advertising & Convert Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10">
              
              {/* Business Comparison Header */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div></div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Pristine Pool Services</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">62</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Rebel Pools and Spas</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-yellow-500 text-white px-3 py-1 rounded font-bold">57</div>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Premier Pools & Spas | Oxford</h3>
                  <p className="text-sm text-gray-600 mb-2">Oxford, MS</p>
                  <div className="inline-block bg-green-500 text-white px-3 py-1 rounded font-bold">93</div>
                </div>
              </div>

              {/* Scale Your Business Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Scale Your Business</div>
                
                {/* Display Advertising Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Display Advertising</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Google Display Network */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Google Display Network</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                </div>

                {/* Facebook Advertising Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Facebook Advertising</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Facebook Pixel */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Facebook Pixel</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                </div>

                {/* Facebook Ads */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Facebook Ads</div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-red-600">● Not Detected</div>
                  </div>
                </div>
              </div>

              {/* Convert & Keep Customers Section */}
              <div className="mb-6">
                <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 mb-2">Convert & Keep Customers</div>
                
                {/* Analytics Header */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center bg-gray-50">
                  <div className="font-semibold text-gray-900">Analytics</div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Google Analytics */}
                <div className="grid grid-cols-4 gap-4 py-2 border-b border-gray-200 items-center">
                  <div className="font-[500] text-gray-700 pl-4">Google Analytics</div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Google Analytics</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Google Analytics</div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-green-600">● Google Analytics</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Solutions Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10 relative">
              
              <h2 className="text-2xl font-semibold text-gray-900 mb-8">Recommended Solutions</h2>

              {/* Get Found Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Get Found</h3>
                <div className="grid grid-cols-5 gap-6">
                  {/* SEO - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <Search className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">SEO</span>
                  </div>
                  
                  {/* Websites - Not recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-3">
                      <Monitor className="w-8 h-8 text-gray-300" />
                    </div>
                    <span className="text-sm font-[500] text-gray-400">Websites</span>
                  </div>
                  
                  {/* Social Media Marketing - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <Users className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Social Media<br />Marketing</span>
                  </div>
                  
                  {/* Creative Services - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Creative Services</span>
                  </div>
                  
                  {/* Premium Listings - Not recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-3">
                      <MapPin className="w-8 h-8 text-gray-300" />
                    </div>
                    <span className="text-sm font-[500] text-gray-400">Premium Listings</span>
                  </div>
                </div>
              </div>

              {/* Scale Your Business Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Scale Your Business</h3>
                <div className="grid grid-cols-6 gap-6">
                  {/* SMO - Not recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-3">
                      <Settings className="w-8 h-8 text-gray-300" />
                    </div>
                    <span className="text-sm font-[500] text-gray-400">SMO</span>
                  </div>
                  
                  {/* Search Ads - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <Search className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Search Ads</span>
                  </div>
                  
                  {/* Targeted Display - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Targeted Display</span>
                  </div>
                  
                  {/* Social Ads - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <Users className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Social Ads</span>
                  </div>
                  
                  {/* YouTube Ads - Not recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="w-8 h-8 text-gray-300" />
                    </div>
                    <span className="text-sm font-[500] text-gray-400">YouTube Ads</span>
                  </div>
                  
                  {/* Targeted Email Marketing - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Targeted Email<br />Marketing</span>
                  </div>
                </div>
              </div>

              {/* Convert & Keep Customers Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Convert & Keep Customers</h3>
                <div className="grid grid-cols-6 gap-6">
                  {/* Tech by LocaliQ - Not recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-3">
                      <Settings className="w-8 h-8 text-gray-300" />
                    </div>
                    <span className="text-sm font-[500] text-gray-400">Tech by LocaliQ</span>
                  </div>
                  
                  {/* Chat - Recommended */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="w-8 h-8 text-gray-700" />
                    </div>
                    <span className="text-sm font-[500] text-gray-900">Chat</span>
                  </div>
                </div>
              </div>

              {/* Bottom Logo */}
              <div className="absolute bottom-8 right-8 flex items-center gap-4">
                <img 
                  src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
                  alt="LocaliQ Logo" 
                  className="w-12"
                />
                <span className="text-3xl font-semibold text-gray-900">LocaliQ</span>
              </div>
            </div>
          </div>

          {/* Search Ads - Estimate Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10 relative">
              
              <div className="text-right mb-8">
                <h2 className="text-2xl font-semibold text-gray-900">Search Ads - Estimate</h2>
                <p className="text-sm text-gray-600">Pools and Spas / Home & Home Improvement</p>
              </div>

              <div className="grid grid-cols-5 gap-8">
                {/* Left Side - Search Ads Description - Takes 2 columns */}
                <div className="col-span-2 space-y-6">
                  {/* Search Ads Icon and Title */}
                  <div className="flex flex-col items-start space-y-3">
                    <div className="w-20 h-20 flex items-center justify-center">
                      <Search className="w-16 h-16 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Search Ads</h3>
                      
                      {/* Description */}
                      <div className="text-sm text-gray-700 leading-relaxed mb-6">
                        <p>
                          Search ads are powered by proprietary technology that optimizes a single campaign budget across multiple search engines. Our platform automatically drives traffic to the best keywords and publishers.
                        </p>
                      </div>

                      {/* Key Benefits Section */}
                      <div>
                        <h4 className="text-base font-semibold text-gray-900 mb-3">Key Benefits</h4>
                        <ul className="space-y-3 text-sm text-gray-700">
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Proprietary technology:</span> Your budget is automatically optimized to drive traffic to the top keywords and publishers, resulting in an average of 20% lower cost per lead and 13% lower cost per click.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Data-Driven Keywords:</span> keyword data from 2,994 search ad campaigns run is used to customize a list of keywords based on your industry and geographic market.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Reporting & Lead Management:</span> View real-time data like site visits, forms submitted, and recorded calls. Chat by LocaliQ provides additional AI-powered lead management solutions.
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Geo Targeting and Investment Table - Takes 3 columns */}
                <div className="col-span-3 space-y-6">
                  {/* Geo Targeting Section */}
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-2">Geo Targeting</h4>
                    <p className="text-sm text-gray-600 mb-4">30 miles radius from 2068 Pebble Creek LOOP, Oxford, MS 38655-1810</p>
                    
                    <div className="text-right mb-4 space-y-1">
                      <p className="text-xs text-gray-500">Est. Audience Size: 330,600</p>
                      <p className="text-xs text-gray-500">Est. Population within Selected Area: 60,637</p>
                    </div>
                    
                    {/* Map */}
                    <div className="border border-gray-200 rounded overflow-hidden mb-6">
                      <img 
                        src="/lovable-uploads/f0747e54-aa66-48a7-be58-48efdcd926b6.png" 
                        alt="Map with geo targeting radius" 
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  </div>

                  {/* Investment Table */}
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-3">Recommended Investment with Average Campaign Statistics *</h4>
                    
                    <div className="border border-gray-300 overflow-hidden bg-white">
                      {/* Table Header */}
                      <div className="grid grid-cols-3 bg-gray-100 border-b border-gray-300">
                        <div className="p-2 text-center font-semibold text-sm text-gray-900 border-r border-gray-300">Representative</div>
                        <div className="p-2 text-center font-semibold text-sm text-gray-900 border-r border-gray-300">Competitive</div>
                        <div className="p-2 text-center font-semibold text-sm text-gray-900">Prominent</div>
                      </div>

                      {/* Impressions Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Impressions:</div>
                          <div className="text-xs text-gray-700">409 - 2,771</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Impressions:</div>
                          <div className="text-xs text-gray-700">1,836 - 4,730</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Impressions:</div>
                          <div className="text-xs text-gray-700">3,043 - 6,329</div>
                        </div>
                      </div>

                      {/* Clicks Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Clicks:</div>
                          <div className="text-xs text-gray-700">16 - 129</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Clicks:</div>
                          <div className="text-xs text-gray-700">111 - 203</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Clicks:</div>
                          <div className="text-xs text-gray-700">144 - 262</div>
                        </div>
                      </div>

                      {/* Click Through Rate Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Click-Through Rate:</div>
                          <div className="text-xs text-gray-700">6.0%</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Click-Through Rate:</div>
                          <div className="text-xs text-gray-700">4.9%</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Click-Through Rate:</div>
                          <div className="text-xs text-gray-700">4.4%</div>
                        </div>
                      </div>

                      {/* Cost per Click Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Click:</div>
                          <div className="text-xs text-gray-700">$6.04 - $11.62</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Click:</div>
                          <div className="text-xs text-gray-700">$7.86 - $14.41</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Click:</div>
                          <div className="text-xs text-gray-700">$8.50 - $18.78</div>
                        </div>
                      </div>

                      {/* Leads Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Leads:</div>
                          <div className="text-xs text-gray-700">8 - 13</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Leads:</div>
                          <div className="text-xs text-gray-700">17 - 21</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Leads:</div>
                          <div className="text-xs text-gray-700">18 - 26</div>
                        </div>
                      </div>

                      {/* Cost per Lead Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Lead:</div>
                          <div className="text-xs text-gray-700">$50 - $72</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Lead:</div>
                          <div className="text-xs text-gray-700">$76 - $94</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Lead:</div>
                          <div className="text-xs text-gray-700">$82 - $128</div>
                        </div>
                      </div>

                      {/* Total Investment Row */}
                      <div className="grid grid-cols-3 bg-white border-t-2 border-gray-400">
                        <div className="p-2 text-center font-bold text-lg text-gray-900 border-r border-gray-300">$650</div>
                        <div className="p-2 text-center font-bold text-lg text-gray-900 border-r border-gray-300">$1,600</div>
                        <div className="p-2 text-center font-bold text-lg text-gray-900">$2,900</div>
                      </div>
                    </div>
                    
                    {/* Disclaimer under table */}
                    <div className="mt-4 text-xs text-gray-500">
                      * All estimates are per month. The statistics are competitive assessments based on industry averages and cannot be taken as true actual performance. 
                      These expectations can be used as a benchmark for your campaign, individual campaign performance will vary.
                    </div>
                  </div>
                </div>
              </div>

              {/* LocaliQ Logo */}
              <div className="absolute bottom-8 left-8 flex items-center gap-2">
                <img 
                  src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
                  alt="LocaliQ Logo" 
                  className="h-8 w-auto"
                />
                <span className="text-2xl font-semibold text-gray-900">LocaliQ</span>
              </div>
            </div>
          </div>

          {/* Social Ads - Estimate Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10 relative">
              
              <div className="text-right mb-8">
                <h2 className="text-2xl font-semibold text-gray-900">Social Ads - Estimate</h2>
                <p className="text-sm text-gray-600">Pools and Spas / Home & Home Improvement</p>
              </div>

              <div className="grid grid-cols-5 gap-8">
                {/* Left Side - Social Ads Description - Takes 2 columns */}
                <div className="col-span-2 space-y-6">
                  {/* Social Ads Icon and Title */}
                  <div className="flex flex-col items-start space-y-3">
                    <div className="w-20 h-20 flex items-center justify-center">
                      <Users className="w-16 h-16 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Social Ads</h3>
                      
                      {/* Description */}
                      <div className="text-sm text-gray-700 leading-relaxed mb-6">
                        <p>
                          Our proprietary technology optimizes your budget across multiple social platforms and amplifies your Search Ads investment, all to help achieve your business goals and drive more results from your dollars.
                        </p>
                      </div>

                      {/* Key Benefits Section */}
                      <div>
                        <h4 className="text-base font-semibold text-gray-900 mb-3">Key Benefits</h4>
                        <ul className="space-y-3 text-sm text-gray-700">
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Ad strategy creation:</span> Your custom advertising strategy with us is unique to your business goals.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Social advertising experts:</span> Our team of experts is skilled in the complexities across social advertising to optimize your campaigns around ad creative, audience targeting, and more.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Machine learning technology:</span> Our proprietary technology makes automatic improvements to achieve goals and level up with the social landscape.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Results-oriented reporting:</span> Metrics show exactly how your ad dollars are performing and every contact from your campaign is stored for easy follow-up.
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Geo Targeting and Investment Table - Takes 3 columns */}
                <div className="col-span-3 space-y-6">
                  {/* Geo Targeting Section */}
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-2">Geo Targeting</h4>
                    <p className="text-sm text-gray-600 mb-4">30 miles radius from 2068 Pebble Creek LOOP, Oxford, MS 38655-1810</p>
                    
                    <div className="text-right mb-4">
                      <p className="text-xs text-gray-500">Est. Population within Selected Area: 20,885</p>
                    </div>
                    
                    {/* Map */}
                    <div className="border border-gray-200 rounded overflow-hidden mb-6">
                      <img 
                        src="/lovable-uploads/f0747e54-aa66-48a7-be58-48efdcd926b6.png" 
                        alt="Map with geo targeting radius" 
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  </div>

                  {/* Marketing Objectives and Demographics */}
                  <div className="grid grid-cols-2 gap-6 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Marketing Objectives</h4>
                      <p className="text-xs text-gray-600">Facebook Lead Ads</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Tactics</h4>
                      <p className="text-xs text-gray-600">Facebook Lead Ads</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Demographics</h4>
                      <div className="text-xs text-gray-600">
                        <p className="mb-1"><span className="font-semibold">Age:</span></p>
                        <p>25-34, 35-44, 45-54 years</p>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">
                        <p className="mb-1"><span className="font-semibold">Gender:</span></p>
                        <p>ALL 54%</p>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">
                        <p className="mb-1"><span className="font-semibold">Estimated Audience Size:</span></p>
                        <p>19,000</p>
                      </div>
                    </div>
                  </div>

                  {/* Investment Table */}
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-3">Recommended Investment with Average Campaign Statistics *</h4>
                    
                    <div className="border border-gray-300 overflow-hidden bg-white">
                      {/* Table Header */}
                      <div className="grid grid-cols-3 bg-gray-100 border-b border-gray-300">
                        <div className="p-2 text-center font-semibold text-sm text-gray-900 border-r border-gray-300">Representative</div>
                        <div className="p-2 text-center font-semibold text-sm text-gray-900 border-r border-gray-300">Competitive</div>
                        <div className="p-2 text-center font-semibold text-sm text-gray-900">Prominent</div>
                      </div>

                      {/* Daily Reach Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Daily Reach:</div>
                          <div className="text-xs text-gray-700">300 - 1,400</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Daily Reach:</div>
                          <div className="text-xs text-gray-700">1,100 - 2,800</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Daily Reach:</div>
                          <div className="text-xs text-gray-700">1,900 - 4,100</div>
                        </div>
                      </div>

                      {/* Monthly Impressions Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Monthly Impressions:</div>
                          <div className="text-xs text-gray-700">11,582 - 41,504</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Monthly Impressions:</div>
                          <div className="text-xs text-gray-700">44,594 - 84,661</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Monthly Impressions:</div>
                          <div className="text-xs text-gray-700">69,500 - 126,230</div>
                        </div>
                      </div>

                      {/* Monthly Clicks Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Monthly Clicks:</div>
                          <div className="text-xs text-gray-700">407 - 803</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Monthly Clicks:</div>
                          <div className="text-xs text-gray-700">837 - 1,542</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Monthly Clicks:</div>
                          <div className="text-xs text-gray-700">1,234 - 1,818</div>
                        </div>
                      </div>

                      {/* Cost per Thousand Impressions Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Thousand Impressions:</div>
                          <div className="text-xs text-gray-700">$35 - $42</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Thousand Impressions:</div>
                          <div className="text-xs text-gray-700">$31 - $42</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Thousand Impressions:</div>
                          <div className="text-xs text-gray-700">$31 - $40</div>
                        </div>
                      </div>

                      {/* Cost per Click Row */}
                      <div className="grid grid-cols-3 border-b border-gray-200">
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Click:</div>
                          <div className="text-xs text-gray-700">$2.20 - $3.31</div>
                        </div>
                        <div className="p-2 border-r border-gray-300">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Click:</div>
                          <div className="text-xs text-gray-700">$2.17 - $3.22</div>
                        </div>
                        <div className="p-2">
                          <div className="font-semibold text-xs text-gray-900 mb-0.5">Cost per Click:</div>
                          <div className="text-xs text-gray-700">$2.09 - $3.50</div>
                        </div>
                      </div>

                      {/* Total Investment Row */}
                      <div className="grid grid-cols-3 bg-white border-t-2 border-gray-400">
                        <div className="p-2 text-center font-bold text-lg text-gray-900 border-r border-gray-300">$1,350</div>
                        <div className="p-2 text-center font-bold text-lg text-gray-900 border-r border-gray-300">$2,700</div>
                        <div className="p-2 text-center font-bold text-lg text-gray-900">$3,600</div>
                      </div>
                    </div>
                    
                    {/* Disclaimer under table */}
                    <div className="mt-4 text-xs text-gray-500">
                      * All estimates are per month. The statistics are competitive assessments based on industry averages and cannot be taken as true actual performance. 
                      These expectations can be used as a benchmark for your campaign, individual campaign performance will vary.
                    </div>
                  </div>
                </div>
              </div>

              {/* LocaliQ Logo */}
              <div className="absolute bottom-8 left-8 flex items-center gap-2">
                <img 
                  src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
                  alt="LocaliQ Logo" 
                  className="h-8 w-auto"
                />
                <span className="text-2xl font-semibold text-gray-900">LocaliQ</span>
              </div>
            </div>
          </div>

          {/* Chat - Estimate Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10 relative">
              
              <div className="text-right mb-8">
                <h2 className="text-2xl font-semibold text-gray-900">Chat</h2>
              </div>

              <div className="grid grid-cols-5 gap-8">
                {/* Left Side - Chat Description - Takes 3 columns */}
                <div className="col-span-3 space-y-6">
                  {/* Chat Icon and Title */}
                  <div className="flex flex-col items-start space-y-3">
                    <div className="w-20 h-20 flex items-center justify-center">
                      <div className="w-16 h-16 border-2 border-gray-600 rounded-lg flex items-center justify-center">
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Chat</h3>
                      
                      {/* Chat Software Description */}
                      <div className="mb-6">
                        <h4 className="text-base font-semibold text-gray-900 mb-3">Chat Software</h4>
                        <div className="text-sm text-gray-700 leading-relaxed">
                          <p>
                            Chat maximizes the marketing dollars you are spending to drive visitors to your site by engaging consumers and guiding them toward becoming a customer. Our team will create scripts, train automated or live agents, and send you leads, all in real-time.
                          </p>
                        </div>
                      </div>

                      {/* Key Benefits Section */}
                      <div>
                        <h4 className="text-base font-semibold text-gray-900 mb-3">Key Benefits</h4>
                        <ul className="space-y-3 text-sm text-gray-700">
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Full-service chat support:</span> Outsource your chat management, giving you a leg up on your competition.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">24/7 lead generation:</span> Answer standard customer service questions while collecting visitor contact information and chat transcripts that are immediately emailed to you.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Call connect:</span> If customers want answers the chat agent can't provide, agents are trained to encourage an immediate phone connection that they facilitate directly from the chat.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Affordable options:</span> Chat offers multiple pricing options to fit your business' unique needs.
                            </div>
                          </li>
                          <li className="flex items-start">
                            <span className="inline-block w-1 h-1 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <div>
                              <span className="font-semibold">Detailed reporting:</span> Full chat details and summaries are housed in our leads reporting tool for easy customer follow-up.
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Tactics and Investment - Takes 2 columns */}
                <div className="col-span-2 space-y-6">
                  {/* Tactics and Leads */}
                  <div className="grid grid-cols-1 gap-4 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Tactics</h4>
                      <p className="text-xs text-gray-600">Smart Chatbot Silver</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Leads</h4>
                      <p className="text-xs text-gray-600">Unlimited</p>
                    </div>
                  </div>

                  {/* Recommended Investment */}
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-3">Recommended Investment *</h4>
                    
                    <div className="border border-gray-300 overflow-hidden bg-white">
                      {/* Budget Header */}
                      <div className="bg-gray-100 border-b border-gray-300 p-4 text-center">
                        <div className="font-semibold text-sm text-gray-900">BUDGET</div>
                      </div>

                      {/* Budget Amount */}
                      <div className="p-6 text-center">
                        <div className="text-2xl font-bold text-gray-900">$90</div>
                      </div>
                    </div>
                    
                    {/* Disclaimer under table */}
                    <div className="mt-4 text-xs text-gray-500">
                      * All estimates are per month. The statistics are competitive assessments based on industry averages and cannot be taken as true actual performance. 
                      These expectations can be used as a benchmark for your campaign, individual campaign performance will vary.
                    </div>
                  </div>
                </div>
              </div>

              {/* LocaliQ Logo */}
              <div className="absolute bottom-8 left-8 flex items-center gap-2">
                <img 
                  src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
                  alt="LocaliQ Logo" 
                  className="h-8 w-auto"
                />
                <span className="text-2xl font-semibold text-gray-900">LocaliQ</span>
              </div>
            </div>
          </div>

          {/* Recommended Investment Summary Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10 relative">
              
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900">Recommended Investment Summary</h2>
              </div>

              <div className="max-w-4xl">
                {/* Summary Table */}
                <div className="border border-gray-300 overflow-hidden bg-white">
                  {/* Table Header */}
                  <div className="grid grid-cols-3 bg-gray-100 border-b border-gray-300">
                    <div className="p-4 text-left font-semibold text-sm text-gray-900 border-r border-gray-300">Campaign</div>
                    <div className="p-4 text-center font-semibold text-sm text-gray-900 border-r border-gray-300">Objectives</div>
                    <div className="p-4 text-center font-semibold text-sm text-gray-900">Price Per Cycle</div>
                  </div>

                  {/* Search Ads Row */}
                  <div className="grid grid-cols-3 border-b border-gray-200 bg-white">
                    <div className="p-4 border-r border-gray-300">
                      <div className="text-sm text-gray-900">Search Ads - Estimate ( 4 cycles )</div>
                    </div>
                    <div className="p-4 text-center border-r border-gray-300">
                      <div className="text-sm text-gray-900">Contacts</div>
                    </div>
                    <div className="p-4 text-center">
                      <div className="text-sm text-gray-900">$1,600</div>
                    </div>
                  </div>

                  {/* Social Ads Row */}
                  <div className="grid grid-cols-3 border-b border-gray-200 bg-white">
                    <div className="p-4 border-r border-gray-300">
                      <div className="text-sm text-gray-900">Social Ads - Estimate ( 4 cycles )</div>
                    </div>
                    <div className="p-4 text-center border-r border-gray-300">
                      <div className="text-sm text-gray-900">Contacts</div>
                    </div>
                    <div className="p-4 text-center">
                      <div className="text-sm text-gray-900">$2,700</div>
                    </div>
                  </div>

                  {/* Chat Row */}
                  <div className="grid grid-cols-3 border-b border-gray-200 bg-white">
                    <div className="p-4 border-r border-gray-300">
                      <div className="text-sm text-gray-900">Chat ( 6 cycles )</div>
                    </div>
                    <div className="p-4 text-center border-r border-gray-300">
                      <div className="text-sm text-gray-900">-</div>
                    </div>
                    <div className="p-4 text-center">
                      <div className="text-sm text-gray-900">$90</div>
                    </div>
                  </div>

                  {/* Total Row */}
                  <div className="grid grid-cols-3 bg-gray-100 border-t border-gray-300">
                    <div className="p-4 border-r border-gray-300">
                      <div className="text-sm font-semibold text-gray-900">Total</div>
                    </div>
                    <div className="p-4 text-center border-r border-gray-300">
                      <div className="text-sm text-gray-900">-</div>
                    </div>
                    <div className="p-4 text-center">
                      <div className="text-sm font-semibold text-gray-900">$4,390</div>
                    </div>
                  </div>
                </div>
                
                {/* Disclaimer under table */}
                <div className="mt-4 text-xs text-gray-500">
                  * All estimates are per cycle. The statistics are estimated expectations based on industry averages and cannot be taken to infer actual performance. 
                  These expectations can be used as a benchmark for your campaign, individual campaign performance will vary.
                </div>
              </div>

              {/* LocaliQ Logo */}
              <div className="absolute bottom-8 right-8 flex items-center gap-4">
                <img 
                  src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
                  alt="LocaliQ Logo" 
                  className="w-12"
                />
                <span className="text-3xl font-semibold text-gray-900">LocaliQ</span>
              </div>
            </div>
          </div>

          {/* Pools and Spas Category Insights Page */}
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden transform scale-95 hover:scale-100 transition-transform w-[794px] h-[1123px] print-a4">
            <div className="bg-white w-full h-full p-10 relative">
              
              <div className="w-[70%] mx-auto">
                {/* Title and Description */}
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Pools and Spas<br />Category Insights</h2>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Our network covers 95% of the places people search so you can get found across all major search engines and social media platforms.
                  </p>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-3 gap-4">
                  {/* Total SEM Campaigns */}
                  <div className="border border-gray-300 rounded p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-6 h-6 bg-gray-600 rounded transform rotate-12" style={{clipPath: 'polygon(20% 0%, 100% 20%, 80% 100%, 0% 80%)'}}>
                          <div className="w-full h-full bg-gray-600" style={{clipPath: 'polygon(30% 30%, 70% 30%, 70% 70%, 30% 70%)'}}></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">4,404</div>
                    <div className="text-xs text-gray-600 leading-tight">Total SEM Campaigns in Pools and Spas*</div>
                  </div>

                  {/* Click Through Rate */}
                  <div className="border border-gray-300 rounded p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-gray-600 rounded-full relative">
                          <div className="absolute inset-1 border border-gray-600 rounded-full">
                            <div className="absolute inset-1 bg-gray-600 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">2.9% - 6.3%</div>
                    <div className="text-xs text-gray-600 leading-tight">Click Through Rate in Pools and Spas*</div>
                  </div>

                  {/* Cost Per Click */}
                  <div className="border border-gray-300 rounded p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-gray-600 rounded-full relative">
                          <div className="absolute inset-1 border border-gray-600 rounded-full">
                            <div className="absolute inset-1 bg-gray-600 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">$1.22 - $8.21</div>
                    <div className="text-xs text-gray-600 leading-tight">Cost Per Click in Pools and Spas*</div>
                  </div>

                  {/* Local Leads Delivered */}
                  <div className="border border-gray-300 rounded p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-gray-600 rounded relative">
                          <div className="absolute bottom-1 left-1 right-1 h-1 bg-gray-600"></div>
                          <div className="absolute bottom-2 left-2 right-2 h-1 bg-gray-600"></div>
                          <div className="absolute bottom-3 left-3 right-1 h-1 bg-gray-600"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">285 Million</div>
                    <div className="text-xs text-gray-600 leading-tight">Local Leads Delivered*</div>
                  </div>

                  {/* USA Today Network */}
                  <div className="border border-gray-300 rounded p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="flex space-x-0.5">
                          <div className="w-1.5 h-4 bg-gray-600 rounded-full"></div>
                          <div className="w-1.5 h-4 bg-gray-600 rounded-full"></div>
                          <div className="w-1.5 h-4 bg-gray-600 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">125 Million</div>
                    <div className="text-xs text-gray-600 leading-tight">Consumers a Month as Part of the USA Today Network*</div>
                  </div>

                  {/* Campaign Cycles */}
                  <div className="border border-gray-300 rounded p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-6 h-6 bg-gray-600 rounded transform rotate-12" style={{clipPath: 'polygon(20% 0%, 100% 20%, 80% 100%, 0% 80%)'}}>
                          <div className="w-full h-full bg-gray-600" style={{clipPath: 'polygon(30% 30%, 70% 30%, 70% 70%, 30% 70%)'}}></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">3 Million+</div>
                    <div className="text-xs text-gray-600 leading-tight">Total Campaign Cycles Run*</div>
                  </div>
                </div>
              </div>

              {/* Bottom Section with Logo and Fine Print */}
              <div className="absolute bottom-8 left-0 right-0 flex justify-between items-end px-8">
                {/* LocaliQ Logo */}
                <div className="flex items-center gap-2">
                  <img 
                    src="/lovable-uploads/80d89cee-ccd3-432e-8333-8cd29bd98c58.png" 
                    alt="LocaliQ Logo" 
                    className="h-8 w-auto"
                  />
                  <span className="text-2xl font-semibold text-gray-900">LocaliQ</span>
                </div>

                {/* Fine Print on Right */}
                <div className="text-xs text-gray-500 text-right max-w-md">
                  *A look back delivered cross-campaign from January 2021 to USA Today Network All all the campaigns. A 2017 LUMA Partners. A typical click
                  cost of campaigns as part of the USA Today Network fall all of the campaigns. A typical click of 3,015 campaigns over six years of USA Today
                  Network cross-campaign effectiveness studies spanning in sample.
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Export;