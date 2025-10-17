import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Check,
  X,
  Info,
  Search,
  Globe,
  Share2,
  Palette,
  MapPin,
  Target,
  Monitor,
  Eye,
  Youtube,
  Mail,
  MessageSquare,
  Edit3,
  Megaphone,
  BarChart3,
  Heart,
  ExternalLink,
  Zap,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
const Dashboard = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const businessName = searchParams.get("businessName") || "YOURWEBSITE.COM";
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [showCompetitors, setShowCompetitors] = useState(false);
  const [isLoadingCompetitors, setIsLoadingCompetitors] = useState(false);
  const [showScanButton, setShowScanButton] = useState(false);
  const [showEstimateModal, setShowEstimateModal] = useState(false);
  const [estimateStep, setEstimateStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedEstimateType, setSelectedEstimateType] = useState("xmo");
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [modalSelectedSolutions, setModalSelectedSolutions] = useState<
    string[]
  >(["seo", "social-media", "listings", "search-ads", "social-ads", "dash"]); // Default checked items
  const [showCategoryEditModal, setShowCategoryEditModal] = useState(false);
  const [secondaryCategories, setSecondaryCategories] = useState<string[]>([]);
  const [showSecondaryCategory, setShowSecondaryCategory] = useState(false);
  const [isFetchingSolutions, setIsFetchingSolutions] = useState(false);
  const [showSolutions, setShowSolutions] = useState(false);
  const [showRecommendedSolutions, setShowRecommendedSolutions] =
    useState(false);
  const [selectedSolutions, setSelectedSolutions] = useState<string[]>([]);
  const [showConfigSidebar, setShowConfigSidebar] = useState(false);
  const [configSolution, setConfigSolution] = useState<string | null>(null);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showReviewKeywords, setShowReviewKeywords] = useState(false);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [keywordFilter, setKeywordFilter] = useState("");
  const [showAddKeywords, setShowAddKeywords] = useState(false);
  const [showBulkEdit, setShowBulkEdit] = useState(false);
  const [showSearchAdsConfig, setShowSearchAdsConfig] = useState(false);
  const [showSocialMediaConfig, setShowSocialMediaConfig] = useState(false);
  const [showListingsConfig, setShowListingsConfig] = useState(false);
  const [showInvestmentSummary, setShowInvestmentSummary] = useState(false);
  const [showChatEstimate, setShowChatEstimate] = useState(false);
  const [showSearchAdsEstimate, setShowSearchAdsEstimate] = useState(false);
  const [showInvestmentSidebar, setShowInvestmentSidebar] = useState(false);
  const [showBusinessListing, setShowBusinessListing] = useState(false);
  const [showCustomCompetitorModal, setShowCustomCompetitorModal] =
    useState(false);
  const [showSolutionsSection, setShowSolutionsSection] = useState(false);
  const [showSolutionsSidebar, setShowSolutionsSidebar] = useState(false);
  const [expandedGoals, setExpandedGoals] = useState<string[]>([]);
  const [sideTrigger, setSideTrigger] = useState(false);

  // Clean up the business name for display - remove protocol and trailing slashes
  const displayName = businessName
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "")
    .toUpperCase();
  const modalContent = {
    pageSize: {
      title: "Page Size",
      subtitle: "Medium impact on performance score",
      scores: {
        issues: 1,
        optimized: 4,
      },
      importance:
        "Page size directly affects loading times and user experience. Larger pages take longer to download, especially on slower connections.",
      comparison:
        "Your current page size of 3.6MB is better than 68% of websites in the home improvement industry.",
      solution:
        "Optimize images by using modern formats like WebP, compress CSS and JavaScript files, remove unused code.",
      testing:
        "We analyze total page weight including HTML, CSS, JavaScript, images, and other resources.",
      source: "† WebPerformance.org 2023",
    },
    pageRequests: {
      title: "Page Requests",
      subtitle: "High impact on performance score",
      scores: {
        issues: 3,
        optimized: 2,
      },
      importance:
        "Each HTTP request adds overhead to page loading. Multiple requests create a waterfall effect.",
      comparison:
        "Your site makes 60 HTTP requests, which is higher than 75% of similar businesses.",
      solution:
        "Combine CSS and JavaScript files, use CSS sprites for icons, implement image optimization.",
      testing:
        "We count all HTTP requests including scripts, stylesheets, images, fonts, and API calls.",
      source: "† HTTPArchive.org 2023",
    },
    pageSpeed: {
      title: "Page Speed",
      subtitle: "Critical impact on user experience",
      scores: {
        issues: 5,
        optimized: 1,
      },
      importance:
        "Page speed is crucial for user experience and search rankings. Google uses page speed as a ranking factor.",
      comparison:
        "Your page loads in 13.4 seconds, which is slower than 95% of websites.",
      solution:
        "Implement comprehensive optimization including image compression, code minification, browser caching.",
      testing:
        "We test page speed using Google's PageSpeed Insights methodology.",
      source: "† Google PageSpeed Insights 2023",
    },
    browserCaching: {
      title: "Browser Caching",
      subtitle: "Medium impact on return visitor experience",
      scores: {
        issues: 0,
        optimized: 5,
      },
      importance:
        "Browser caching stores website resources locally on users' devices, dramatically improving load times.",
      comparison:
        "Your caching implementation is excellent, outperforming 92% of similar websites.",
      solution: "Continue maintaining your current caching strategy.",
      testing:
        "We analyze HTTP cache headers, expiration times, and cache policies.",
      source: "† W3C Caching Guidelines 2023",
    },
    pageRedirects: {
      title: "Page Redirects",
      subtitle: "Low impact on performance score",
      scores: {
        issues: 0,
        optimized: 3,
      },
      importance:
        "Redirects add extra HTTP requests and latency to page loading.",
      comparison:
        "Your site has minimal redirects, performing better than 85% of websites.",
      solution: "Maintain your current redirect strategy.",
      testing:
        "We trace all redirect paths and measure the additional latency.",
      source: "† HTTP Standards 2023",
    },
    imageSize: {
      title: "Image Size",
      subtitle: "Medium impact on performance score",
      scores: {
        issues: 0,
        optimized: 4,
      },
      importance:
        "Optimized images significantly improve page load times and user experience.",
      comparison:
        "Your images are well-optimized, performing better than 78% of similar websites.",
      solution: "Continue using modern image formats like WebP when possible.",
      testing: "We analyze image file sizes, formats, compression levels.",
      source: "† ImageOptimization.org 2023",
    },
  };

  // Business Benchmarks data
  const benchmarkData = {
    websiteBuild: {
      apple: {
        status: "optimized",
        details: [
          "Mobile Friendly",
          "Tablet Friendly",
          "Code Quality",
          "Sitemap",
          "Images",
          "Alternative Text",
          "Website Icon",
          "CMS",
          "E-Commerce",
          "Live Chat",
        ],
      },
      samsung: {
        status: "optimized",
        details: [
          "Mobile Friendly",
          "Tablet Friendly",
          "Code Quality",
          "Sitemap",
          "Images",
          "Alternative Text",
          "Website Icon",
          "CMS",
          "E-Commerce",
          "Live Chat",
        ],
      },
    },
    seo: {
      apple: {
        status: "optimized",
        details: ["Optimized", "Optimized", "Optimized", "Valid", "Optimized"],
      },
      samsung: {
        status: "optimized",
        details: ["Optimized", "Optimized", "Optimized", "Valid", "Optimized"],
      },
    },
    searchPresence: {
      apple: {
        status: "optimized",
        details: [
          "20+ pages found (3 pages linked)",
          "WordPress",
          "Not detected",
          "Not detected",
        ],
      },
      samsung: {
        status: "issues",
        details: [
          "Not detected",
          "Not detected",
          "Not detected",
          "Not detected",
        ],
      },
    },
    googleBusiness: {
      apple: {
        status: "optimized",
        details: ["Valid profile found"],
      },
      samsung: {
        status: "optimized",
        details: ["Valid profile found"],
      },
    },
    searchAdvertising: {
      apple: {
        status: "neutral",
        details: [],
        subRows: [
          {
            name: "Google Ads",
            status: "neutral",
            value: "Not detected",
          },
          {
            name: "Microsoft Ads",
            status: "neutral",
            value: "Not detected",
          },
          {
            name: "Google Shopping",
            status: "neutral",
            value: "Not detected",
          },
          {
            name: "Local Service Ads",
            status: "optimized",
            value: "Active",
          },
        ],
      },
      samsung: {
        status: "partial",
        details: [],
        subRows: [
          {
            name: "Google Ads",
            status: "partial",
            value: "Limited campaign",
          },
          {
            name: "Microsoft Ads",
            status: "neutral",
            value: "Not detected",
          },
          {
            name: "Google Shopping",
            status: "issues",
            value: "Inactive",
          },
          {
            name: "Local Service Ads",
            status: "optimized",
            value: "Active",
          },
        ],
      },
    },
    displayAdvertising: {
      apple: {
        status: "optimized",
        details: [],
      },
      samsung: {
        status: "optimized",
        details: [],
      },
    },
    facebookAdvertising: {
      apple: {
        status: "optimized",
        details: [],
      },
      samsung: {
        status: "optimized",
        details: [],
      },
    },
    analytics: {
      apple: {
        status: "none",
        details: [],
      },
      samsung: {
        status: "optimized",
        details: [],
      },
    },
  };
  const toggleRow = (rowId: string) => {
    setExpandedRows((prev) =>
      prev.includes(rowId)
        ? prev.filter((id) => id !== rowId)
        : [...prev, rowId]
    );
  };
  const openModal = (modalType: string) => {
    setActiveModal(modalType);
  };
  const closeModal = () => {
    setActiveModal(null);
  };
  const handleAddCompetitor = () => {
    console.log("Add competitor button clicked!");
    setIsLoadingCompetitors(true);
    setShowCompetitors(true);
    setShowScanButton(true);
    setShowBusinessListing(true);

    // Simulate loading for 2 seconds
    setTimeout(() => {
      setIsLoadingCompetitors(false);
    }, 2000);
  };

  const handleAddSolutions = () => {
    console.log("Add solutions button clicked!");
    setShowSolutionsSection(true);
  };

  // State for business benchmarks scanning
  const [isScanningBusinesses, setIsScanningBusinesses] = useState(false);
  const handleScanBusinesses = () => {
    console.log("Scan businesses clicked!");
    setIsScanningBusinesses(true);

    // Simulate scanning for 3 seconds
    setTimeout(() => {
      setIsScanningBusinesses(false);
    }, 3000);
  };

  // State for custom competitor
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customCompetitor, setCustomCompetitor] = useState({
    name: "",
    address: "",
    website: "",
  });

  // Dummy competitor data inspired by the uploaded image
  // Keywords data that matches the uploaded image
  const keywordsData = [
    "build in ground swimming pool",
    "build in ground swimming pools",
    "build indoor pool",
    "build indoor pools",
    "build indoor swimming pool",
    "build inground pool",
    "build inground pools",
    "build inground swimming pool",
    "build new pool",
    "build outdoor pool",
    "build outdoor pools",
    "build outdoor swimming pool",
    "build pool",
    "build pools",
    "build swimming pool",
    "build swimming pools",
    "buy hot tub",
    "buy jacuzzi",
    "concrete pool",
    "concrete pool builder",
    "concrete pools",
    "concrete swimming pool",
    "concrete swimming pools",
    "construct pool",
    "construct in ground swimming pool",
    "construct indoor pools",
    "construct indoor swimming pools",
    "construct inground pools",
    "construct pool",
    "construct pools",
  ];
  const competitorData = [
    {
      name: "Pristine Pool Services LLC",
      address: "2068 Millcreek Dr, Oxford, MS",
      distance: "0.31",
      rating: 5,
      website: "https://www.pristinepoolsoxford.com",
    },
    {
      name: "Premier Pools & Spas | Oxford",
      address: "1903 University Ave, Oxford, MS",
      distance: "6.27",
      rating: 5,
      website: "https://premierpoolsandspas.co",
    },
    {
      name: "Rebel Pools and Spas",
      address: "1205 N Lamar Blvd, Oxford, MS",
      distance: "7.08",
      rating: 4,
      website: "http://www.rebelpoolsandspas.com",
    },
    {
      name: "Oxford Pools",
      address: "700 Hwy, Oxford, MS 38655",
      distance: "7.11",
      rating: 0,
      website: "https://www.oxfordpools.com/?",
    },
    {
      name: "Sunset Pool & Patio LLC",
      address: "602 W Bankhead St, New Albany",
      distance: "25.95",
      rating: 4.8,
      website: "https://sunsetpoolms.ssipoo.w",
    },
  ];
  const handleCustomSubmit = () => {
    if (customCompetitor.name && customCompetitor.address) {
      // Add custom competitor to the list (in a real app, this would save to state/database)
      console.log("Adding custom competitor:", customCompetitor);
      setShowCustomCompetitorModal(false);
      setCustomCompetitor({
        name: "",
        address: "",
        website: "",
      });
    }
  };

  return (
    <div className="">
      <TooltipProvider>
        <div className="min-h-screen bg-white flex w-[1440px] mx-auto">
          <button
            className={`lg:hidden fixed w-[60px] h-[60px] p-4 text-black z-20 text-[30px] writing-vertical-rl`}
            onClick={() => setSideTrigger(!sideTrigger)}
          >
            ☰
          </button>
          {/* Left Sidebar */}
          <div
            className={`${
              sideTrigger ? "" : "hidden"
            } lg:flex w-72 flex-col sticky top-0 overflow-y-auto bg-black z-40 fixed`}
          >
            {/* reverse trigger */}
            <button
              className={`${
                sideTrigger ? "" : "hidden"
              } fixed w-[60px] h-[60px] p-4 text-white-700 text-[30px] ml-[230px]`}
              onClick={() => setSideTrigger(!sideTrigger)}
            >
              ☰
            </button>
            {/* Black Section */}
            <div className="bg-black text-white flex flex-col px-6 py-8 flex-shrink-0">
              <img
                src="/lovable-uploads/dash-logo.svg"
                alt="Logo"
                className="h-[65px] w-[65px] object-contain mb-4 -translate-x-1"
              />
              {/* YOURWEBSITE.COM - matching COMPUTER MARKET OVERVIEW typography */}
              <div
                className="text-white mb-6 "
                style={{
                  fontFamily: "MaisonNeueMono",
                  fontSize: "13px",
                  lineHeight: "20px",
                  letterSpacing: "0%",
                }}
              >
                {displayName.toLowerCase()}
              </div>

              {/* Combined iPhone and Score Panel - Seamlessly Joined */}
              <div className="bg-black  mb-8 h-48">
                {/* iPhone Image Section - 2/3 of the box, stretched to borders */}
                <div className="h-32 flex flex-col justify-center">
                  <img
                    src="/lovable-uploads/image21.svg"
                    alt="iPhone 15 Pro"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Score Panel - 1/3 of the box, stretched to borders */}
                <div
                  className="text-black h-[87px] px-[21px] pt-[11px] flex flex-col justify-center items-start"
                  style={{
                    background: `linear-gradient(to right, #5CD93D 85%, #FFFFFF33 20%)`,
                  }}
                >
                  <div className="mb-[6px] font-Sohne font-[700] text-[70px] leading-[44px] tracking-[0] uppercase">
                    85
                  </div>
                  <div className="font-MaisonNeueNeue font-[500] text-[14px] leading-[100%] tracking-[0] mt-[6px] ml-[3px]">
                    <div>of 100</div>
                  </div>
                </div>
              </div>

              {/* Add Competitor Section - moved higher up */}
              <div className="py-4">
                {/* COMPETITORS Section */}
                {!showBusinessListing ? (
                  <div className="mb-4">
                    <button
                      onClick={() => {
                        console.log("Sidebar Add Competitor clicked!");
                        handleAddCompetitor();
                      }}
                      style={{ backgroundColor: "#585454" }}
                      className="w-full text-white px-4 py-3 font-bold text-sm transition-colors hover:bg-gray-700"
                    >
                      + Add Competitor
                    </button>
                  </div>
                ) : (
                  <div
                    className="space-y-4 mb-8 px-4 py-4"
                    style={{ backgroundColor: "#282424" }}
                  >
                    <div className="flex justify-between items-center">
                      <h2
                        className="text-white"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: "700",
                          fontStyle: "Dreiviertelfett",
                          fontSize: "18px",
                          lineHeight: "100%",
                          letterSpacing: "0%",
                          textTransform: "uppercase",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        COMPETITORS
                      </h2>
                      <button
                        onClick={() => setShowBusinessListing(false)}
                        className="text-gray-400 hover:text-gray-300"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {/* Business 1 */}
                      <div className="p-3 cursor-pointer border-b border-gray-600">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 pr-2">
                            <h3 className="font-semibold text-white text-sm">
                              Premiere Pool Services & Sp...
                            </h3>
                            <p className="text-gray-300 text-xs">
                              2066 Pebble Creek Dr, Oxford
                            </p>
                            <p className="text-gray-300 text-xs">
                              Distance: 0.33 | Rating: 4.8
                            </p>
                            <a
                              href="#"
                              className="text-gray-300 text-xs underline break-all"
                            >
                              premierepoolservices.com
                            </a>
                          </div>
                          <button className="text-gray-400 hover:text-gray-300">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Business 2 */}
                      <div className="p-3 cursor-pointer">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 pr-2">
                            <h3 className="font-semibold text-white text-sm">
                              Destined Pools & Spas
                            </h3>
                            <p className="text-gray-300 text-xs">
                              119 Main St, Oxford, CT
                            </p>
                            <p className="text-gray-300 text-xs">
                              Distance: 0.33 | Rating: 4.8
                            </p>
                            <a
                              href="#"
                              className="text-gray-300 text-xs underline break-all"
                            >
                              premierepoolservices.com
                            </a>
                          </div>
                          <button className="text-gray-400 hover:text-gray-300">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3">
                      <button
                        onClick={() => setShowCustomCompetitorModal(true)}
                        className="w-full text-white py-3 px-3 text-sm hover:bg-gray-700 transition-colors"
                        style={{ backgroundColor: "#585454" }}
                      >
                        + Add Custom Competitor
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* SOLUTIONS Section - Moved to separate container */}
              <div className="pb-4">
                {!showSolutionsSidebar ? (
                  <div className="mb-4">
                    <button
                      onClick={() => {
                        console.log("Sidebar Add Solutions clicked!");
                        setShowEstimateModal(true);
                        setEstimateStep(1);
                        setSelectedGoals([]);
                        setShowSolutions(false);
                        setIsFetchingSolutions(false);
                      }}
                      style={{ backgroundColor: "#585454" }}
                      className="w-full text-white px-4 py-3 font-bold text-sm transition-colors hover:bg-gray-700"
                    >
                      + Add Solutions
                    </button>
                  </div>
                ) : (
                  <div
                    className="space-y-4 px-4 py-4"
                    style={{ backgroundColor: "#282424" }}
                  >
                    <div className="flex justify-between items-center">
                      <h2
                        className="text-white"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: "700",
                          fontStyle: "Dreiviertelfett",
                          fontSize: "18px",
                          lineHeight: "100%",
                          letterSpacing: "0%",
                          textTransform: "uppercase",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        SOLUTIONS
                      </h2>
                      <button
                        onClick={() => setShowSolutionsSidebar(false)}
                        className="text-gray-400 hover:text-gray-300"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-4 max-h-80 overflow-y-auto">
                      {/* Get Found Section */}
                      <div>
                        <h3 className="text-white text-sm font-semibold mb-3">
                          Get Found
                        </h3>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("seo")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("seo")
                                    ? prev.filter((s) => s !== "seo")
                                    : [...prev, "seo"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("seo")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              SEO
                            </span>
                            {selectedSolutions.includes("seo") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("seo");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("websites")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("websites")
                                    ? prev.filter((s) => s !== "websites")
                                    : [...prev, "websites"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("websites")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Websites
                            </span>
                            {selectedSolutions.includes("websites") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("websites");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes(
                                "social-media"
                              )}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("social-media")
                                    ? prev.filter((s) => s !== "social-media")
                                    : [...prev, "social-media"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("social-media")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Social Media Marketing
                            </span>
                            {selectedSolutions.includes("social-media") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("social-media");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("creative")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("creative")
                                    ? prev.filter((s) => s !== "creative")
                                    : [...prev, "creative"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("creative")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Creative Service
                            </span>
                            {selectedSolutions.includes("creative") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("creative");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("listings")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("listings")
                                    ? prev.filter((s) => s !== "listings")
                                    : [...prev, "listings"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("listings")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Premium Listings
                            </span>
                            {selectedSolutions.includes("listings") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("listings");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                        </div>
                      </div>

                      {/* Scale Your Business Section */}
                      <div>
                        <h3 className="text-white text-sm font-semibold mb-3">
                          Scale Your Business
                        </h3>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("xmo")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("xmo")
                                    ? prev.filter((s) => s !== "xmo")
                                    : [...prev, "xmo"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("xmo")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              XMO (Cross-Media Optimisation Technology)
                            </span>
                            {selectedSolutions.includes("xmo") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("xmo");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("search-ads")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("search-ads")
                                    ? prev.filter((s) => s !== "search-ads")
                                    : [...prev, "search-ads"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("search-ads")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Search Ads
                            </span>
                            {selectedSolutions.includes("search-ads") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("search-ads");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("display")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("display")
                                    ? prev.filter((s) => s !== "display")
                                    : [...prev, "display"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("display")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Targeted Display
                            </span>
                            {selectedSolutions.includes("display") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("display");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("social-ads")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("social-ads")
                                    ? prev.filter((s) => s !== "social-ads")
                                    : [...prev, "social-ads"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("social-ads")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Social Ads
                            </span>
                            {selectedSolutions.includes("social-ads") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("social-ads");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("youtube")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("youtube")
                                    ? prev.filter((s) => s !== "youtube")
                                    : [...prev, "youtube"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("youtube")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              YouTube Ads
                            </span>
                            {selectedSolutions.includes("youtube") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("youtube");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("email")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("email")
                                    ? prev.filter((s) => s !== "email")
                                    : [...prev, "email"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("email")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Targeted Email Marketing
                            </span>
                            {selectedSolutions.includes("email") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("email");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                        </div>
                      </div>

                      {/* Convert & Keep Customers Section */}
                      <div>
                        <h3 className="text-white text-sm font-semibold mb-3">
                          Convert & Keep Customers
                        </h3>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("dash")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("dash")
                                    ? prev.filter((s) => s !== "dash")
                                    : [...prev, "dash"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("dash")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Dash by LocalIQ
                            </span>
                            {selectedSolutions.includes("dash") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("dash");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded text-blue-600"
                              checked={selectedSolutions.includes("chat")}
                              onChange={() => {
                                setSelectedSolutions((prev) =>
                                  prev.includes("chat")
                                    ? prev.filter((s) => s !== "chat")
                                    : [...prev, "chat"]
                                );
                              }}
                            />
                            <span
                              className={`text-xs ${
                                selectedSolutions.includes("chat")
                                  ? "text-white"
                                  : "text-gray-400"
                              }`}
                            >
                              Chat
                            </span>
                            {selectedSolutions.includes("chat") && (
                              <span
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setConfigSolution("chat");
                                  setShowConfigModal(true);
                                }}
                                style={{ backgroundColor: "#5a7010" }}
                                className="text-[#c8fc1c] border border-[#c8fc1c] text-[10px] px-0.5 py-0 rounded font-[500] ml-1 cursor-pointer hover:opacity-80"
                              >
                                EDIT
                              </span>
                            )}
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Add Solutions Button */}
                    <div className="pt-3">
                      <button
                        style={{ backgroundColor: "#585454" }}
                        className="w-full text-white py-3 px-3 text-sm hover:bg-gray-700 transition-colors"
                      >
                        + Add Solutions
                      </button>
                    </div>
                  </div>
                )}

                {/* Configuration Section */}
                {showConfigSidebar && configSolution && (
                  <div
                    className="mt-6 rounded-lg p-4 shadow-lg"
                    style={{ backgroundColor: "#585454" }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-white">
                        Configure{" "}
                        {configSolution === "seo"
                          ? "SEO"
                          : configSolution === "search-ads"
                          ? "Search"
                          : configSolution === "chat"
                          ? "chat"
                          : configSolution.toUpperCase()}
                      </h3>
                      <button
                        onClick={() => setShowConfigSidebar(false)}
                        className="text-gray-300 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* SEO Configuration */}
                    {configSolution === "seo" && (
                      <div className="space-y-6">
                        {/* Configure Search Section */}
                        <div
                          className="border-b border-white/20 pb-4 p-4 rounded"
                          style={{ backgroundColor: "#282424" }}
                        >
                          <h4 className="text-sm font-semibold text-white mb-3">
                            Configure Search
                          </h4>
                          {/* Search Model Toggle */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-[500] text-white">
                              Search Model 2.0
                            </span>
                            <div
                              className="w-12 h-6 rounded-full p-1"
                              style={{ backgroundColor: "#585454" }}
                            >
                              <div className="w-4 h-4 bg-white rounded-full transform translate-x-0"></div>
                            </div>
                          </div>

                          {/* Search Estimate Name */}
                          <div>
                            <label className="block text-sm font-[500] text-white mb-2">
                              Search Estimate Name
                            </label>
                            <input
                              type="text"
                              placeholder="Estimate"
                              className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                              style={{ backgroundColor: "#404040" }}
                            />
                          </div>
                        </div>

                        {/* Categories Section */}
                        <div
                          className="border-b border-white/20 pb-4 p-4 rounded"
                          style={{ backgroundColor: "#282424" }}
                        >
                          <div className="flex items-center mb-3">
                            <span className="text-sm font-semibold text-white">
                              Categories
                            </span>
                          </div>
                          <div
                            className="text-white text-xs px-2 py-1 rounded mb-2 inline-block"
                            style={{ backgroundColor: "#585454" }}
                          >
                            Pools and Spas / Home & home improvement
                          </div>
                          <button
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors"
                            style={{ backgroundColor: "#585454" }}
                          >
                            Review Focus, Specialties & Topics
                          </button>
                        </div>

                        {/* Generate Keywords Based On Section */}
                        <div
                          className="border-b border-white/20 pb-4 p-4 rounded"
                          style={{ backgroundColor: "#282424" }}
                        >
                          <div className="flex items-center mb-3">
                            <Info className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-semibold text-white">
                              Generate Keywords Based On
                            </span>
                          </div>
                          <div className="space-y-2">
                            <label className="flex items-center text-sm text-white">
                              <input type="checkbox" className="mr-2" />
                              <span>Products or Services</span>
                              <Info className="w-[13px] h-[13px] ml-1 text-gray-300" />
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Website URL</span>
                              <Info className="w-[13px] h-[13px] ml-1 text-gray-300" />
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Categories</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Include one word keywords</span>
                            </label>
                          </div>

                          {/* Language */}
                          <div className="mt-4">
                            <label className="block text-sm font-[500] text-white mb-2">
                              Language
                            </label>
                            <div className="flex space-x-2">
                              <select
                                className="flex-1 px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                                style={{ backgroundColor: "#404040" }}
                              >
                                <option>English</option>
                                <option>Spanish</option>
                              </select>
                            </div>
                            <button
                              onClick={() => setShowReviewKeywords(true)}
                              className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors mt-2"
                              style={{ backgroundColor: "#585454" }}
                            >
                              Review Keywords
                            </button>
                          </div>
                        </div>

                        {/* Geo Targeting Section */}
                        <div
                          className="border-b border-white/20 pb-4 p-4 rounded"
                          style={{ backgroundColor: "#282424" }}
                        >
                          <div className="flex items-center mb-3">
                            <MapPin className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-semibold text-white">
                              Geo Targeting
                            </span>
                          </div>
                          <div className="text-sm text-white space-y-1">
                            <div>RADIUS - 10 miles</div>
                            <div>3066 Pebble Creek LOOP, Oxford, MS</div>
                            <div>38655-1810</div>
                            <button className="text-white text-sm underline">
                              Edit Geo-Targets
                            </button>
                          </div>
                        </div>

                        {/* Search Forecast Section */}
                        <div
                          className="border-b border-white/20 pb-4 p-4 rounded"
                          style={{ backgroundColor: "#282424" }}
                        >
                          <div className="flex items-center mb-3">
                            <Info className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-semibold text-white">
                              Search Forecast Start Date
                            </span>
                          </div>

                          {/* Checkboxes */}
                          <div className="space-y-2 mb-4">
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Include Yelp</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input type="checkbox" className="mr-2" />
                              <span>Market Potential</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Average Campaign Statistics</span>
                            </label>
                          </div>

                          {/* Metrics Checkboxes */}
                          <div className="space-y-2">
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Impressions</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Clicks</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Click-Through Rate</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Cost per click</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Leads</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Cost per Lead</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Qualified Leads</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Cost per Qualified Lead</span>
                            </label>
                          </div>
                        </div>

                        {/* ROI Configuration Section */}
                        <div
                          className="border rounded-lg p-4 mt-4"
                          style={{
                            backgroundColor: "#282424",
                            borderColor: "#585454",
                          }}
                        >
                          <div className="flex items-center mb-3">
                            <span className="text-sm font-semibold text-white">
                              Return on Investment (ROI)
                            </span>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs text-gray-300 mb-1">
                                Target ROI (%)
                              </label>
                              <input
                                type="number"
                                placeholder="e.g., 300"
                                className="w-full px-3 py-2 rounded text-sm text-white border border-gray-600 focus:border-blue-400 focus:outline-none"
                                style={{ backgroundColor: "#404040" }}
                              />
                            </div>

                            <div>
                              <label className="block text-xs text-gray-300 mb-1">
                                Average Customer Value ($)
                              </label>
                              <input
                                type="number"
                                placeholder="e.g., 1500"
                                className="w-full px-3 py-2 rounded text-sm text-white border border-gray-600 focus:border-blue-400 focus:outline-none"
                                style={{ backgroundColor: "#404040" }}
                              />
                            </div>
                          </div>

                          <p className="text-xs text-gray-400 mt-2">
                            Set your ROI goals to help optimize campaign
                            performance and budget allocation.
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div
                          className="space-y-2 mt-6 pt-4 border-t"
                          style={{ borderColor: "#585454" }}
                        >
                          <button
                            onClick={() => {
                              console.log(
                                "Search Ads Save button clicked! Setting showSearchAdsEstimate to true"
                              );
                              setShowSearchAdsEstimate(true);
                              setShowConfigSidebar(false);
                              setShowInvestmentSummary(true);
                              // Hide chat estimate when showing search ads
                              setShowChatEstimate(false);
                            }}
                            className="w-full flex items-center justify-center gap-2 text-white py-3 px-3 rounded-lg text-sm font-[500] transition-all duration-200 hover:opacity-90 border-2 shadow-sm"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            <span>Save Configuration</span>
                          </button>

                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                // Reset form or refresh data
                                window.location.reload();
                              }}
                              className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded-lg text-sm font-[500] transition-all duration-200 text-white hover:opacity-90 border-2"
                              style={{
                                backgroundColor: "#282424",
                                borderColor: "#404040",
                              }}
                            >
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                />
                              </svg>
                              <span>Reset</span>
                            </button>

                            <button
                              onClick={() => setShowConfigSidebar(false)}
                              className="flex items-center justify-center px-3 py-2 rounded-lg text-sm font-[500] transition-all duration-200 text-white hover:opacity-90 border-2"
                              style={{
                                backgroundColor: "#282424",
                                borderColor: "#404040",
                              }}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Websites Configuration */}
                    {configSolution === "websites" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        {/* Website Builder Toggle */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-[500] text-white">
                            Advanced Website Builder
                          </span>
                          <div className="relative">
                            <div
                              className="w-12 h-6 rounded-full p-1 transition-colors duration-200"
                              style={{ backgroundColor: "#404040" }}
                            >
                              <div className="w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 transform translate-x-0"></div>
                            </div>
                          </div>
                        </div>

                        {/* Project Details */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Project Name
                          </label>
                          <input
                            type="text"
                            placeholder="Pool Services Website"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Website Type
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Business Website</option>
                            <option>E-commerce Store</option>
                            <option>Landing Page</option>
                            <option>Portfolio</option>
                            <option>Blog/News Site</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Number of Pages
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>5-10 pages</option>
                            <option>11-20 pages</option>
                            <option>21-50 pages</option>
                            <option>50+ pages</option>
                          </select>
                        </div>

                        {/* Core Features */}
                        <div className="space-y-2">
                          <div className="flex items-center mb-2">
                            <Globe className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-[500] text-white">
                              Core Features
                            </span>
                          </div>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Mobile Responsive Design</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Contact Forms</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Live Chat Integration</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>SEO Optimization</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Google Analytics</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Social Media Integration</span>
                          </label>
                        </div>

                        {/* Advanced Features */}
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Advanced Features
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Online Booking System</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Payment Gateway</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Customer Portal</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>CRM Integration</span>
                          </label>
                        </div>

                        {/* Content Management */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Content Management System
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>WordPress</option>
                            <option>Custom CMS</option>
                            <option>Shopify</option>
                            <option>Webflow</option>
                          </select>
                        </div>

                        {/* Timeline */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Project Timeline
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>2-4 weeks</option>
                            <option>4-6 weeks</option>
                            <option>6-8 weeks</option>
                            <option>8+ weeks</option>
                          </select>
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="flex-1 text-white py-2 px-4 rounded text-sm font-[500] transition-colors"
                            style={{ backgroundColor: "#282424" }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Configure Social */}
                    {configSolution === "social-media" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        <div className="text-sm font-semibold text-white mb-4">
                          Configure Social
                        </div>

                        {/* Social Estimate Name */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Social Estimate Name
                          </label>
                          <input
                            type="text"
                            defaultValue="ESTIMATE"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Caption */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Caption
                          </label>
                          <input
                            type="text"
                            defaultValue="Smart Ads"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Campaign Goals */}
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Campaign Goals
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Contacts</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Leads</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Engagement</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Reach</span>
                          </label>
                        </div>

                        {/* Audience Tactics */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <a
                              href="#"
                              className="text-white text-sm underline"
                            >
                              Audience Tactics
                            </a>
                          </div>
                        </div>

                        {/* Geo Target */}
                        <div>
                          <span className="text-sm font-[500] text-white mb-2 block">
                            Geo Target
                          </span>
                          <div className="bg-gray-600 p-3 rounded border text-sm text-white">
                            <div>
                              <strong>RADIUS:</strong> 10 miles
                            </div>
                            <div>
                              <strong>DMA:</strong> PEBBLE CREEK LOOP, Oxford,
                              MS
                            </div>
                            <div>
                              <strong>SAVES:</strong> 18819
                            </div>
                          </div>
                        </div>

                        {/* Category */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Category
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>
                              Pools and Spas / Home & Home Improvement
                            </option>
                            <option>Home Services</option>
                            <option>Construction</option>
                            <option>Landscaping</option>
                          </select>
                        </div>

                        {/* Demographics */}
                        <div className="space-y-3">
                          <span className="text-sm font-[500] text-white">
                            Demographics
                          </span>

                          {/* Age */}
                          <div>
                            <label className="block text-xs text-gray-300 mb-1">
                              Age
                            </label>
                            <select
                              className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                              style={{ backgroundColor: "#404040" }}
                            >
                              <option>18-65+</option>
                              <option>18-34</option>
                              <option>35-54</option>
                              <option>55-65+</option>
                            </select>
                          </div>

                          {/* Gender */}
                          <div>
                            <label className="block text-xs text-gray-300 mb-1">
                              Gender
                            </label>
                            <select
                              className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                              style={{ backgroundColor: "#404040" }}
                            >
                              <option>All</option>
                              <option>Male</option>
                              <option>Female</option>
                            </select>
                          </div>
                        </div>

                        {/* Campaign Statistics Checkboxes */}
                        <div className="space-y-2">
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Show Average Campaign Statistics</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Daily Reach</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Monthly Impressions</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Monthly Clicks</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Cost per Thousand Impressions</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Cost per Click</span>
                          </label>
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Setup Listings
                          </button>

                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Creative Service Configuration */}
                    {configSolution === "creative" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        {/* Creative Suite Toggle */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-[500] text-white">
                            Premium Design Suite
                          </span>
                          <div className="relative">
                            <div
                              className="w-12 h-6 rounded-full p-1 transition-colors duration-200"
                              style={{ backgroundColor: "#404040" }}
                            >
                              <div className="w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 transform translate-x-0"></div>
                            </div>
                          </div>
                        </div>

                        {/* Project Details */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Project Name
                          </label>
                          <input
                            type="text"
                            placeholder="Pool Services Brand Identity"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Services Required */}
                        <div className="space-y-2">
                          <div className="flex items-center mb-2">
                            <Palette className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-[500] text-white">
                              Design Services
                            </span>
                          </div>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Logo Design & Branding</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Business Card Design</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Brochure & Flyer Design</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Social Media Graphics</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Vehicle Wraps</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Yard Signs & Banners</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Uniform & Apparel Design</span>
                          </label>
                        </div>

                        {/* Brand Style */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Brand Style Preference
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Modern & Clean</option>
                            <option>Traditional & Professional</option>
                            <option>Bold & Dynamic</option>
                            <option>Minimalist & Elegant</option>
                            <option>Fun & Approachable</option>
                            <option>Luxury & Premium</option>
                          </select>
                        </div>

                        {/* Color Preferences */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Primary Brand Colors
                          </label>
                          <input
                            type="text"
                            placeholder="Blue, White, Gray (or specific hex codes)"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Logo Requirements */}
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Logo Requirements
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Text-based Logo</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Icon/Symbol Design</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Combination Mark</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Monogram Design</span>
                          </label>
                        </div>

                        {/* File Formats */}
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Delivery Formats
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>High-Resolution PNG</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Vector Files (AI/EPS)</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Print-Ready PDF</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Social Media Sizes</span>
                          </label>
                        </div>

                        {/* Timeline */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Project Timeline
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>1-2 weeks</option>
                            <option>2-3 weeks</option>
                            <option>3-4 weeks</option>
                            <option>4+ weeks</option>
                          </select>
                        </div>

                        {/* Special Requirements */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Special Requirements
                          </label>
                          <textarea
                            placeholder="Any specific requirements or inspiration..."
                            rows={3}
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            onClick={() => setShowSocialMediaConfig(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Setup Social Media
                          </button>

                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Premium Listings Configuration */}
                    {configSolution === "listings" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        {/* Listings Management Toggle */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-[500] text-white">
                            Premium Listings Suite
                          </span>
                          <div className="relative">
                            <div
                              className="w-12 h-6 rounded-full p-1 transition-colors duration-200"
                              style={{ backgroundColor: "#404040" }}
                            >
                              <div className="w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 transform translate-x-0"></div>
                            </div>
                          </div>
                        </div>

                        {/* Campaign Name */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Listings Campaign Name
                          </label>
                          <input
                            type="text"
                            placeholder="Pool Services Directory Campaign"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Directory Platforms */}
                        <div className="space-y-2">
                          <div className="flex items-center mb-2">
                            <MapPin className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-[500] text-white">
                              Directory Platforms
                            </span>
                          </div>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Google My Business</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Yelp Business</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Yellow Pages</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Better Business Bureau</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Angie's List</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>HomeAdvisor</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Thumbtack</span>
                          </label>
                        </div>

                        {/* Business Information */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Business Hours
                          </label>
                          <input
                            type="text"
                            placeholder="Mon-Fri 8AM-6PM, Sat 9AM-4PM"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Service Areas
                          </label>
                          <textarea
                            placeholder="Oxford, MS; Lafayette County; Water Valley; Batesville..."
                            rows={3}
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Management Features */}
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Management Features
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Photo Management & Optimization</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Review Monitoring & Response</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Appointment Booking Integration</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Business Posts & Updates</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Q&A Management</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Duplicate Listing Cleanup</span>
                          </label>
                        </div>

                        {/* Special Services */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Primary Services to Highlight
                          </label>
                          <textarea
                            placeholder="Pool cleaning, Pool maintenance, Pool repair, Equipment installation..."
                            rows={3}
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Reporting */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Reporting Frequency
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Weekly Reports</option>
                            <option>Bi-weekly Reports</option>
                            <option>Monthly Reports</option>
                            <option>Quarterly Reports</option>
                          </select>
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            onClick={() => setShowListingsConfig(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Setup Listings
                          </button>

                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Search Ads Configuration */}
                    {configSolution === "search-ads" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        {/* Advanced Search Ads Toggle */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-[500] text-white">
                            Advanced Search Advertising
                          </span>
                          <div
                            className="w-12 h-6 rounded-full p-1 transition-colors"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <div className="w-4 h-4 bg-white rounded-full transform translate-x-0 transition-transform shadow-sm"></div>
                          </div>
                        </div>

                        {/* Campaign Details */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Campaign Name
                          </label>
                          <input
                            type="text"
                            placeholder="Pool Services Search Campaign"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Budget Settings */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Daily Budget
                          </label>
                          <input
                            type="number"
                            placeholder="50"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Monthly Budget Cap
                          </label>
                          <input
                            type="number"
                            placeholder="1500"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Platform Selection */}
                        <div className="space-y-2">
                          <div className="flex items-center mb-2">
                            <Target className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-[500] text-white">
                              Ad Platforms
                            </span>
                          </div>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Google Ads (Search Network)</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Google Ads (Display Network)</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Microsoft Advertising (Bing)</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>YouTube Ads</span>
                          </label>
                        </div>

                        {/* Target Keywords */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Primary Target Keywords
                          </label>
                          <textarea
                            placeholder="pool cleaning, pool maintenance, pool repair, swimming pool service, pool chemicals"
                            rows={3}
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Negative Keywords */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Negative Keywords (exclude)
                          </label>
                          <textarea
                            placeholder="free, cheap, DIY, above ground pools"
                            rows={2}
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        {/* Geographic Targeting */}
                        <div>
                          <div className="flex items-center mb-2">
                            <MapPin className="w-4 h-4 mr-2 text-gray-300" />
                            <span className="text-sm font-[500] text-white">
                              Geographic Targeting
                            </span>
                          </div>
                          <div className="text-sm text-white space-y-1 mb-3">
                            <div>Radius - 25 miles</div>
                            <div>Oxford, MS and surrounding areas</div>
                            <button className="text-white text-sm underline">
                              Edit Geo-Targets
                            </button>
                          </div>
                        </div>

                        {/* Ad Extensions */}
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Ad Extensions
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Call Extensions</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Location Extensions</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Sitelink Extensions</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Review Extensions</span>
                          </label>
                        </div>

                        {/* Bidding Strategy */}
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Bidding Strategy
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Maximize Clicks</option>
                            <option>Target CPA</option>
                            <option>Target ROAS</option>
                            <option>Manual CPC</option>
                          </select>
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            onClick={() => setShowSearchAdsConfig(true)}
                            className="w-full text-white py-2 px-3 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Setup Campaign
                          </button>

                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="w-full text-white py-2 px-3 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Display Marketing Configuration */}
                    {configSolution === "display" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Campaign Objective
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Brand Awareness</option>
                            <option>Lead Generation</option>
                            <option>Website Traffic</option>
                            <option>Remarketing</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Ad Formats
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Banner Ads</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Video Ads</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Rich Media</span>
                          </label>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Target Audience
                          </label>
                          <input
                            type="text"
                            placeholder="Homeowners, 25-55, Local Area"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Save
                          </button>

                          <button
                            onClick={() => setShowConfigSidebar(false)}
                            className="w-full px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors border-2 border-gray-500"
                          >
                            <X className="w-4 h-4 mx-auto" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Social Ads Configuration */}
                    {configSolution === "social-ads" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Ad Platforms
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Facebook Ads</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Instagram Ads</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>LinkedIn Ads</span>
                          </label>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Campaign Goal
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Lead Generation</option>
                            <option>Website Traffic</option>
                            <option>Brand Awareness</option>
                            <option>Engagement</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Daily Budget
                          </label>
                          <input
                            type="number"
                            placeholder="25"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Target Demographics
                          </label>
                          <input
                            type="text"
                            placeholder="Age 30-60, Homeowners, Local"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <button
                            className="flex-1 text-white py-2 px-4 rounded text-sm font-[500] transition-colors"
                            style={{ backgroundColor: "#585454" }}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Email Marketing Configuration */}
                    {configSolution === "email" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Campaign Type
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Newsletter</option>
                            <option>Promotional</option>
                            <option>Follow-up Sequence</option>
                            <option>Seasonal Campaigns</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Send Frequency
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Weekly</option>
                            <option>Bi-weekly</option>
                            <option>Monthly</option>
                            <option>Quarterly</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <span className="text-sm font-[500] text-white">
                            Content Types
                          </span>
                          <label className="flex items-center text-sm text-white">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="mr-2"
                            />
                            <span>Service Updates</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Special Offers</span>
                          </label>
                          <label className="flex items-center text-sm text-white">
                            <input type="checkbox" className="mr-2" />
                            <span>Educational Tips</span>
                          </label>
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <button
                            className="flex-1 text-white py-2 px-4 rounded text-sm font-[500] transition-colors"
                            style={{ backgroundColor: "#585454" }}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )}

                    {/* YouTube Configuration */}
                    {configSolution === "youtube" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Video Campaign Type
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Brand Awareness</option>
                            <option>Product Showcase</option>
                            <option>Service Demo</option>
                            <option>Customer Testimonials</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Target Audience
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Homeowners 25-55</option>
                            <option>Local Business Owners</option>
                            <option>Property Investors</option>
                            <option>First-time Buyers</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Video Duration Preference
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>15-30 seconds</option>
                            <option>30-60 seconds</option>
                            <option>1-2 minutes</option>
                            <option>2+ minutes</option>
                          </select>
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Setup YouTube Campaign
                          </button>

                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* XMO Configuration */}
                    {configSolution === "xmo" && (
                      <div
                        className="space-y-4 p-4 rounded"
                        style={{ backgroundColor: "#282424" }}
                      >
                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Cross-Media Strategy
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>Integrated Brand Campaign</option>
                            <option>Multi-Channel Lead Generation</option>
                            <option>Seasonal Promotion Mix</option>
                            <option>Customer Journey Optimization</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Primary Channels
                          </label>
                          <div className="space-y-2">
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Search Ads</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="mr-2"
                              />
                              <span>Social Media</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input type="checkbox" className="mr-2" />
                              <span>Display Advertising</span>
                            </label>
                            <label className="flex items-center text-sm text-white">
                              <input type="checkbox" className="mr-2" />
                              <span>Email Marketing</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Budget Allocation Method
                          </label>
                          <select
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          >
                            <option>AI-Optimized Distribution</option>
                            <option>Equal Channel Split</option>
                            <option>Performance-Based Weighting</option>
                            <option>Custom Allocation</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-white mb-2">
                            Minimum Campaign Budget
                          </label>
                          <input
                            type="text"
                            placeholder="$3,000 minimum required"
                            className="w-full px-3 py-2 text-sm text-white border border-gray-600 rounded focus:outline-none focus:border-blue-400"
                            style={{ backgroundColor: "#404040" }}
                          />
                        </div>

                        <div className="space-y-2 mt-4">
                          <button
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#585454",
                              borderColor: "#6b6b6b",
                            }}
                          >
                            Setup XMO Campaign
                          </button>

                          <button
                            onClick={() => setShowInvestmentSummary(true)}
                            className="w-full text-white py-2 px-4 rounded text-sm font-[500] transition-colors border-2"
                            style={{
                              backgroundColor: "#282424",
                              borderColor: "#404040",
                            }}
                          >
                            Save Configuration
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Chat Configuration */}
                    {configSolution === "chat" && (
                      <div className="space-y-6">
                        {/* Tactics Section */}
                        <div className="border-b border-gray-200 pb-4">
                          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                            <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                            Tactics
                          </h4>

                          {/* Chatbot Driver Dropdown */}
                          <div className="mb-4">
                            <select className="w-full px-3 py-2 text-sm bg-white text-black border border-gray-300 rounded focus:outline-none focus:border-blue-500 z-50">
                              <option>Smart Chatbot Silver</option>
                              <option>Chat Platinum</option>
                            </select>
                          </div>

                          {/* HIPAA Checkbox */}
                          <div>
                            <label className="flex items-center text-sm text-gray-900">
                              <input type="checkbox" className="mr-2" />
                              <span>HIPAA</span>
                            </label>
                          </div>
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <button
                            onClick={() => {
                              console.log(
                                "Chat Save button clicked! Setting showChatEstimate to true"
                              );
                              setShowChatEstimate(true);
                              setShowConfigSidebar(false);
                              // Hide all other sections when showing only chat
                              setShowSearchAdsEstimate(false);
                              setShowInvestmentSummary(false);
                            }}
                            className="flex-1 text-white py-2 px-4 rounded text-sm font-[500] transition-colors"
                            style={{ backgroundColor: "#585454" }}
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setShowConfigSidebar(false)}
                            className="px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Universal Bottom Buttons */}
                    <div className="flex space-x-2 mt-6 pt-4 border-t border-gray-200">
                      <button className="flex-1 px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors flex items-center justify-center">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                        Refresh
                      </button>
                      <button
                        onClick={() => setShowConfigSidebar(false)}
                        className="px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Generate Proposal Button - Full width at bottom */}
            <div className="mt-auto">
              <button
                onClick={() => navigate("/export")}
                style={{ backgroundColor: "#c8fc1c" }}
                className="w-full text-black px-6 py-4 font-bold text-sm transition-colors hover:opacity-90 flex items-center justify-center gap-2"
              >
                Generate Proposal
                <svg
                  className="w-6 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 28 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M1 12h24m-6-6l6 6-6 6"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white pt-[163px] pl-[66px] pr-[71px]">
            {/* Header Section */}
            <div className="bg-white">
              <div className="text-[80px]">
                <div
                  className="text-black uppercase text-left mb-12 font-Sohne font-[700] leading-[70px] 
                tracking-[-0.02em] [transform:scaleY(1.2)] [text-rendering:optimizeLegibility] 
                max-lg:text-[1.25em] max-sm:text-[1.7em]"
                >
                  {displayName}
                </div>
              </div>
              <div
                className="text-black w-[630px] mb-12 text-left"
                style={{
                  fontFamily: "MaisonNeueMono",
                  fontSize: "15px",
                  lineHeight: "20px",
                  letterSpacing: "0",
                  wordSpacing: "1px",
                }}
              >
                <div className="max-lg:text-[1.5em] max-sm:text-[2em]">
                  Not too shabby. Let's see how we can bump up that score a bit.
                See your scorecard below and take action now by creating a high-
                speed website with HubSpot CMS Free.</div>
              </div>

              <Separator className="max-w-6xl mb-12 bg-gray-200" />

              {/* Computer Market Overview Section */}
              <div className="mb-8">
                {/* COMPUTER MARKET OVERVIEW - tighter spacing and vertical stretch */}
                <h2 className="text-black font-Sohne font-[700] text-[50px] leading-[44px] tracking-[0%] uppercase mb-[32px]">
                  COMPUTER MARKET OVERVIEW
                </h2>

                <div className="grid grid-cols-3 gap-6 mb-8 lg:grid-cols-3 sm:grid-cols-2 max-sm:grid-cols-1">
                  <div className="bg-white border-2 border-black px-8 py-12 text-left rounded-none">
                    <div className="flex items-center mb-6">
                      <div className="w-2 h-2 mr-2 bg-green-500"></div>
                      <span
                        className="text-xs font-[500] text-black uppercase font-MaisonNeue"
                        style={{
                          letterSpacing: "0.1em",
                        }}
                      >
                        ADVERTISING CAMPAIGNS
                      </span>
                    </div>
                    <div
                      className="text-black mb-8 font-Sohne font-[700] text-[80px] leading-[100%] 
                                tracking-[0] uppercase"
                    >
                      4,404
                    </div>
                    <div
                      className="text-black font-MaisonNeue"
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontWeight: "400",
                        letterSpacing: "0.08em",
                        fontFamily: "Maison Neue, monospace",
                      }}
                    >
                      Total SEM Campaigns in Pools and Spas
                    </div>
                  </div>

                  <div className="bg-white border-2 border-black px-8 py-12 text-left rounded-none">
                    <div className="flex items-center mb-6">
                      <div className="w-2 h-2 mr-2 bg-green-500"></div>
                      <span
                        className="text-xs font-[500] text-black uppercase font-MaisonNeue"
                        style={{
                          letterSpacing: "0.1em",
                        }}
                      >
                        CLICK THROUGH RATE
                      </span>
                    </div>
                    <div className="text-black mb-8 font-Sohne font-[700] text-[80px] leading-[100%] tracking-[0] uppercase">
                      2.9%-6.3%
                    </div>
                    <div
                      className="text-black font-MaisonNeue"
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontWeight: "400",
                        letterSpacing: "0.08em",
                        fontFamily: "Maison Neue, monospace",
                      }}
                    >
                      Click through rate in Pools and Spas
                    </div>
                  </div>

                  <div className="bg-white border-2 border-black px-8 py-12 text-left rounded-none">
                    <div className="flex items-center mb-6">
                      <div className="w-2 h-2 bg-green-500 mr-2"></div>
                      <span
                        className="text-xs font-[500] text-black uppercase font-MaisonNeue"
                        style={{
                          letterSpacing: "0.1em",
                        }}
                      >
                        IN NETWORK
                      </span>
                    </div>
                    <div className="text-black mb-8 font-Sohne font-[700] text-[80px] leading-[100%] tracking-[0] uppercase">
                      125M
                    </div>
                    <div
                      className="text-black font-MaisonNeue"
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontWeight: "400",
                        letterSpacing: "0.08em",
                        fontFamily: "Maison Neue, monospace",
                      }}
                    >
                      Consumers a part of the Custom Homes Network
                    </div>
                  </div>

                  <div className="bg-white border-2 border-black px-8 py-12 text-left">
                    <div className="flex items-center mb-6">
                      <div className="w-2 h-2 bg-green-500 mr-2"></div>
                      <span
                        className="text-xs font-[500] text-black uppercase font-MaisonNeue"
                        style={{
                          letterSpacing: "0.1em",
                        }}
                      >
                        TOTAL LEADS
                      </span>
                    </div>
                    <div className="text-black mb-8 font-Sohne font-[700] text-[80px] leading-[100%] tracking-[0] uppercase">
                      285M+
                    </div>
                    <div
                      className="text-black font-MaisonNeue"
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontWeight: "400",
                        letterSpacing: "0.08em",
                        fontFamily: "Maison Neue, monospace",
                      }}
                    >
                      Local leads delivered
                    </div>
                  </div>

                  <div className="bg-white border-2 border-black px-8 py-12 text-left rounded-none">
                    <div className="flex items-center mb-6">
                      <div className="w-2 h-2 bg-green-500 mr-2"></div>
                      <span
                        className="text-xs font-[500] text-black uppercase font-MaisonNeue"
                        style={{
                          letterSpacing: "0.1em",
                        }}
                      >
                        COST PER CLICK
                      </span>
                    </div>
                    <div className="w-[300px] text-black mb-8 font-Sohne font-[700] text-[80px] leading-[100%] tracking-[0] uppercase">
                      $3.22 - $8.21
                    </div>
                    <div
                      className="text-black font-MaisonNeue"
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontWeight: "400",
                        letterSpacing: "0.08em",
                        fontFamily: "Maison Neue, monospace",
                      }}
                    >
                      Cost per click in Pools and Spas
                    </div>
                  </div>

                  <div className="bg-white border-2 border-black px-8 py-12 text-left rounded-none">
                    <div className="flex items-center mb-6">
                      <div className="w-2 h-2 bg-green-500 mr-2"></div>
                      <span
                        className="text-xs font-[500] text-black uppercase font-MaisonNeue"
                        style={{
                          letterSpacing: "0.1em",
                        }}
                      >
                        CAMPAIGN CYCLES
                      </span>
                    </div>
                    <div className="text-black mb-8 font-Sohne font-[700] text-[80px] leading-[100%] tracking-[0] uppercase">
                      3M+
                    </div>
                    <div
                      className="text-black font-MaisonNeue"
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontWeight: "400",
                        letterSpacing: "0.08em",
                        fontFamily: "Maison Neue, monospace",
                      }}
                    >
                      Total Campaign Cycles Runs
                    </div>
                  </div>
                </div>

                {/* Add Solutions Button */}
                <div className="text-center mb-8">
                  <button
                    onClick={() => {
                      setShowEstimateModal(true);
                      setEstimateStep(1);
                      setSelectedGoals([]);
                      setShowSolutions(false);
                      setIsFetchingSolutions(false);
                    }}
                    className="w-full text-black px-8 py-3 rounded-lg text-base font-bold hover:opacity-90 transition-all"
                    style={{
                      backgroundColor: "#c8fc1c",
                    }}
                  >
                    + Add Solutions
                  </button>
                </div>

                <Separator className="mb-8 bg-gray-200" />

                {/* Recommended Solutions Section */}
                {showRecommendedSolutions && (
                  <div className="mb-12">
                    <div className="px-0">
                      <div className="flex items-start justify-between mb-8">
                        <div>
                          <h2
                            className="text-black uppercase"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "37.5px",
                              lineHeight: "44px",
                              marginBottom: "8px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.4)",
                              textRendering: "optimizeLegibility",
                            }}
                          >
                            Recommended Solutions
                          </h2>
                        </div>
                      </div>

                      {/* Solutions Grid - 2 columns */}
                      <div className="grid grid-cols-2 gap-8 w-full justify-start">
                        {/* Get Found Section */}
                        <div>
                          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                              <h3 className="text-lg font-bold text-gray-900">
                                Get Found
                              </h3>
                              <p className="text-sm text-black mt-1">
                                Increase your online visibility and reach
                              </p>
                            </div>
                            {[
                              {
                                name: "SEO",
                                description:
                                  "Search engine optimization to improve rankings",
                                icon: Search,
                                key: "seo",
                              },
                              {
                                name: "Websites",
                                description:
                                  "Professional website design and development",
                                icon: Globe,
                                key: "websites",
                              },
                              {
                                name: "Social Media Marketing",
                                description:
                                  "Grow your brand presence on social platforms",
                                icon: Share2,
                                key: "social-media",
                              },
                              {
                                name: "Creative Service",
                                description:
                                  "Professional design and creative content",
                                icon: Palette,
                                key: "creative",
                              },
                              {
                                name: "Premium Listings",
                                description:
                                  "Enhanced business directory listings",
                                icon: MapPin,
                                key: "listings",
                              },
                            ].map((solution, index) => {
                              const isSelected = selectedSolutions.includes(
                                solution.key
                              );
                              const IconComponent = solution.icon;
                              return (
                                <div
                                  key={solution.key}
                                  className={`flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-b-0 transition-colors ${
                                    isSelected
                                      ? "bg-blue-50 border-blue-100 hover:bg-blue-100"
                                      : "bg-white hover:bg-gray-50"
                                  }`}
                                >
                                  <div className="flex items-center space-x-4 flex-1">
                                    <div
                                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                        isSelected
                                          ? "bg-blue-100"
                                          : "bg-gray-100"
                                      }`}
                                    >
                                      <IconComponent
                                        className={`w-5 h-5 ${
                                          isSelected
                                            ? "text-blue-600"
                                            : "text-black"
                                        }`}
                                      />
                                    </div>
                                    <div className="flex-1">
                                      <h4 className="text-sm font-semibold text-gray-900">
                                        {solution.name}
                                      </h4>
                                      <p className="text-xs text-gray-500 mt-0.5">
                                        {solution.description}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-4">
                                    <button
                                      onClick={() => {
                                        setSelectedSolutions((prev) =>
                                          prev.includes(solution.key)
                                            ? prev.filter(
                                                (s) => s !== solution.key
                                              )
                                            : [...prev, solution.key]
                                        );
                                      }}
                                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                        isSelected
                                          ? "bg-blue-600 border-blue-600"
                                          : "border-gray-300 hover:border-blue-400"
                                      }`}
                                    >
                                      {isSelected && (
                                        <div className="text-white text-xs">
                                          ✓
                                        </div>
                                      )}
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setConfigSolution(solution.key);
                                        setShowConfigModal(true);
                                      }}
                                      onMouseDown={(e) => e.preventDefault()}
                                      className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-[500] hover:bg-blue-700 transition-colors shadow-sm"
                                    >
                                      Configure
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Scale Your Business Section */}
                        <div>
                          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                              <h3 className="text-lg font-bold text-gray-900">
                                Scale Your Business
                              </h3>
                              <p className="text-sm text-black mt-1">
                                Drive growth with targeted advertising
                              </p>
                            </div>
                            {[
                              {
                                name: "XMO (Cross-Media Optimisation Technology)",
                                description:
                                  "Advanced cross-channel campaign optimization",
                                icon: Zap,
                                key: "xmo",
                              },
                              {
                                name: "Search Ads",
                                description:
                                  "Google and Bing search advertising campaigns",
                                icon: Target,
                                key: "search-ads",
                              },
                              {
                                name: "Targeted Display",
                                description: "Banner ads on relevant websites",
                                icon: Monitor,
                                key: "display",
                              },
                              {
                                name: "Social Ads",
                                description:
                                  "Facebook, Instagram, and LinkedIn advertising",
                                icon: Share2,
                                key: "social-ads",
                              },
                              {
                                name: "YouTube Ads",
                                description:
                                  "Video advertising on YouTube platform",
                                icon: Youtube,
                                key: "youtube",
                              },
                              {
                                name: "Targeted Email Marketing",
                                description:
                                  "Personalized email campaigns to prospects",
                                icon: Mail,
                                key: "email",
                              },
                            ].map((solution, index) => {
                              const isSelected = selectedSolutions.includes(
                                solution.key
                              );
                              const IconComponent = solution.icon;
                              return (
                                <div
                                  key={solution.key}
                                  className={`flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-b-0 transition-colors ${
                                    isSelected
                                      ? "bg-blue-50 border-blue-100 hover:bg-blue-100"
                                      : "bg-white hover:bg-gray-50"
                                  }`}
                                >
                                  <div className="flex items-center space-x-4 flex-1">
                                    <div
                                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                        isSelected
                                          ? "bg-blue-100"
                                          : "bg-gray-100"
                                      }`}
                                    >
                                      <IconComponent
                                        className={`w-5 h-5 ${
                                          isSelected
                                            ? "text-blue-600"
                                            : "text-black"
                                        }`}
                                      />
                                    </div>
                                    <div className="flex-1">
                                      <h4 className="text-sm font-semibold text-gray-900">
                                        {solution.name}
                                      </h4>
                                      <p className="text-xs text-gray-500 mt-0.5">
                                        {solution.description}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-4">
                                    <button
                                      onClick={() => {
                                        setSelectedSolutions((prev) =>
                                          prev.includes(solution.key)
                                            ? prev.filter(
                                                (s) => s !== solution.key
                                              )
                                            : [...prev, solution.key]
                                        );
                                      }}
                                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                        isSelected
                                          ? "bg-blue-600 border-blue-600"
                                          : "border-gray-300 hover:border-blue-400"
                                      }`}
                                    >
                                      {isSelected && (
                                        <div className="text-white text-xs">
                                          ✓
                                        </div>
                                      )}
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setConfigSolution(solution.key);
                                        setShowConfigModal(true);
                                      }}
                                      onMouseDown={(e) => e.preventDefault()}
                                      className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-[500] hover:bg-blue-700 transition-colors shadow-sm"
                                    >
                                      Configure
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Convert & Keep Customers Section - Full Width Below */}
                      <div className="mt-8">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-bold text-gray-900">
                              Convert & Keep Customers
                            </h3>
                            <p className="text-sm text-black mt-1">
                              Tools to convert visitors and retain customers
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-0">
                            {[
                              {
                                name: "Dash by LocalIQ",
                                description:
                                  "Comprehensive analytics and reporting dashboard",
                                icon: Eye,
                                key: "dash",
                              },
                              {
                                name: "Chat",
                                description:
                                  "Live chat support for customer engagement",
                                icon: MessageSquare,
                                key: "chat",
                              },
                            ].map((solution, index) => {
                              const isSelected = selectedSolutions.includes(
                                solution.key
                              );
                              const IconComponent = solution.icon;
                              return (
                                <div
                                  key={solution.key}
                                  className={`flex items-center justify-between px-6 py-4 transition-colors ${
                                    index === 0
                                      ? "border-r border-gray-100"
                                      : ""
                                  } ${
                                    isSelected
                                      ? "bg-blue-50 border-blue-100 hover:bg-blue-100"
                                      : "bg-white hover:bg-gray-50"
                                  }`}
                                >
                                  <div className="flex items-center space-x-4 flex-1">
                                    <div
                                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                        isSelected
                                          ? "bg-blue-100"
                                          : "bg-gray-100"
                                      }`}
                                    >
                                      <IconComponent
                                        className={`w-5 h-5 ${
                                          isSelected
                                            ? "text-blue-600"
                                            : "text-black"
                                        }`}
                                      />
                                    </div>
                                    <div className="flex-1">
                                      <h4 className="text-sm font-semibold text-gray-900">
                                        {solution.name}
                                      </h4>
                                      <p className="text-xs text-gray-500 mt-0.5">
                                        {solution.description}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-4">
                                    <button
                                      onClick={() => {
                                        setSelectedSolutions((prev) =>
                                          prev.includes(solution.key)
                                            ? prev.filter(
                                                (s) => s !== solution.key
                                              )
                                            : [...prev, solution.key]
                                        );
                                      }}
                                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                        isSelected
                                          ? "bg-blue-600 border-blue-600"
                                          : "border-gray-300 hover:border-blue-400"
                                      }`}
                                    >
                                      {isSelected && (
                                        <div className="text-white text-xs">
                                          ✓
                                        </div>
                                      )}
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setConfigSolution(solution.key);
                                        setShowConfigModal(true);
                                      }}
                                      onMouseDown={(e) => e.preventDefault()}
                                      className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-[500] hover:bg-blue-700 transition-colors shadow-sm"
                                    >
                                      Configure
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Recommended Investment Summary - Shows for all configured solutions */}
              {showInvestmentSummary && (
                <>
                  <Separator className="max-w-6xl mx-auto mb-8 bg-gray-200" />
                  <div className="mb-8 px-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold text-gray-900">
                        Recommended Investment Summary
                      </h2>
                      <button
                        onClick={() => setShowInvestmentSidebar(true)}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-[500] text-blue-600 bg-white border border-blue-600 rounded-md hover:bg-blue-50"
                      >
                        <Edit3 className="w-4 h-4" />
                        Edit Cycles
                      </button>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                      <div className="grid grid-cols-4 bg-gray-50 border-b">
                        <div className="px-4 py-3 text-sm font-semibold text-gray-900 border-r">
                          Campaign
                        </div>
                        <div className="px-4 py-3 text-sm font-semibold text-gray-900 border-r">
                          Objectives
                        </div>
                        <div className="px-4 py-3 text-sm font-semibold text-gray-900 border-r">
                          Contacts
                        </div>
                        <div className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                          Price Per Cycle
                        </div>
                      </div>

                      <div className="grid grid-cols-4 border-b">
                        <div className="px-4 py-3 text-sm text-gray-900 border-r">
                          Search Ads - Estimate (4 cycles)
                        </div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 text-right">
                          $1,600
                        </div>
                      </div>

                      <div className="grid grid-cols-4 border-b">
                        <div className="px-4 py-3 text-sm text-gray-900 border-r">
                          Social Ads - Estimate (4 cycles)
                        </div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 text-right">
                          $2,700
                        </div>
                      </div>

                      <div className="grid grid-cols-4 border-b">
                        <div className="px-4 py-3 text-sm text-gray-900 border-r">
                          Chat (8 cycles)
                        </div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 text-right">
                          $99
                        </div>
                      </div>

                      <div className="grid grid-cols-4 bg-gray-50 border-b">
                        <div className="px-4 py-3 text-sm font-semibold text-gray-900 border-r">
                          Total
                        </div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm text-gray-900 border-r"></div>
                        <div className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                          $4,399
                        </div>
                      </div>

                      <div className="grid grid-cols-4">
                        <div className="col-span-4 px-4 py-3 text-xs text-black">
                          * All estimates are per cycle. The statistics are
                          estimated expectations based on industry averages and
                          cannot be taken to infer actual performance. These
                          expectations can be used as a benchmark for your
                          campaign, individual campaign performance will vary.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recommended Investment Details */}
                  <div className="mb-8 px-8">
                    <h2 className="text-xl font-bold mb-2 text-gray-900">
                      Recommended Investment Details
                    </h2>
                    <p className="text-sm text-black mb-6">
                      Recommended investments with detailed statistics.
                    </p>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-4 h-4 bg-blue-600 rounded mr-3"></div>
                        <span className="font-semibold text-gray-900">
                          Search Ads - Estimate
                        </span>
                      </div>

                      <div className="text-sm text-black mb-4">
                        <div>Last Refreshed: Aug 01, 2025</div>
                        <div className="mt-2">
                          <strong>Category:</strong>
                          <br />
                          Pools and spas / Home & home improvement
                        </div>
                        <div className="mt-2">
                          <strong>Geo Targeting:</strong>{" "}
                          <span className="text-blue-600 cursor-pointer">
                            Show More
                          </span>
                          <br />
                          30 miles radius from 2068 Pebble Creek Loop, Oxford,
                          MS 38655-1810
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-8">
                          <div>
                            <strong>Market Potential - Budget:</strong>
                            <br />
                            $2,300
                          </div>
                          <div>
                            <strong>Estimated Audience Size:</strong>
                            <br />
                            238,000
                          </div>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-8">
                          <div></div>
                          <div>
                            <strong>Market Potential - Impressions:</strong>
                            <br />
                            1,838 - 5,326
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="text-sm font-semibold text-gray-900 mb-4">
                          Recommended Investment with Average Campaign
                          Statistics *
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-semibold text-gray-900">
                                Representative
                              </h4>
                              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                <span className="text-xs">i</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-900">
                              <div className="text-blue-600 cursor-pointer">
                                Show Keyword List
                              </div>
                              <div>
                                <strong>Impressions:</strong> 907 - 2,771
                              </div>
                              <div>
                                <strong>Clicks:</strong> 56 - 170
                              </div>
                              <div>
                                <strong>Click Through Rate:</strong> 6.1%
                              </div>
                              <div>
                                <strong>Cost per Click:</strong> $5.04 - $11.82
                              </div>
                              <div>
                                <strong>Leads:</strong> 9 - 13
                              </div>
                              <div>
                                <strong>Cost per Lead:</strong> $50 - $72
                              </div>
                            </div>

                            <div className="mt-6 text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                $650
                              </div>
                              <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto mt-2"></div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-semibold text-gray-900">
                                Competitive
                              </h4>
                              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                <span className="text-xs">i</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-900">
                              <div className="text-blue-600 cursor-pointer">
                                Show Keyword List
                              </div>
                              <div>
                                <strong>Impressions:</strong> 1,836 - 4,796
                              </div>
                              <div>
                                <strong>Clicks:</strong> 113 - 295
                              </div>
                              <div>
                                <strong>Click Through Rate:</strong> 6.1%
                              </div>
                              <div>
                                <strong>Cost per Click:</strong> $7.88 - $14.41
                              </div>
                              <div>
                                <strong>Leads:</strong> 17 - 21
                              </div>
                              <div>
                                <strong>Cost per Lead:</strong> $76 - $94
                              </div>
                            </div>

                            <div className="mt-6 text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                $1,600
                              </div>
                              <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto mt-2"></div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-semibold text-gray-900">
                                Prominent
                              </h4>
                              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                <span className="text-xs">i</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-900">
                              <div className="text-blue-600 cursor-pointer">
                                Show Keyword List
                              </div>
                              <div>
                                <strong>Impressions:</strong> 2,685 - 6,326
                              </div>
                              <div>
                                <strong>Clicks:</strong> 168 - 742
                              </div>
                              <div>
                                <strong>Click Through Rate:</strong> 6.2%
                              </div>
                              <div>
                                <strong>Cost per Click:</strong> $9.50 - $18.75
                              </div>
                              <div>
                                <strong>Leads:</strong> 18 - 28
                              </div>
                              <div>
                                <strong>Cost per Lead:</strong> $82 - $128
                              </div>
                            </div>

                            <div className="mt-6 text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                $2,300
                              </div>
                              <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto mt-2"></div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
                          <div className="flex items-start">
                            <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                              !
                            </div>
                            <div>
                              <div className="font-semibold text-orange-800">
                                Warning: Low Search Volume
                              </div>
                              <div className="text-sm text-orange-700 mt-1">
                                Estimated search budget is low due to a low
                                number of searches in the selected geo-targeted
                                area. Try increasing geo-targeted area or adding
                                more custom keywords.
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-black mt-6">
                          * All estimates are per cycle. The statistics are
                          estimated expectations based on industry averages and
                          cannot be taken to infer actual performance. These
                          expectations can be used as a benchmark for your
                          campaign, individual campaign performance will vary.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Ads - Estimate */}
                  <div className="mb-8 px-8">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-4 h-4 bg-blue-600 rounded mr-3"></div>
                        <span className="font-semibold text-gray-900">
                          Social Ads - Estimate
                        </span>
                      </div>

                      <div className="text-sm text-black mb-4">
                        <div>Last Refreshed: Aug 01, 2025</div>
                        <div className="mt-2">
                          <strong>Marketing Objectives / Tactics:</strong>
                          <br />
                          Facebook Lead Ads
                        </div>
                        <div className="mt-2">
                          <strong>Category:</strong>
                          <br />
                          Pools and spas / Home & home improvement
                        </div>
                        <div className="mt-2">
                          <strong>Geo Targeting:</strong>{" "}
                          <span className="text-blue-600 cursor-pointer">
                            Show More
                          </span>
                          <br />
                          30 miles radius from 2068 Pebble Creek Loop, Oxford,
                          MS 38655-1810
                        </div>
                        <div className="mt-2">
                          <strong>Demographics:</strong>
                          <br />
                          <div className="grid grid-cols-2 gap-8 mt-1">
                            <div>
                              <strong>Age Range:</strong>
                              <br />
                              25-34, 35-44, 45-54 Years
                            </div>
                            <div>
                              <strong>Gender:</strong>
                              <br />
                              ALL
                            </div>
                          </div>
                          <div className="mt-2">
                            <strong>Estimated Audience Size:</strong>
                            <br />
                            18,000
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="text-sm font-semibold text-gray-900 mb-4">
                          Recommended Investment with Average Campaign
                          Statistics *
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-semibold text-gray-900">
                                Representative
                              </h4>
                              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                <span className="text-xs">i</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-900">
                              <div>
                                <strong>Daily Reach:</strong> 530 - 1,400
                              </div>
                              <div>
                                <strong>Monthly Impressions:</strong> 51,863 -
                                41,304
                              </div>
                              <div>
                                <strong>Monthly Clicks:</strong> 151 - 295
                              </div>
                              <div>
                                <strong>Cost per Thousand Impressions:</strong>{" "}
                                $35 - $45
                              </div>
                              <div>
                                <strong>Cost per Click:</strong> $2.25 - $3.31
                              </div>
                            </div>

                            <div className="mt-6 text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                $1,350
                              </div>
                              <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto mt-2"></div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-semibold text-gray-900">
                                Competitive
                              </h4>
                              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                <span className="text-xs">i</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-900">
                              <div>
                                <strong>Daily Reach:</strong> 1,100 - 2,800
                              </div>
                              <div>
                                <strong>Monthly Impressions:</strong> 64,956 -
                                84,811
                              </div>
                              <div>
                                <strong>Monthly Clicks:</strong> 302 - 590
                              </div>
                              <div>
                                <strong>Cost per Thousand Impressions:</strong>{" "}
                                $42 - $48
                              </div>
                              <div>
                                <strong>Cost per Click:</strong> $2.17 - $3.22
                              </div>
                            </div>

                            <div className="mt-6 text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                $2,700
                              </div>
                              <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto mt-2"></div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-semibold text-gray-900">
                                Prominent
                              </h4>
                              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                <span className="text-xs">i</span>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-900">
                              <div>
                                <strong>Daily Reach:</strong> 1,600 - 4,100
                              </div>
                              <div>
                                <strong>Monthly Impressions:</strong> 95,000 -
                                134,245
                              </div>
                              <div>
                                <strong>Monthly Clicks:</strong> 443 - 885
                              </div>
                              <div>
                                <strong>Cost per Thousand Impressions:</strong>{" "}
                                $31 - $50
                              </div>
                              <div>
                                <strong>Cost per Click:</strong> $2.09 - $3.10
                              </div>
                            </div>

                            <div className="mt-6 text-center">
                              <div className="text-2xl font-bold text-gray-900">
                                $3,800
                              </div>
                              <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto mt-2"></div>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-black mt-6">
                          * All estimates are per cycle. The statistics are
                          estimated expectations based on industry averages and
                          cannot be taken to infer actual performance. These
                          expectations can be used as a benchmark for your
                          campaign, individual campaign performance will vary.
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Chat Estimate */}
              {(() => {
                console.log("showChatEstimate state:", showChatEstimate);
                return showChatEstimate;
              })() && (
                <div className="mb-8 px-8">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-4 h-4 bg-blue-600 rounded mr-3"></div>
                      <span className="font-semibold text-gray-900">Chat</span>
                    </div>

                    <div className="grid grid-cols-4 gap-8 mb-6">
                      <div>
                        <div className="text-sm text-black mb-2">Tactics</div>
                        <div className="text-sm text-gray-900">
                          Smart Chatbot Silver
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-black mb-2">Leads</div>
                        <div className="text-sm text-gray-900">Unlimited</div>
                      </div>
                      <div>
                        <div className="text-sm text-black mb-2">
                          Recommended Investment*
                        </div>
                        <div className="text-sm text-gray-900"></div>
                      </div>
                      <div>
                        <div className="text-sm text-black mb-2">Budget</div>
                        <div className="text-lg font-bold text-gray-900">
                          $99
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-black">
                      * All estimates are per cycle. The statistics are
                      estimated expectations based on industry averages and
                      cannot be taken to infer actual performance. These
                      expectations can be used as a benchmark for your campaign,
                      individual campaign performance will vary.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="px-8 pb-8">
              {/* Performance Section */}
              <div className="mb-12">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div>
                    {/* PERFORMANCE - matching COMPUTER MARKET OVERVIEW typography */}
                    <h2
                      className="text-black text-left"
                      style={{
                        fontFamily: "Sohne",
                        fontWeight: "700",
                        fontStyle: "Dreiviertelfett",
                        fontSize: "50px",
                        lineHeight: "44px",
                        letterSpacing: "0",
                        textTransform: "uppercase",
                      }}
                    >
                      PERFORMANCE
                    </h2>
                    <div className="text-4xl text-black">85/100</div>
                  </div>
                  <div className="col-span-2 pl-8">
                    <p
                      className="text-black max-w-2xl font-MaisonNeue font-normal text-align"
                      style={{
                        fontFamily: "MaisonNeue",
                        fontWeight: "400",
                        fontStyle: "Mono",
                        fontSize: "15px",
                        lineHeight: "20px",
                        letterSpacing: "0",
                      }}
                    >
                      Optimizing your website's performance is crucial to
                      increasing
                      <br /> traffic, improving conversion rates, generating
                      more leads, and
                      <br /> increasing your revenue.
                    </p>
                  </div>
                </div>

                {/* Performance Modules Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8 max-lg:grid-cols-2 max-sm:grid-cols-1">
                  {/* Page Size */}
                  <div className="bg-black text-white rounded-none p-8 h-[470px] relative flex flex-col">
                    <div className="flex items-start justify-between mb-6 h-16">
                      <h3
                        className="text-white uppercase leading-tight"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: 700,
                          fontSize: "20px",
                          lineHeight: "20px",
                          letterSpacing: "0%",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        WEBSITE BUILD
                      </h3>
                      <div className="flex items-center gap-2">
                        <div
                          className="px-2 py-1 rounded-full text-xs font-bold text-black"
                          style={{
                            backgroundColor: "#60dc3c",
                          }}
                        >
                          PASS
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-2 h-32 -mt-8">
                      <div className="relative w-40 h-40 mt-1">
                        <svg className="w-40 h-40" viewBox="0 0 128 128">
                          {/* Gray arc - remaining 30% of semicircle */}
                          <path
                            d="M 79.31 18.69 A 52 52 0 0 1 102 102"
                            stroke="#232323"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                          {/* Green progress arc - 70% of semicircle */}
                          <path
                            d="M 26 102 A 52 52 0 0 1 79.31 18.69"
                            stroke="#60dc3c"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-16">
                          <img
                            src="/lovable-uploads/e9030cbb-939b-4105-84b7-6ddd4a8f3cee.png"
                            alt="Browser with globe"
                            className="w-10 h-10 mb-3"
                          />
                          <div
                            className="text-white uppercase text-center"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "32px",
                              lineHeight: "36px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.1)",
                            }}
                          >
                            3.6
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-start mt-6">
                      <div
                        className="text-2xl leading-[32px] tracking-normal text-white mb-3 mt-3 text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 100,
                        }}
                      >
                        A respectable pace. Well played.
                      </div>
                      <div
                        className="text-[16px] leading-[20px] tracking-normal text-white text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 200,
                        }}
                      >
                        The heavier the site page, the slower the load. For
                        optimal performance, try to keep page size below 3MB.
                      </div>
                      <div className="flex flex-row items-center pt-[15px]">
                        <div className="bg-[#FED502] w-[13px] h-[13px] rounded-full mr-[7px]"></div>
                        <p className="uppercase text-white text-[13px]">
                          <span className="mr-[20px]">1</span>ISSUE
                        </p>
                      </div>
                      <div className="flex flex-row items-center">
                        <div className="bg-[#5CD93D] w-[13px] h-[13px] rounded-full mr-[7px]"></div>
                        <p className="uppercase text-white text-[13px]">
                          <span className="mr-[20px]">6</span>OPTIMIZED
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Page Requests */}
                  <div className="bg-black text-white rounded-none p-8 h-[470px] relative flex flex-col">
                    <div className="flex items-start justify-between mb-6 h-16">
                      <h3
                        className="text-white uppercase leading-tight"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: 700,
                          fontSize: "20px",
                          lineHeight: "20px",
                          letterSpacing: "0%",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        SEO
                      </h3>
                      <div className="flex items-center gap-2">
                        <div
                          className="px-2 py-1 rounded-full text-xs font-bold text-black"
                          style={{
                            backgroundColor: "#60dc3c",
                          }}
                        >
                          PASS
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-2 h-32 -mt-8">
                      <div className="relative w-40 h-40 mt-2">
                        <svg className="w-40 h-40" viewBox="0 0 128 128">
                          {/* Gray arc - remaining 30% of semicircle */}
                          <path
                            d="M 79.31 18.69 A 52 52 0 0 1 102 102"
                            stroke="#232323"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                          {/* Green progress arc - 70% of semicircle */}
                          <path
                            d="M 26 102 A 52 52 0 0 1 79.31 18.69"
                            stroke="#60dc3c"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-16">
                          <img
                            src="/lovable-uploads/696f2073-76b2-4272-8f00-7d019ee0075d.png"
                            alt="Search/SEO"
                            className="w-12 h-12 mb-3"
                          />
                          <div
                            className="text-white uppercase text-center"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "32px",
                              lineHeight: "36px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.1)",
                            }}
                          >
                            60
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-start mt-12">
                      <div
                        className="text-2xl leading-[32px] tracking-normal text-white mb-3 text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 100,
                        }}
                      >
                        Serious room for improvement.
                      </div>
                      <div
                        className="text-[16px] leading-[20px] tracking-normal text-white text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 200,
                        }}
                      >
                        The more HTTP requests your website makes, the slower it
                        becomes. Try reducing the number of files your site
                        loads.
                      </div>
                      <div className="flex flex-row items-center pt-[15px] mb-[46px]">
                        <div className="bg-[#FED502] w-[13px] h-[13px] rounded-full mr-[7px]"></div>
                        <p className="uppercase text-white text-[13px]">
                          <span className="mr-[20px]">4</span>OPTIMIZED
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Page Speed */}
                  <div className="bg-black text-white rounded-none p-8 h-[470px] relative flex flex-col">
                    <div className="flex items-start justify-between mb-6 h-16">
                      <h3
                        className="text-white uppercase leading-tight"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: 700,
                          fontSize: "20px",
                          lineHeight: "20px",
                          letterSpacing: "0%",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        SOCIAL PRESENCE
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          FAIL
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-2 h-32 -mt-8">
                      <div className="relative w-40 h-40 mt-2">
                        <svg className="w-40 h-40" viewBox="0 0 128 128">
                          {/* Gray arc - remaining 30% of semicircle */}
                          <path
                            d="M 79.31 18.69 A 52 52 0 0 1 102 102"
                            stroke="#232323"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                          {/* Green progress arc - 70% of semicircle */}
                          <path
                            d="M 26 102 A 52 52 0 0 1 79.31 18.69"
                            stroke="#ef4444"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-16">
                          <img
                            src="/lovable-uploads/c2a65652-615a-4073-8368-10628f8620b5.png"
                            alt="Social Presence"
                            className="w-10 h-10 mb-3"
                          />
                          <div
                            className="text-white uppercase text-center"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "32px",
                              lineHeight: "36px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.1)",
                            }}
                          >
                            13.4
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-start mt-12">
                      <div
                        className="text-2xl leading-[32px] tracking-normal text-white mb-3 text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 100,
                        }}
                      >
                        We need to talk.
                      </div>
                      <div
                        className="text-[16px] leading-[20px] tracking-normal text-white text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 200,
                        }}
                      >
                        Best-in-class webpages should load under 3 seconds. Any
                        slower and visitors will abandon your site, reducing
                        conversions and sales.
                      </div>
                      <div className="flex flex-row items-center pt-[28px] mb-[40px]">
                        <div className="bg-[#FF4242] w-[13px] h-[13px] rounded-full mr-[7px]"></div>
                        <p className="uppercase text-white text-[13px]">
                          <span className="mr-[20px]">6</span>ISSUE
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Google Business Profile */}
                  <div className="bg-black text-white rounded-none p-8 h-[470px] relative flex flex-col">
                    <div className="flex items-start justify-between mb-6 h-16">
                      <h3
                        className="text-white uppercase leading-tight"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: 700,
                          fontSize: "18px",
                          lineHeight: "18px",
                          letterSpacing: "0%",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        GOOGLE BUSINESS PROFILE
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openModal("browserCaching")}
                          className="text-white hover:text-gray-300 transition-colors"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                        <div
                          className="px-2 py-1 rounded-full text-xs font-bold text-black"
                          style={{
                            backgroundColor: "#60dc3c",
                          }}
                        >
                          PASS
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-2 h-32 -mt-8">
                      <div className="relative w-40 h-40">
                        <svg className="w-40 h-40" viewBox="0 0 128 128">
                          {/* Gray arc - remaining 30% of semicircle */}
                          <path
                            d="M 79.31 18.69 A 52 52 0 0 1 102 102"
                            stroke="#232323"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                          {/* Green progress arc - 70% of semicircle */}
                          <path
                            d="M 26 102 A 52 52 0 0 1 79.31 18.69"
                            stroke="#60dc3c"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-16">
                          <div className="w-12 h-12 text-white mb-3 flex items-center justify-center">
                            <span className="text-4xl font-bold">G</span>
                          </div>
                          <div
                            className="text-white uppercase text-center"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "32px",
                              lineHeight: "36px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.1)",
                            }}
                          >
                            65
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-start mt-12">
                      <div
                        className="text-2xl leading-[32px] tracking-normal text-white mb-3 text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 100,
                        }}
                      >
                        A respectable pace. Well played.
                      </div>
                      <div
                        className="text-[16px] leading-[20px] tracking-normal text-white text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 200,
                        }}
                      >
                        The heavier the site page, the slower the load. For
                        optimal performance, try to keep page size below 3MB.
                      </div>
                    </div>
                  </div>

                  {/* Advertising */}
                  <div className="bg-black text-white rounded-none p-8 h-[470px] relative flex flex-col">
                    <div className="flex items-start justify-between mb-6 h-16">
                      <h3
                        className="text-white uppercase leading-tight"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: 700,
                          fontSize: "20px",
                          lineHeight: "20px",
                          letterSpacing: "0%",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        ADVERTISING
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openModal("pageRedirects")}
                          className="text-white hover:text-gray-300 transition-colors"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                        <div
                          className="px-2 py-1 rounded-full text-xs font-bold text-black"
                          style={{
                            backgroundColor: "#60dc3c",
                          }}
                        >
                          PASS
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-2 h-32 -mt-8">
                      <div className="relative w-40 h-40">
                        <svg className="w-40 h-40" viewBox="0 0 128 128">
                          {/* Gray arc - remaining 30% of semicircle */}
                          <path
                            d="M 79.31 18.69 A 52 52 0 0 1 102 102"
                            stroke="#232323"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                          {/* Green progress arc - 70% of semicircle */}
                          <path
                            d="M 26 102 A 52 52 0 0 1 79.31 18.69"
                            stroke="#60dc3c"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-16">
                          <img
                            src="/lovable-uploads/04447370-94c6-4a8c-bb5e-8f9358ea1516.png"
                            alt="Advertising"
                            className="w-10 h-10 mb-3"
                          />
                          <div
                            className="text-white uppercase text-center"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "32px",
                              lineHeight: "36px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.1)",
                            }}
                          >
                            60
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-start mt-12">
                      <div
                        className="text-2xl leading-[32px] tracking-normal text-white mb-3 text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 100,
                        }}
                      >
                        Serious room for improvement.
                      </div>
                      <div
                        className="text-[16px] leading-[20px] tracking-normal text-white text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 200,
                        }}
                      >
                        The more HTTP requests your website makes, the slower it
                        becomes. Try reducing the number of files your site
                        loads.
                      </div>
                    </div>
                  </div>

                  {/* Analytics */}
                  <div className="bg-black text-white rounded-none p-8 h-[470px] relative flex flex-col">
                    <div className="flex items-start justify-between mb-6 h-16">
                      <h3
                        className="text-white uppercase leading-tight"
                        style={{
                          fontFamily: "Söhne Schmal, sans-serif",
                          fontWeight: 700,
                          fontSize: "20px",
                          lineHeight: "20px",
                          letterSpacing: "0%",
                          transform: "scaleY(1.4)",
                        }}
                      >
                        ANALYTICS
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openModal("imageSize")}
                          className="text-white hover:text-gray-300 transition-colors"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                        <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          FAIL
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-2 h-32 -mt-8">
                      <div className="relative w-40 h-40">
                        <svg className="w-40 h-40" viewBox="0 0 128 128">
                          {/* Gray arc - remaining 30% of semicircle */}
                          <path
                            d="M 79.31 18.69 A 52 52 0 0 1 102 102"
                            stroke="#232323"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                          {/* Green progress arc - 70% of semicircle */}
                          <path
                            d="M 26 102 A 52 52 0 0 1 79.31 18.69"
                            stroke="#ef4444"
                            strokeWidth="8"
                            fill="transparent"
                            strokeLinecap="butt"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-16">
                          <img
                            src="/lovable-uploads/d4449d6c-5071-4ed9-b17a-e49f2d91343b.png"
                            alt="Analytics"
                            className="w-10 h-10 mb-3"
                          />
                          <div
                            className="text-white uppercase text-center"
                            style={{
                              fontFamily: "Oswald, sans-serif",
                              fontWeight: 500,
                              fontSize: "32px",
                              lineHeight: "36px",
                              letterSpacing: "-1px",
                              transform: "scaleY(1.1)",
                            }}
                          >
                            13.4
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-start mt-12">
                      <div
                        className="text-2xl leading-[32px] tracking-normal text-white mb-3 text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 100,
                        }}
                      >
                        We need to talk.
                      </div>
                      <div
                        className="text-[16px] leading-[20px] tracking-normal text-white text-left"
                        style={{
                          fontFamily: "Inter",
                          fontWeight: 200,
                        }}
                      >
                        Best-in-class webpages should become interactive within
                        5.3 seconds. Any slower and visitors will abandon your
                        site, reducing conversions and sales.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="max-w-6xl mx-auto mb-8 bg-gray-200" />

              {/* Business Benchmarks Section */}
              <div className="pt-8">
                {/* BUSINESS BENCHMARKS - matching COMPUTER MARKET OVERVIEW typography */}
                <h2
                  className="text-black text-left uppercase"
                  style={{
                    fontSize: "37.5px",
                    lineHeight: "44px",
                    marginBottom: "32px",
                    fontFamily: "Oswald, sans-serif",
                    fontWeight: 500,
                    letterSpacing: "-1px",
                    transform: "scaleY(1.4)",
                    textRendering: "optimizeLegibility",
                  }}
                >
                  BUSINESS BENCHMARKS
                </h2>

                <div className="bg-white border-b border-gray-200 overflow-hidden relative">
                  {/* Loading Overlay */}
                  {isScanningBusinesses && (
                    <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-10 flex items-center justify-center">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <div className="text-sm font-[500] text-gray-700">
                          Scanning businesses...
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Updating benchmark data
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Header */}
                  <div className="bg-white">
                    <div className="grid grid-cols-4 gap-0">
                      <div className="p-4"></div>

                      {/* Apple.com Column */}
                      <div className="text-center p-4 border-r border-gray-200 bg-blue-50">
                        <div className="text-sm font-[500] text-gray-800 mb-2">
                          Apple.com
                        </div>
                        <div className="bg-green-500 text-white text-sm px-3 py-1 rounded-lg inline-block font-[500] mb-2">
                          85
                        </div>
                        <div className="w-[97px] h-[55px] border-[1px] border-black/30 mx-auto flex items-center justify-center overflow-hidden">
                          <img
                            src="/lovable-uploads/Comimg-1.svg"
                            alt="Apple MacBook Air website preview"
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                      </div>

                      {/* Samsung.com Column */}
                      <div className="text-center p-4 border-r border-gray-200 bg-blue-50">
                        <div className="text-sm font-[500] text-gray-800 mb-2">
                          Samsung.com
                        </div>
                        <div className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-lg inline-block font-[500] mb-2">
                          62
                        </div>
                        <div className="w-[99px] h-[56px] border-[1px] border-black/30 mx-auto flex items-center justify-center overflow-hidden">
                          <img
                            src="/lovable-uploads/Comimg-2.svg"
                            alt="Samsung Galaxy Z Fold7 website preview"
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                      </div>

                      {/* Add Competitor Button */}
                      <div className="flex items-center justify-center p-4 bg-blue-50">
                        <button
                          onClick={() => {
                            console.log(
                              "Business Benchmarks Add Competitor clicked!"
                            );
                            handleAddCompetitor();
                          }}
                          className="bg-white border-2 border-white text-black text-sm px-3 py-2 rounded-full hover:bg-gray-50 inline-flex items-center gap-2 shadow-sm"
                        >
                          <span className="text-lg">+</span>
                          <span>Add Competitor</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Get Found Section */}
                  <div className="border-b border-gray-200">
                    <div className="border-b border-gray-200 pt-4">
                      <div className="px-4 py-2">
                        <h3
                          className="text-black font-MaisonNeue font-normal"
                          style={{
                            fontSize: "16px",
                            lineHeight: "20px",
                            letterSpacing: "0%",
                            fontFamily: "Maison Neue, monospace",
                          }}
                        >
                          Get Found
                        </h3>
                      </div>
                    </div>

                    {/* Website Build */}
                    <div>
                      <div
                        className="grid grid-cols-4 gap-0 border-b border-gray-100 hover:bg-white cursor-pointer"
                        onClick={() => toggleRow("websiteBuild")}
                      >
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0.05em",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Website Build
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    Website Build analysis examines your site's
                                    technical foundation, mobile responsiveness,
                                    code quality, and essential features like
                                    sitemaps, images, and e-commerce
                                    capabilities.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <ChevronDown
                              className={`w-4 h-4 text-black transition-transform ${
                                expandedRows.includes("websiteBuild")
                                  ? "rotate-180"
                                  : ""
                              }`}
                              strokeWidth={4}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>

                      {expandedRows.includes("websiteBuild") && (
                        <div className="bg-white border-t border-gray-200">
                          <div className="p-4 space-y-3">
                            <div className="space-y-3">
                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Mobile Friendly
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Whether your website displays properly
                                        on mobile devices
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Tablet Friendly
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Whether your website displays properly
                                        on tablet devices
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Code Quality
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Quality and structure of your website's
                                        code
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Optimized
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Optimized
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Sitemap
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        XML file that lists all pages on your
                                        website for search engines
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Valid
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Valid
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Images
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Optimization and proper formatting of
                                        images on your website
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Optimized
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Partial
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Alternative Text
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Text descriptions for images to improve
                                        accessibility and SEO
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    No Issues
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    No Issues
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Website Icon
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Favicon that appears in browser tabs and
                                        bookmarks
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <span className="text-xs text-black">
                                    20+ pages found
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <span className="text-xs text-black">
                                    15+ pages found
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    CMS
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Content Management System used to build
                                        and manage your website
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <span className="text-sm text-gray-800">
                                    WordPress
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <span className="text-sm text-gray-800">
                                    Custom
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    E-Commerce
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Online shopping functionality on your
                                        website
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Live Chat
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Real-time chat functionality for
                                        customer support
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Search Engine Optimization */}
                    <div>
                      <div
                        className="grid grid-cols-4 gap-0 border-b border-gray-100 hover:bg-white cursor-pointer"
                        onClick={() => toggleRow("seo")}
                      >
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-[96px] text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0.05em",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Search Engine Optimization
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    SEO analysis examines your website's search
                                    engine optimization including meta tags,
                                    keywords, site structure, and content
                                    optimization to improve search rankings.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <ChevronDown
                              className={`w-4 h-4 text-black transition-transform ${
                                expandedRows.includes("seo") ? "rotate-180" : ""
                              }`}
                              strokeWidth={4}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>

                      {expandedRows.includes("seo") && (
                        <div className="bg-white border-b border-gray-100">
                          <div className="grid grid-cols-4 gap-0">
                            <div className="col-span-4 p-4 space-y-3">
                              <div className="space-y-3">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Page Titles
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          Title tags that appear in search
                                          results and browser tabs
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2 text-left">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Optimized
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 text-left">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Optimized
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Meta Descriptions
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          HTML tags that provide information
                                          about your webpage to search engines
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Optimized
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Optimized
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Keywords
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          H1, H2, H3 tags that structure your
                                          content for search engines
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Optimized
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Partial
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      URL Structure
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          Internal and external links that help
                                          search engines understand your site
                                          structure
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Valid
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Valid
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Schema Markup
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          Structured data markup that helps
                                          search engines understand your content
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Partial
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Not detected
                                    </span>
                                  </div>
                                  <div></div>
                                </div>
                              </div>
                            </div>
                            <div className="px-4 py-2 border-r border-gray-200">
                              {/* Apple.com column - empty when expanded */}
                            </div>
                            <div className="px-4 py-2 border-r border-gray-200">
                              {/* Samsung.com column - empty when expanded */}
                            </div>
                            <div className="px-4 py-2"></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Search Presence and Engagement */}
                    <div>
                      <div
                        className="grid grid-cols-4 gap-0 border-b border-gray-100 hover:bg-white cursor-pointer"
                        onClick={() => toggleRow("searchPresence")}
                      >
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-[103px] text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0%",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Search Presence and Engagement
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    Search Presence measures your website's
                                    visibility and engagement in search results
                                    including indexed pages, backlinks, and
                                    social signals.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <ChevronDown
                              className={`w-4 h-4 text-black transition-transform ${
                                expandedRows.includes("searchPresence")
                                  ? "rotate-180"
                                  : ""
                              }`}
                              strokeWidth={4}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                            <X className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>

                      {expandedRows.includes("searchPresence") && (
                        <div className="bg-white border-b border-gray-100">
                          <div className="grid grid-cols-4 gap-0">
                            <div className="col-span-4 p-4 space-y-3">
                              <div className="space-y-3">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Social Media
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          Your presence and activity on social
                                          media platforms
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      20+ pages found (3 pages linked)
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      15+ pages found (2 pages linked)
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Content Management
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          Content Management System used to
                                          build and manage your website
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      WordPress
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Custom
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Blog Posts
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          Regular blog content that helps with
                                          SEO and customer engagement
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Detected
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Not detected
                                    </span>
                                  </div>
                                  <div></div>
                                </div>

                                <div className="grid grid-cols-4 gap-4 items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-800">
                                      Review Management
                                    </span>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>
                                          System for managing and responding to
                                          customer reviews
                                        </p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                  <div className="flex items-center gap-2 text-left">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Detected
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 text-left">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <span className="text-sm text-gray-800">
                                      Not detected
                                    </span>
                                  </div>
                                  <div></div>
                                </div>
                              </div>
                            </div>
                            <div className="px-4 py-2 border-r border-gray-200">
                              {/* Apple.com column - empty when expanded */}
                            </div>
                            <div className="px-4 py-2 border-r border-gray-200">
                              {/* Samsung.com column - empty when expanded */}
                            </div>
                            <div className="px-4 py-2"></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Google Business Profile */}
                    <div>
                      <div
                        className="grid grid-cols-4 gap-0 hover:bg-white cursor-pointer"
                        onClick={() => toggleRow("googleBusiness")}
                      >
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0%",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Google Business Profile
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    Google Business Profile analysis checks your
                                    local business listing, reviews, photos, and
                                    information accuracy on Google.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <ChevronDown
                              className={`w-4 h-4 text-black transition-transform ${
                                expandedRows.includes("googleBusiness")
                                  ? "rotate-180"
                                  : ""
                              }`}
                              strokeWidth={4}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>

                      {expandedRows.includes("googleBusiness") && (
                        <div className="bg-white border-t border-gray-200">
                          <div className="p-4 space-y-3">
                            <div className="space-y-3">
                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Google Business Profile:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Your business listing on Google Maps and
                                        Search that shows your business
                                        information
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-2 h-2 bg-transparent rounded-full"></div>
                                  <a
                                    href="https://www.google.com/maps/place/Pristine+Pool+Services+of+SW+FL/@26.9754221,-82.1014621,3444m/data=!3m1!1e3!4m6!3m5!1s0x88dca9c77c695555:0xa1fd2bb90a5aeca!8m2!3d26.9751692!4d-82.0983496!16s%2Fg%2F11ggzcd96l?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                                  >
                                    Show Map
                                  </a>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-2 h-2 bg-transparent rounded-full"></div>
                                  <a
                                    href="https://www.google.com/maps/place/Pristine+Pool+Services+of+SW+FL/@26.9754221,-82.1014621,3444m/data=!3m1!1e3!4m6!3m5!1s0x88dca9c77c695555:0xa1fd2bb90a5aeca!8m2!3d26.9751692!4d-82.0983496!16s%2Fg%2F11ggzcd96l?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                                  >
                                    Show Map
                                  </a>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Business Name:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        The official business name displayed on
                                        your Google Business Profile
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Business Website:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        The website URL linked to your Google
                                        Business Profile
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Business Phone:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        The contact phone number listed on your
                                        Google Business Profile
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Business Address:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        The physical address of your business
                                        displayed on Google Maps
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Business Hours:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Operating hours displayed on your Google
                                        Business Profile
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Google Rating:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Average star rating based on customer
                                        reviews on Google
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    5.0 ⭐⭐⭐⭐⭐
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    5.0 ⭐⭐⭐⭐⭐
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Google Reviews:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Total number of customer reviews on your
                                        Google Business Profile
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    2 reviews
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    2 reviews
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Photos:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Business photos uploaded to your Google
                                        Business Profile
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <a
                                    href="https://www.google.com/maps/place/Pristine+Pool+Services+of+SW+FL/@26.9754221,-82.1014621,3444m/data=!3m1!1e3!4m6!3m5!1s0x88dca9c77c695555:0xa1fd2bb90a5aeca!8m2!3d26.9751692!4d-82.0983496!16s%2Fg%2F11ggzcd96l?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                                  >
                                    Example Photo
                                  </a>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <a
                                    href="https://www.google.com/maps/place/Pristine+Pool+Services+of+SW+FL/@26.9754221,-82.1014621,3444m/data=!3m1!1e3!4m6!3m5!1s0x88dca9c77c695555:0xa1fd2bb90a5aeca!8m2!3d26.9751692!4d-82.0983496!16s%2Fg%2F11ggzcd96l?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                                  >
                                    Example Photo
                                  </a>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-800">
                                    Listings Grader:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>
                                        Tool to audit and grade your business
                                        listings across various platforms
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  <a
                                    href="#"
                                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                                  >
                                    Go to Manual Audit
                                  </a>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  <a
                                    href="#"
                                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                                  >
                                    Go to Manual Audit
                                  </a>
                                </div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Scale Your Business Section */}
                  <div className="border-b border-gray-200">
                    <div className="border-b border-gray-200 pt-8">
                      <div className="px-4 py-2">
                        <h3
                          className="text-black font-MaisonNeue font-normal"
                          style={{
                            fontSize: "16px",
                            lineHeight: "20px",
                            letterSpacing: "0%",
                            fontFamily: "Maison Neue, monospace",
                          }}
                        >
                          Scale Your Business
                        </h3>
                      </div>
                    </div>

                    {/* Search Advertising */}
                    <div>
                      <div
                        className="grid grid-cols-4 gap-0 border-b border-gray-100 hover:bg-white cursor-pointer"
                        onClick={() => toggleRow("searchAdvertising")}
                      >
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0%",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Search Advertising
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    Search Advertising analysis examines your
                                    Google Ads presence, keyword targeting, and
                                    paid search performance.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <ChevronDown
                              className={`w-4 h-4 text-black transition-transform ${
                                expandedRows.includes("searchAdvertising")
                                  ? "rotate-180"
                                  : ""
                              }`}
                              strokeWidth={4}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm">!</span>
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>

                      {expandedRows.includes("searchAdvertising") && (
                        <div className="bg-white border-t border-gray-200">
                          <div className="p-4 space-y-3">
                            <div className="space-y-3">
                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-800">
                                    Google Ads:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <div className="max-w-xs">
                                        <p className="text-sm">
                                          Checks if your website is running
                                          Google Ads campaigns for search
                                          results advertising.
                                        </p>
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-800">
                                    Microsoft Ads (Bing):
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <div className="max-w-xs">
                                        <p className="text-sm">
                                          Checks if your website is running
                                          Microsoft Advertising (formerly Bing
                                          Ads) campaigns.
                                        </p>
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-800">
                                    Google Shopping Ads:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <div className="max-w-xs">
                                        <p className="text-sm">
                                          Checks if your website is running
                                          Google Shopping campaigns for product
                                          listings.
                                        </p>
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-800">
                                    Local Service Ads:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <div className="max-w-xs">
                                        <p className="text-sm">
                                          Checks if your business is running
                                          Google Local Service Ads for local
                                          customer acquisition.
                                        </p>
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Active
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Partial
                                  </span>
                                </div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Facebook Advertising */}
                    <div>
                      <div
                        className="grid grid-cols-4 gap-0 hover:bg-white cursor-pointer"
                        onClick={() => toggleRow("facebookAdvertising")}
                      >
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0%",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Facebook Advertising
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    Facebook Advertising analysis examines your
                                    social media advertising campaigns,
                                    targeting, and performance on Facebook and
                                    Instagram.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <ChevronDown
                              className={`w-4 h-4 text-black transition-transform ${
                                expandedRows.includes("facebookAdvertising")
                                  ? "rotate-180"
                                  : ""
                              }`}
                              strokeWidth={4}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>

                      {expandedRows.includes("facebookAdvertising") && (
                        <div className="bg-white border-t border-gray-200">
                          <div className="p-4 space-y-3">
                            <div className="space-y-3">
                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-800">
                                    Facebook Pixel:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <div className="max-w-xs">
                                        <p className="text-sm">
                                          Facebook Pixel is a tracking code that
                                          measures the effectiveness of your
                                          advertising by understanding the
                                          actions people take on your website.
                                        </p>
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>

                              <div className="grid grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-800">
                                    Facebook Ads:
                                  </span>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <div className="max-w-xs">
                                        <p className="text-sm">
                                          Checks if your business is running
                                          Facebook advertising campaigns to
                                          reach targeted audiences on Facebook
                                          and Instagram.
                                        </p>
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Not detected
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-left">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm text-gray-800">
                                    Detected
                                  </span>
                                </div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Convert & Keep Customers Section (Analytics) */}
                  <div>
                    <div className="border-b border-gray-200 pt-8">
                      <div className="px-4 py-2">
                        <h3
                          className="text-black font-MaisonNeue font-normal"
                          style={{
                            fontSize: "16px",
                            lineHeight: "20px",
                            letterSpacing: "0%",
                            fontFamily: "Maison Neue, monospace",
                          }}
                        >
                          Convert & Keep Customers
                        </h3>
                      </div>
                    </div>

                    {/* Analytics */}
                    <div>
                      <div className="grid grid-cols-4 gap-0 hover:bg-white">
                        <div className="flex items-center justify-between px-4 py-3 border-r border-gray-200 relative">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-black font-MaisonNeue font-normal"
                              style={{
                                fontSize: "13px",
                                lineHeight: "16px",
                                letterSpacing: "0%",
                                fontFamily: "Maison Neue, monospace",
                              }}
                            >
                              Analytics
                            </span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-[13px] h-[13px] text-gray-400 hover:text-black cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <p className="text-sm">
                                    Analytics analyzes your website tracking
                                    implementation, including Google Analytics
                                    setup to measure website traffic, user
                                    behavior, and conversion tracking.
                                  </p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex items-center gap-3 ml-4"></div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3 border-r border-gray-200 flex items-center justify-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="px-4 py-3"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Modal */}
          <Dialog open={!!activeModal} onOpenChange={() => closeModal()}>
            <DialogContent className="max-w-md max-h-[80vh] bg-white overflow-y-auto">
              {activeModal &&
                modalContent[activeModal as keyof typeof modalContent] && (
                  <>
                    <DialogHeader className="text-center">
                      <DialogTitle className="text-xl font-bold text-black">
                        {
                          modalContent[activeModal as keyof typeof modalContent]
                            .title
                        }
                      </DialogTitle>
                      <p className="text-sm text-black">
                        {
                          modalContent[activeModal as keyof typeof modalContent]
                            .subtitle
                        }
                      </p>
                      {modalContent[activeModal as keyof typeof modalContent]
                        .scores && (
                        <div className="flex justify-center items-center gap-4 my-4">
                          <div className="flex items-center gap-2">
                            <div className="text-2xl font-bold text-orange-500">
                              {
                                modalContent[
                                  activeModal as keyof typeof modalContent
                                ].scores.issues
                              }
                            </div>
                            <div className="text-xs text-black uppercase">
                              Issues
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-2xl font-bold text-green-500">
                              {
                                modalContent[
                                  activeModal as keyof typeof modalContent
                                ].scores.optimized
                              }
                            </div>
                            <div className="text-xs text-black uppercase">
                              Optimized
                            </div>
                          </div>
                        </div>
                      )}
                    </DialogHeader>

                    <div className="space-y-4 text-left">
                      <div>
                        <h4 className="font-bold text-black mb-2">
                          Why is this important?
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {
                            modalContent[
                              activeModal as keyof typeof modalContent
                            ].importance
                          }
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold text-black mb-2">
                          How I compare to others?
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {
                            modalContent[
                              activeModal as keyof typeof modalContent
                            ].comparison
                          }
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold text-black mb-2">
                          Solution Tip
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {
                            modalContent[
                              activeModal as keyof typeof modalContent
                            ].solution
                          }
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold text-black mb-2">
                          How we test for this
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {
                            modalContent[
                              activeModal as keyof typeof modalContent
                            ].testing
                          }
                        </p>
                      </div>

                      {modalContent[activeModal as keyof typeof modalContent]
                        .source && (
                        <div className="text-xs text-gray-500 italic">
                          {
                            modalContent[
                              activeModal as keyof typeof modalContent
                            ].source
                          }
                        </div>
                      )}
                    </div>
                  </>
                )}
            </DialogContent>
          </Dialog>

          {/* Estimate Type Modal */}
          <Dialog
            open={showEstimateModal}
            onOpenChange={(open) => {
              setShowEstimateModal(open);
              if (!open) {
                setEstimateStep(1);
                setSelectedGoals([]);
                setShowSolutions(false);
                setIsFetchingSolutions(false);
              }
            }}
          >
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white p-6">
              {/* Increased width and made scrollable */}
              {estimateStep === 1 ? (
                <>
                  <DialogHeader className="text-left">
                    <div className="flex items-center justify-between mb-4">
                      <DialogTitle className="text-lg font-bold text-black">
                        Select Estimate Type
                      </DialogTitle>
                      <button
                        onClick={() => setShowEstimateModal(false)}
                        className="text-gray-400 hover:text-black text-xl"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-sm text-black mb-6">
                      Select the type of estimate you want to create.
                    </p>
                  </DialogHeader>

                  <div className="space-y-4">
                    {/* XMO Option */}
                    <div className="border border-gray-200 rounded p-4">
                      <div className="flex items-start space-x-3">
                        <input
                          type="radio"
                          name="estimateType"
                          value="xmo"
                          className="mt-1 w-4 h-4 text-blue-600"
                          checked={selectedEstimateType === "xmo"}
                          onChange={(e) =>
                            setSelectedEstimateType(e.target.value)
                          }
                        />
                        <div className="flex-1">
                          <div className="text-sm font-bold text-blue-600 mb-2">
                            XMO (Cross-Media Optimization Technology) Estimate
                          </div>
                          <div className="text-xs text-black leading-relaxed">
                            Ideal forecasting for clients who are looking to
                            employ multiple tactics without assigning fixed
                            budgets by media channel. The budget will get
                            allocated and optimized based on the channel
                            performance.
                          </div>
                          <div className="text-xs text-black mt-2">
                            XMO campaigns must have a $3,000 minimum ad products
                            budget.
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Standard DMS Option */}
                    <div className="border border-gray-200 rounded p-4">
                      <div className="flex items-start space-x-3">
                        <input
                          type="radio"
                          name="estimateType"
                          value="standard"
                          className="mt-1 w-4 h-4 text-blue-600"
                          checked={selectedEstimateType === "standard"}
                          onChange={(e) =>
                            setSelectedEstimateType(e.target.value)
                          }
                        />
                        <div className="flex-1">
                          <div className="text-sm font-bold text-blue-600 mb-2">
                            Standard DMS Estimate
                          </div>
                          <div className="text-xs text-black leading-relaxed">
                            Ideal for clients who are looking to assign fixed
                            budget by ad product. Unlike in XMO, the budget will
                            not be shared between channels.
                          </div>
                          <div className="text-xs text-black mt-2">
                            Campaigns can have{" "}
                            <span className="font-bold">any goal(s)</span> and{" "}
                            <span className="font-bold">
                              various budget minimums
                            </span>
                            .
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-6">
                    <button
                      onClick={() => setEstimateStep(2)}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded text-sm font-[500] hover:bg-gray-300 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </>
              ) : estimateStep === 2 ? (
                <>
                  <DialogHeader className="text-left">
                    <div className="flex items-center justify-between mb-4">
                      <DialogTitle className="text-lg font-bold text-black">
                        Select Marketing Goals And Recommended Solutions
                      </DialogTitle>
                      <button
                        onClick={() => setShowEstimateModal(false)}
                        className="text-gray-400 hover:text-black text-xl"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-sm text-black mb-6">
                      Select marketing goals to find the right solutions for
                      this business
                    </p>
                  </DialogHeader>

                  <div className="space-y-4">
                    {/* Use scan results checkbox */}
                    <div className="flex items-center space-x-3 mb-6">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600"
                        defaultChecked
                      />
                      <span className="text-sm text-gray-700">
                        Use scan results to recommend solutions
                      </span>
                    </div>

                    {isFetchingSolutions ? (
                      <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto mb-4"></div>
                        <div className="text-sm font-[500] text-gray-700">
                          FETCHING THE RECOMMENDED SOLUTIONS...
                        </div>
                      </div>
                    ) : showSolutions ? (
                      <>
                        {/* Selected Goals with Checkboxes */}
                        <div className="space-y-3 mb-6">
                          {selectedGoals.includes("leads") && (
                            <div className="border border-gray-200 rounded p-4">
                              <div className="flex items-start space-x-3">
                                <input
                                  type="checkbox"
                                  className="w-4 h-4 text-blue-600 mt-1"
                                  checked
                                  readOnly
                                />
                                <div className="w-6 h-6 mt-1">
                                  <svg
                                    className="w-6 h-6 text-blue-600"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 4L13.5 7H7V9H13.5L15 12L21 9ZM16 13H8C6.9 13 6 13.9 6 15V19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V15C18 13.9 17.1 13 16 13Z" />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <div className="text-sm font-bold text-blue-600">
                                      Leads
                                    </div>
                                    <svg
                                      width="10"
                                      height="6"
                                      viewBox="0 0 10 6"
                                      fill="none"
                                      className="text-gray-400"
                                    >
                                      <path
                                        d="M1 1L5 5L9 1"
                                        stroke="#666666"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </div>
                                  <div className="text-xs text-black mt-1">
                                    Get leads and other conversions by
                                    encouraging customers to take actions
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {selectedGoals.includes("engagement") && (
                            <div className="border border-gray-200 rounded p-4">
                              <div className="flex items-start space-x-3">
                                <input
                                  type="checkbox"
                                  className="w-4 h-4 text-blue-600 mt-1"
                                  checked
                                  readOnly
                                />
                                <div className="w-6 h-6 mt-1">
                                  <svg
                                    className="w-6 h-6 text-blue-600"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2ZM4 14L5 17H9L7 19L8 22L4 20L0 22L1 19L-1 17H3L4 14ZM20 14L21 17H25L23 19L24 22L20 20L16 22L17 19L15 17H19L20 14Z" />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <div className="text-sm font-bold text-blue-600">
                                      Engagement
                                    </div>
                                    <svg
                                      width="10"
                                      height="6"
                                      viewBox="0 0 10 6"
                                      fill="none"
                                      className="text-gray-400"
                                    >
                                      <path
                                        d="M1 1L5 5L9 1"
                                        stroke="#666666"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </div>
                                  <div className="text-xs text-black mt-1">
                                    Get the right people to visit your website
                                    and engage with your posts
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {selectedGoals.includes("brand") && (
                            <div className="border border-gray-200 rounded p-4">
                              <div className="flex items-start space-x-3">
                                <input
                                  type="checkbox"
                                  className="w-4 h-4 text-blue-600 mt-1"
                                  checked
                                  readOnly
                                />
                                <div className="w-6 h-6 mt-1">
                                  <svg
                                    className="w-6 h-6 text-blue-600"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <div className="text-sm font-bold text-blue-600">
                                      Brand Awareness
                                    </div>
                                    <svg
                                      width="10"
                                      height="6"
                                      viewBox="0 0 10 6"
                                      fill="none"
                                      className="text-gray-400"
                                    >
                                      <path
                                        d="M1 1L5 5L9 1"
                                        stroke="#666666"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </div>
                                  <div className="text-xs text-black mt-1">
                                    Reach broad audience and build awareness
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Solutions Grid */}
                        <div className="grid grid-cols-3 gap-4 text-xs">
                          {/* Get Found Column */}
                          <div>
                            <div className="font-bold text-gray-800 mb-3">
                              Get Found
                            </div>
                            <div className="space-y-2">
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>SEO</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <span>Websites</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Social Media Marketing</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <span>Creative Service</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Premium Listings</span>
                              </div>
                            </div>
                          </div>

                          {/* Scale Your Business Column */}
                          <div>
                            <div className="font-bold text-gray-800 mb-3">
                              Scale Your Business
                            </div>
                            <div className="space-y-2">
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Search Ads</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Targeted Display</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Social Ads</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>YouTube Ads</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <span>Targeted Email Marke...</span>
                              </div>
                            </div>
                          </div>

                          {/* Convert & Keep Customers Column */}
                          <div>
                            <div className="font-bold text-gray-800 mb-3">
                              Convert & Keep Customers
                            </div>
                            <div className="space-y-2">
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Dash by LocalIQ</span>
                              </div>
                              <div className="border border-gray-200 rounded p-2 bg-white">
                                <input
                                  type="checkbox"
                                  className="w-3 h-3 mr-2"
                                />
                                <span>Chat</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Initial Goal Selection */}
                        {/* Leads */}
                        <div className="border border-gray-200 rounded p-4">
                          <div className="flex items-start space-x-3">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-blue-600 mt-1"
                              checked={selectedGoals.includes("leads")}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  const newGoals = [...selectedGoals, "leads"];
                                  setSelectedGoals(newGoals);
                                } else {
                                  setSelectedGoals(
                                    selectedGoals.filter((g) => g !== "leads")
                                  );
                                }
                              }}
                            />
                            <div className="w-6 h-6 mt-1">
                              <svg
                                className="w-6 h-6 text-blue-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 4L13.5 7H7V9H13.5L15 12L21 9ZM16 13H8C6.9 13 6 13.9 6 15V19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V15C18 13.9 17.1 13 16 13Z" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div className="text-sm font-bold text-blue-600">
                                  Leads
                                </div>
                                <button
                                  onClick={() => {
                                    if (expandedGoals.includes("leads")) {
                                      setExpandedGoals(
                                        expandedGoals.filter(
                                          (g) => g !== "leads"
                                        )
                                      );
                                    } else {
                                      setExpandedGoals([
                                        ...expandedGoals,
                                        "leads",
                                      ]);
                                    }
                                  }}
                                >
                                  <svg
                                    width="10"
                                    height="6"
                                    viewBox="0 0 10 6"
                                    fill="none"
                                    className={`text-gray-400 transition-transform ${
                                      expandedGoals.includes("leads")
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  >
                                    <path
                                      d="M1 1L5 5L9 1"
                                      stroke="#666666"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                              </div>
                              <div className="text-xs text-black mt-1">
                                Get leads and other conversions by encouraging
                                customers to take actions
                              </div>
                              {expandedGoals.includes("leads") && (
                                <div className="mt-3 grid grid-cols-3 gap-6">
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Get Found
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          SEO
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Websites
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Social Media Marketing
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Creative Service
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Premium Listings
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Scale Your Business
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          XMO (Cross-Media Optimisation
                                          Technology)
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Search Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Targeted Display
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Social Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          YouTube Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Targeted Email Marketing
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Convert & Keep Customers
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Dash by LocalIQ
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Chat
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Engagement */}
                        <div className="border border-gray-200 rounded p-4">
                          <div className="flex items-start space-x-3">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-blue-600 mt-1"
                              checked={selectedGoals.includes("engagement")}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  const newGoals = [
                                    ...selectedGoals,
                                    "engagement",
                                  ];
                                  setSelectedGoals(newGoals);
                                } else {
                                  setSelectedGoals(
                                    selectedGoals.filter(
                                      (g) => g !== "engagement"
                                    )
                                  );
                                }
                              }}
                            />
                            <div className="w-6 h-6 mt-1">
                              <svg
                                className="w-6 h-6 text-blue-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2ZM4 14L5 17H9L7 19L8 22L4 20L0 22L1 19L-1 17H3L4 14ZM20 14L21 17H25L23 19L24 22L20 20L16 22L17 19L15 17H19L20 14Z" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div className="text-sm font-bold text-blue-600">
                                  Engagement
                                </div>
                                <button
                                  onClick={() => {
                                    if (expandedGoals.includes("engagement")) {
                                      setExpandedGoals(
                                        expandedGoals.filter(
                                          (g) => g !== "engagement"
                                        )
                                      );
                                    } else {
                                      setExpandedGoals([
                                        ...expandedGoals,
                                        "engagement",
                                      ]);
                                    }
                                  }}
                                >
                                  <svg
                                    width="10"
                                    height="6"
                                    viewBox="0 0 10 6"
                                    fill="none"
                                    className={`text-gray-400 transition-transform ${
                                      expandedGoals.includes("engagement")
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  >
                                    <path
                                      d="M1 1L5 5L9 1"
                                      stroke="#666666"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                              </div>
                              <div className="text-xs text-black mt-1">
                                Get the right people to visit your website and
                                engage with your posts
                              </div>
                              {expandedGoals.includes("engagement") && (
                                <div className="mt-3 grid grid-cols-3 gap-6">
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Get Found
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          SEO
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Websites
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Social Media Marketing
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Creative Service
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Premium Listings
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Scale Your Business
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          XMO (Cross-Media Optimisation
                                          Technology)
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Search Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Targeted Display
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Social Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          YouTube Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Targeted Email Marketing
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Convert & Keep Customers
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Dash by LocalIQ
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Chat
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Brand Awareness */}
                        <div className="border border-gray-200 rounded p-4">
                          <div className="flex items-start space-x-3">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-blue-600 mt-1"
                              checked={selectedGoals.includes("brand")}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  const newGoals = [...selectedGoals, "brand"];
                                  setSelectedGoals(newGoals);
                                } else {
                                  setSelectedGoals(
                                    selectedGoals.filter((g) => g !== "brand")
                                  );
                                }
                              }}
                            />
                            <div className="w-6 h-6 mt-1">
                              <svg
                                className="w-6 h-6 text-blue-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div className="text-sm font-bold text-blue-600">
                                  Brand Awareness
                                </div>
                                <button
                                  onClick={() => {
                                    if (expandedGoals.includes("brand")) {
                                      setExpandedGoals(
                                        expandedGoals.filter(
                                          (g) => g !== "brand"
                                        )
                                      );
                                    } else {
                                      setExpandedGoals([
                                        ...expandedGoals,
                                        "brand",
                                      ]);
                                    }
                                  }}
                                >
                                  <svg
                                    width="10"
                                    height="6"
                                    viewBox="0 0 10 6"
                                    fill="none"
                                    className={`text-gray-400 transition-transform ${
                                      expandedGoals.includes("brand")
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  >
                                    <path
                                      d="M1 1L5 5L9 1"
                                      stroke="#666666"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                              </div>
                              <div className="text-xs text-black mt-1">
                                Reach broad audience and build awareness
                              </div>
                              {expandedGoals.includes("brand") && (
                                <div className="mt-3 grid grid-cols-3 gap-6">
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Get Found
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          SEO
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Websites
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Social Media Marketing
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Creative Service
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Premium Listings
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Scale Your Business
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          XMO (Cross-Media Optimisation
                                          Technology)
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Search Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Targeted Display
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Social Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          YouTube Ads
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Targeted Email Marketing
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-800 mb-2">
                                      Convert & Keep Customers
                                    </h5>
                                    <div className="space-y-1">
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                          defaultChecked
                                        />
                                        <span className="text-xs text-gray-700">
                                          Dash by LocalIQ
                                        </span>
                                      </label>
                                      <label className="flex items-center space-x-2">
                                        <input
                                          type="checkbox"
                                          className="rounded text-blue-600"
                                        />
                                        <span className="text-xs text-gray-700">
                                          Chat
                                        </span>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Three Column Solutions - Only show when any goal is selected */}
                        {selectedGoals.length > 0 && (
                          <div className="mt-6 border-t border-gray-200 pt-6">
                            <div className="grid grid-cols-3 gap-6">
                              {/* Get Found */}
                              <div>
                                <h4 className="font-semibold text-gray-900 mb-3 text-center text-xs">
                                  Get Found
                                </h4>
                                <div className="space-y-2">
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "seo"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "seo",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "seo"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      SEO
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "websites"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "websites",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "websites"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Websites
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "social-media"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "social-media",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "social-media"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Social Media Marketing
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "creative"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "creative",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "creative"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Creative Service
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "listings"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "listings",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "listings"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Premium Listings
                                    </span>
                                  </label>
                                </div>
                              </div>

                              {/* Scale Your Business */}
                              <div>
                                <h4 className="font-semibold text-gray-900 mb-3 text-center text-xs">
                                  Scale Your Business
                                </h4>
                                <div className="space-y-2">
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "search-ads"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "search-ads",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "search-ads"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Search Ads
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "display"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "display",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "display"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Targeted Display
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "social-ads"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "social-ads",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "social-ads"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Social Ads
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "youtube"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "youtube",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "youtube"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      YouTube Ads
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "email"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "email",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "email"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Targeted Email Marketing
                                    </span>
                                  </label>
                                </div>
                              </div>

                              {/* Convert & Keep Customers */}
                              <div>
                                <h4 className="font-semibold text-gray-900 mb-3 text-center text-xs">
                                  Convert & Keep Customers
                                </h4>
                                <div className="space-y-2">
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "dash"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "dash",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "dash"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Dash by LocalIQ
                                    </span>
                                  </label>
                                  <label className="flex items-center border border-gray-300 rounded p-2 bg-white hover:bg-gray-50 h-9">
                                    <input
                                      type="checkbox"
                                      className="mr-2 text-blue-600"
                                      checked={modalSelectedSolutions.includes(
                                        "chat"
                                      )}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setModalSelectedSolutions([
                                            ...modalSelectedSolutions,
                                            "chat",
                                          ]);
                                        } else {
                                          setModalSelectedSolutions(
                                            modalSelectedSolutions.filter(
                                              (s) => s !== "chat"
                                            )
                                          );
                                        }
                                      }}
                                    />
                                    <span className="text-xs text-gray-900">
                                      Chat
                                    </span>
                                  </label>
                                  {/* Add empty placeholders to match height */}
                                  <div className="h-9"></div>
                                  <div className="h-9"></div>
                                  <div className="h-9"></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  <div className="flex justify-between mt-6">
                    <button
                      onClick={() => setEstimateStep(1)}
                      className="text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      Go Back
                    </button>
                    <button
                      onClick={() => setEstimateStep(3)}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded text-sm font-[500] hover:bg-gray-300 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </>
              ) : estimateStep === 3 ? (
                <>
                  <DialogHeader className="text-left">
                    <div className="flex items-center justify-between mb-4">
                      <DialogTitle className="text-lg font-bold text-black">
                        Review Geo Targeting & Categories
                      </DialogTitle>
                      <button
                        onClick={() => setShowEstimateModal(false)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </DialogHeader>

                  <div className="space-y-6">
                    {/* Geo Targeting Section */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-semibold text-black">
                          Geo Targeting
                        </h3>
                        <button
                          className="text-blue-600 hover:text-blue-800 text-sm underline"
                          onClick={() => setEstimateStep(4)}
                        >
                          Edit
                        </button>
                      </div>
                      <p className="text-sm text-black">
                        10 miles of 2068 Pebble Creek LOOP, Oxford, MS
                        38655-1810
                      </p>
                    </div>

                    {/* Categories Section */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-semibold text-black">
                          Categories
                        </h3>
                        <button
                          className="text-blue-600 hover:text-blue-800 text-sm underline"
                          onClick={() => setShowCategoryEditModal(true)}
                        >
                          Edit
                        </button>
                      </div>
                      <div className="mb-2">
                        <h4 className="text-sm font-[500] text-black">
                          Primary Category
                        </h4>
                      </div>
                      <p className="text-sm text-black">
                        Pools and Spas / Home & Home Improvement
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <button
                      onClick={() => setEstimateStep(2)}
                      className="text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      Go Back
                    </button>
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          console.log("Configure Manually clicked!");
                          console.log(
                            "modalSelectedSolutions:",
                            modalSelectedSolutions
                          );
                          setSelectedSolutions(modalSelectedSolutions);
                          setShowEstimateModal(false);
                          setShowRecommendedSolutions(true);
                          setShowSolutionsSidebar(true);
                        }}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded text-sm font-[500] hover:bg-gray-300 transition-colors"
                      >
                        Configure Manually
                      </button>
                      <button
                        onClick={() => setShowEstimateModal(false)}
                        className="bg-gray-200 text-gray-700 px-6 py-2 rounded text-sm font-[500] hover:bg-gray-300 transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </>
              ) : estimateStep === 4 || estimateStep === 5 ? (
                <>
                  <DialogHeader className="text-left">
                    <div className="flex items-center justify-between mb-4">
                      <DialogTitle className="text-lg font-bold text-black">
                        Geo Targeting
                      </DialogTitle>
                      <div className="flex items-center gap-2">
                        <button className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm font-[500] hover:bg-blue-700 transition-colors">
                          Copy
                        </button>
                        <button className="bg-gray-200 text-gray-700 px-4 py-1.5 rounded text-sm font-[500] hover:bg-gray-300 transition-colors">
                          Replace
                        </button>
                        <button
                          onClick={() => setShowEstimateModal(false)}
                          className="text-gray-500 hover:text-gray-700 ml-2"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </DialogHeader>

                  <div className="space-y-4">
                    {/* Tab Navigation */}
                    <div className="flex border-b border-gray-200">
                      <button
                        className={`px-4 py-2 text-sm font-[500] ${
                          estimateStep === 4
                            ? "text-blue-600 border-b-2 border-blue-600"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                        onClick={() => setEstimateStep(4)}
                      >
                        Map
                      </button>
                      <button
                        className={`px-4 py-2 text-sm font-[500] ${
                          estimateStep === 5
                            ? "text-blue-600 border-b-2 border-blue-600"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                        onClick={() => setEstimateStep(5)}
                      >
                        Show Population
                      </button>
                    </div>

                    {estimateStep === 4 ? (
                      <>
                        {/* Controls Row */}
                        <div className="flex gap-4 items-center">
                          <div className="flex items-center gap-2">
                            <select className="border border-gray-300 rounded px-3 py-2 text-sm bg-white text-black">
                              <option>Radius</option>
                              <option>City</option>
                              <option>DMA</option>
                              <option>State</option>
                              <option>National</option>
                              <option>Postal Code</option>
                            </select>
                          </div>

                          <div className="flex items-center gap-2">
                            <select className="border border-gray-300 rounded px-2 py-2 text-sm bg-white text-black">
                              <option>10 miles</option>
                              <option>5 miles</option>
                              <option>15 miles</option>
                              <option>20 miles</option>
                              <option>25 miles</option>
                              <option>50 miles</option>
                            </select>
                          </div>

                          <div className="flex-1">
                            <input
                              type="text"
                              value="2068 Pebble Creek LOOP, Oxford, MS 38655-1810"
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-black bg-white"
                              readOnly
                            />
                          </div>
                        </div>

                        {/* Select target type and location input */}
                        <div className="flex gap-4">
                          <select className="border border-gray-300 rounded px-3 py-2 text-sm text-black bg-white">
                            <option>Select target type</option>
                            <option>Include</option>
                            <option>Exclude</option>
                          </select>

                          <input
                            type="text"
                            placeholder="Enter a location to target or exclude"
                            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm text-black bg-white"
                          />
                        </div>

                        {/* Map Container */}
                        <div className="relative w-full h-80 border border-gray-300 rounded overflow-hidden">
                          <img
                            src="/lovable-uploads/f0747e54-aa66-48a7-be58-48efdcd926b6.png"
                            alt="Map with geo targeting radius"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Population View */}
                        <div className="space-y-4">
                          <div className="text-sm font-[500] text-black">
                            Total Population: 20,865
                          </div>

                          {/* Population Table */}
                          <div className="border border-gray-300 rounded">
                            <div className="bg-gray-50 px-4 py-2 border-b border-gray-300 flex">
                              <div className="flex-1 text-sm font-[500] text-black">
                                Location Name
                              </div>
                              <div className="w-24 text-sm font-[500] text-black text-right">
                                Population
                              </div>
                            </div>
                            <div className="px-4 py-3 flex items-center">
                              <div className="flex-1 text-sm text-black">
                                Oxford, Mississippi
                              </div>
                              <div className="w-24 text-sm text-black text-right">
                                20,865
                              </div>
                            </div>
                          </div>

                          {/* Pagination */}
                          <div className="flex justify-center items-center gap-2 py-4">
                            <button className="text-gray-400 text-sm">‹</button>
                            <button className="bg-blue-600 text-white w-8 h-8 rounded text-sm font-[500]">
                              1
                            </button>
                            <button className="text-gray-400 text-sm">›</button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex justify-between mt-6">
                    <button
                      onClick={() => setEstimateStep(3)}
                      className="text-black hover:text-gray-800 text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setEstimateStep(3)}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded text-sm font-[500] hover:bg-gray-300 transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </>
              ) : null}
            </DialogContent>
          </Dialog>

          {/* Category Edit Modal */}
          <Dialog
            open={showCategoryEditModal}
            onOpenChange={setShowCategoryEditModal}
          >
            <DialogContent className="max-w-md mx-auto bg-white">
              <DialogHeader className="text-left">
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-lg font-[500] text-black">
                    Edit Category
                  </DialogTitle>
                  <button
                    onClick={() => setShowCategoryEditModal(false)}
                    className="text-gray-400 hover:text-black"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </DialogHeader>

              <div className="space-y-4">
                {/* Primary Category */}
                <div>
                  <label className="block text-sm font-[500] text-black mb-2">
                    Primary category
                  </label>
                  <Select>
                    <SelectTrigger className="w-full border-gray-300 bg-white text-gray-900">
                      <SelectValue
                        placeholder="Pools and spas / home & home improvement"
                        className="text-gray-900"
                      />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="pools" className="text-gray-900">
                        Pools and spas / home & home improvement
                      </SelectItem>
                      <SelectItem value="other" className="text-gray-900">
                        Other categories...
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Secondary Categories */}
                <div>
                  <label className="block text-sm font-[500] text-black mb-2">
                    Secondary Categories
                  </label>
                  <div className="space-y-3">
                    <Select>
                      <SelectTrigger className="w-full border-gray-300 bg-white text-gray-900">
                        <SelectValue
                          placeholder="Select category..."
                          className="text-gray-500"
                        />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="category1" className="text-gray-900">
                          Category 1
                        </SelectItem>
                        <SelectItem value="category2" className="text-gray-900">
                          Category 2
                        </SelectItem>
                        <SelectItem value="category3" className="text-gray-900">
                          Category 3
                        </SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Additional Secondary Categories */}
                    {secondaryCategories.map((_, index) => (
                      <Select key={index}>
                        <SelectTrigger className="w-full border-gray-300 bg-white text-gray-900">
                          <SelectValue
                            placeholder="Select category..."
                            className="text-gray-500"
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem
                            value="category1"
                            className="text-gray-900"
                          >
                            Category 1
                          </SelectItem>
                          <SelectItem
                            value="category2"
                            className="text-gray-900"
                          >
                            Category 2
                          </SelectItem>
                          <SelectItem
                            value="category3"
                            className="text-gray-900"
                          >
                            Category 3
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    ))}

                    <button
                      onClick={() =>
                        setSecondaryCategories([...secondaryCategories, ""])
                      }
                      className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-[500] hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                      <span className="text-lg">+</span>
                      Add secondary category
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <button
                  onClick={() => {
                    setShowCategoryEditModal(false);
                    setSecondaryCategories([]);
                  }}
                  className="text-black hover:text-gray-800 text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowCategoryEditModal(false);
                    setSecondaryCategories([]);
                  }}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded text-sm font-[500] hover:bg-gray-300 transition-colors"
                >
                  Save
                </button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Investment Summary Sidebar */}
          {showInvestmentSidebar && (
            <>
              <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={() => setShowInvestmentSidebar(false)}
              ></div>
              <div className="fixed left-0 top-0 h-full w-96 bg-white z-50 shadow-lg flex flex-col">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Investment Summary
                    </h3>
                    <button
                      onClick={() => setShowInvestmentSidebar(false)}
                      className="text-gray-400 hover:text-black"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {/* Solutions Settings */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                    <span className="text-sm font-[500] text-gray-900">
                      Solutions Settings
                    </span>
                  </div>

                  {/* Search Marketing */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
                    <span className="text-sm font-[500] text-gray-900">
                      Search Marketing - Estimate
                    </span>
                    <span className="ml-auto text-xs text-gray-500">
                      4 cycles • Competitive budget
                    </span>
                  </div>

                  {/* Social Ads */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
                    <span className="text-sm font-[500] text-gray-900">
                      Social Ads - Estimate
                    </span>
                    <span className="ml-auto text-xs text-gray-500">
                      4 cycles • Competitive budget
                    </span>
                  </div>

                  {/* Live Chat */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="w-6 h-6 bg-green-600 rounded-full"></div>
                    <span className="text-sm font-[500] text-gray-900">
                      Live Chat
                    </span>
                    <span className="ml-auto text-xs text-gray-500">
                      8 cycles
                    </span>
                  </div>

                  {/* Calendar View */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="w-6 h-6 bg-orange-600 rounded-full"></div>
                    <span className="text-sm font-[500] text-gray-900">
                      Calendar View
                    </span>
                  </div>

                  {/* Update Dynamix */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="w-6 h-6 bg-red-600 rounded-full"></div>
                    <span className="text-sm font-[500] text-gray-900">
                      Update Dynamix for All Products
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Custom Competitor Modal */}
          <Dialog
            open={showCustomCompetitorModal}
            onOpenChange={setShowCustomCompetitorModal}
          >
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto bg-white text-black">
              <DialogHeader>
                <DialogTitle className="text-black">
                  Add Custom Competitor
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                {/* Search Section */}
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-bold text-black">
                      🔍 SEARCH
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="Business name"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 bg-white text-black"
                  />
                </div>

                {/* Client Name Section */}
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-bold text-black">
                      📋 CLIENT NAME *
                    </span>
                  </div>
                  <div className="text-xs text-black mb-1">
                    USED FOR REPORT NAME
                  </div>
                  <input
                    type="text"
                    placeholder="Client name"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 mb-2 bg-white text-black"
                  />

                  <div className="mb-2">
                    <label className="text-xs font-[500] text-black">
                      📍 Business Name *
                    </label>
                    <div className="text-xs text-gray-500 mb-1">
                      USED FOR GOOGLE BUSINESS PROFILE DETECTION
                    </div>
                    <input
                      type="text"
                      value={customCompetitor.name}
                      onChange={(e) =>
                        setCustomCompetitor({
                          ...customCompetitor,
                          name: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 bg-white text-black"
                    />
                  </div>

                  <div className="flex items-center mb-3">
                    <input type="checkbox" className="mr-2 w-3 h-3" />
                    <span className="text-xs text-black">
                      Change Business Name
                    </span>
                  </div>
                </div>

                {/* Address Section */}
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-bold text-black">
                      📍 Address *
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2 w-3 h-3" />
                    <span className="text-xs text-gray-500">
                      Customer doesn't have a physical address
                    </span>
                  </div>

                  <input
                    type="text"
                    placeholder="123 Main St"
                    value={customCompetitor.address}
                    onChange={(e) =>
                      setCustomCompetitor({
                        ...customCompetitor,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 mb-2 bg-white text-black"
                  />

                  <input
                    type="text"
                    placeholder="Suite A (optional)"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 mb-2 bg-white text-black"
                  />

                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="City"
                      className="px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 bg-white text-black"
                    />
                    <input
                      type="text"
                      placeholder="Zip code (12345)"
                      className="px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 bg-white text-black"
                    />
                  </div>

                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 mb-3 bg-white text-black">
                    <option>United States</option>
                  </select>
                </div>

                {/* Phone Number Section */}
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-bold text-black">
                      📞 Phone Number *
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2 w-3 h-3" />
                    <span className="text-xs text-gray-500">
                      Customer doesn't have a phone number
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="Phone number"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 bg-white text-black"
                  />
                </div>

                {/* Website Section */}
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-bold text-black">
                      🌐 Website *
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2 w-3 h-3" />
                    <span className="text-xs text-gray-500">
                      Grade subscription of site
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="http://www.website.com"
                    value={customCompetitor.website}
                    onChange={(e) =>
                      setCustomCompetitor({
                        ...customCompetitor,
                        website: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400 bg-white text-black"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-4">
                  <button
                    onClick={handleCustomSubmit}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded text-sm font-[500] hover:bg-blue-700 transition-colors"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => {
                      setShowCustomCompetitorModal(false);
                      setCustomCompetitor({
                        name: "",
                        address: "",
                        website: "",
                      });
                    }}
                    className="px-4 py-2 text-black text-sm hover:text-gray-800 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Configuration Modal */}
          <Dialog open={showConfigModal} onOpenChange={setShowConfigModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
              <DialogHeader>
                <DialogTitle className="text-black">
                  Configure{" "}
                  {configSolution === "seo"
                    ? "SEO"
                    : configSolution === "search-ads"
                    ? "Search Ads"
                    : configSolution === "chat"
                    ? "Chat"
                    : configSolution?.charAt(0).toUpperCase() +
                      configSolution?.slice(1)}
                </DialogTitle>
              </DialogHeader>

              <div className="p-4">
                {/* SEO Configuration */}
                {configSolution === "seo" && (
                  <div className="space-y-6">
                    {/* Configure Search Section */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">
                        Configure Search
                      </h4>

                      {/* Search Model Toggle */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-[500] text-gray-900">
                          Search Model 2.0
                        </span>
                        <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                          <div className="w-4 h-4 bg-white rounded-full transform translate-x-0"></div>
                        </div>
                      </div>

                      {/* Search Estimate Name */}
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Search Estimate Name
                        </label>
                        <input
                          type="text"
                          placeholder="Estimate"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                        />
                      </div>
                    </div>

                    {/* Categories Section */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <span className="text-sm font-semibold text-gray-900">
                          Categories
                        </span>
                      </div>
                      <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mb-2 inline-block">
                        Pools and Spas / Home & home improvement
                      </div>
                      <button className="w-full bg-blue-600 text-white py-2 px-4 rounded text-sm font-[500] hover:bg-blue-700 transition-colors">
                        Review Focus, Specialties & Topics
                      </button>
                    </div>

                    {/* Generate Keywords Based On Section */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <Info className="w-4 h-4 mr-2 text-black" />
                        <span className="text-sm font-semibold text-gray-900">
                          Generate Keywords Based On
                        </span>
                      </div>
                      <div className="space-y-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Products or Services</span>
                          <Info className="w-[13px] h-[13px] ml-1 text-black" />
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Website URL</span>
                          <Info className="w-[13px] h-[13px] ml-1 text-black" />
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Categories</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Include one word keywords</span>
                        </label>
                      </div>

                      {/* Language */}
                      <div className="mt-4">
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Language
                        </label>
                        <div className="flex space-x-2">
                          <select className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                            <option>English</option>
                            <option>Spanish</option>
                          </select>
                        </div>
                        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded text-sm font-[500] hover:bg-blue-700 transition-colors mt-2">
                          Review Keywords
                        </button>
                      </div>
                    </div>

                    {/* Geo Targeting Section */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <MapPin className="w-4 h-4 mr-2 text-black" />
                        <span className="text-sm font-semibold text-gray-900">
                          Geo Targeting
                        </span>
                      </div>
                      <div className="text-sm text-gray-900 space-y-1">
                        <div>RADIUS - 10 miles</div>
                        <div>3066 Pebble Creek LOOP, Oxford, MS</div>
                        <div>38655-1810</div>
                        <button className="text-blue-600 text-sm underline hover:text-blue-800">
                          Edit Geo-Targets
                        </button>
                      </div>
                    </div>

                    {/* Search Forecast Section */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <Info className="w-4 h-4 mr-2 text-black" />
                        <span className="text-sm font-semibold text-gray-900">
                          Search Forecast Start Date
                        </span>
                      </div>

                      {/* Checkboxes */}
                      <div className="space-y-2 mb-4">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Include Yelp</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Market Potential</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Average Campaign Statistics</span>
                        </label>
                      </div>

                      {/* Metrics Checkboxes */}
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Impressions</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Clicks</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Click-Through Rate</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Cost per click</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Leads</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Cost per Lead</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Qualified Leads</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Cost per Qualified Lead</span>
                        </label>
                      </div>
                    </div>

                    {/* ROI Configuration Section */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <span className="text-sm font-semibold text-gray-900">
                          Return on Investment (ROI)
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-black mb-1">
                            Target ROI (%)
                          </label>
                          <input
                            type="number"
                            placeholder="e.g., 300"
                            className="w-full px-3 py-2 rounded text-sm border border-gray-300 focus:border-blue-400 focus:outline-none bg-white text-black"
                          />
                        </div>

                        <div>
                          <label className="block text-xs text-black mb-1">
                            Average Customer Value ($)
                          </label>
                          <input
                            type="number"
                            placeholder="e.g., 1500"
                            className="w-full px-3 py-2 rounded text-sm border border-gray-300 focus:border-blue-400 focus:outline-none bg-white text-black"
                          />
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 mt-2">
                        Set your ROI goals to help optimize campaign performance
                        and budget allocation.
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t">
                      <button
                        onClick={() => {
                          setShowSearchAdsEstimate(true);
                          setShowConfigModal(false);
                          setShowInvestmentSummary(true);
                          setShowChatEstimate(false);
                        }}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-[500] hover:bg-blue-700 transition-colors"
                      >
                        Save Configuration
                      </button>

                      <button
                        onClick={() => setShowConfigModal(false)}
                        className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-[500] hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Other solution configurations */}
                {configSolution === "websites" && (
                  <div className="space-y-6">
                    {/* Website Builder Toggle */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-[500] text-gray-900">
                          Advanced Website Builder
                        </span>
                        <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                          <div className="w-4 h-4 bg-white rounded-full transform translate-x-0"></div>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-[500] text-gray-900 mb-2">
                            Project Name
                          </label>
                          <input
                            type="text"
                            placeholder="Pool Services Website"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-gray-900 mb-2">
                            Website Type
                          </label>
                          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                            <option>Business Website</option>
                            <option>E-commerce Store</option>
                            <option>Landing Page</option>
                            <option>Portfolio</option>
                            <option>Blog/News Site</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-gray-900 mb-2">
                            Number of Pages
                          </label>
                          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                            <option>5-10 pages</option>
                            <option>11-20 pages</option>
                            <option>21-50 pages</option>
                            <option>50+ pages</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Core Features */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <Globe className="w-4 h-4 mr-2 text-black" />
                        <span className="text-sm font-semibold text-gray-900">
                          Core Features
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Mobile Responsive Design</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Contact Forms</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Live Chat Integration</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>SEO Optimization</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Google Analytics</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Social Media Integration</span>
                        </label>
                      </div>
                    </div>

                    {/* Advanced Features */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Advanced Features
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Online Booking System</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Payment Gateway</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Customer Portal</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>CRM Integration</span>
                        </label>
                      </div>
                    </div>

                    {/* Content Management & Timeline */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Content Management System
                        </label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                          <option>WordPress</option>
                          <option>Custom CMS</option>
                          <option>Shopify</option>
                          <option>Webflow</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Project Timeline
                        </label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                          <option>2-4 weeks</option>
                          <option>4-6 weeks</option>
                          <option>6-8 weeks</option>
                          <option>8+ weeks</option>
                        </select>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t">
                      <button
                        onClick={() => {
                          setShowInvestmentSummary(true);
                          setShowConfigModal(false);
                        }}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-[500] hover:bg-blue-700 transition-colors"
                      >
                        Save Configuration
                      </button>
                      <button
                        onClick={() => setShowConfigModal(false)}
                        className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-[500] hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {configSolution === "social-media" && (
                  <div className="space-y-6">
                    {/* Basic Configuration */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">
                        Configure Social Media Marketing
                      </h4>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-[500] text-gray-900 mb-2">
                            Social Estimate Name
                          </label>
                          <input
                            type="text"
                            defaultValue="ESTIMATE"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-[500] text-gray-900 mb-2">
                            Caption
                          </label>
                          <input
                            type="text"
                            defaultValue="Smart Ads"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Campaign Goals */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Campaign Goals
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Contacts</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Leads</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Engagement</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Reach</span>
                        </label>
                      </div>
                    </div>

                    {/* Geo Targeting */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Geo Target
                      </span>
                      <div className="bg-blue-50 p-3 rounded border text-sm text-gray-900">
                        <div>
                          <strong>RADIUS:</strong> 10 miles
                        </div>
                        <div>
                          <strong>DMA:</strong> PEBBLE CREEK LOOP, Oxford, MS
                        </div>
                        <div>
                          <strong>SAVES:</strong> 18819
                        </div>
                      </div>
                    </div>

                    {/* Demographics */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Demographics
                      </span>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-black mb-1">
                            Category
                          </label>
                          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                            <option>
                              Pools and Spas / Home & Home Improvement
                            </option>
                            <option>Home Services</option>
                            <option>Construction</option>
                            <option>Landscaping</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-black mb-1">
                            Age
                          </label>
                          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                            <option>18-65+</option>
                            <option>18-34</option>
                            <option>35-54</option>
                            <option>55-65+</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-black mb-1">
                            Gender
                          </label>
                          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                            <option>All</option>
                            <option>Male</option>
                            <option>Female</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Campaign Statistics */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Campaign Statistics
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Show Average Campaign Statistics</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Daily Reach</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Monthly Impressions</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Monthly Clicks</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Cost per Thousand Impressions</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Cost per Click</span>
                        </label>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t">
                      <button
                        onClick={() => {
                          setShowInvestmentSummary(true);
                          setShowConfigModal(false);
                        }}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-[500] hover:bg-blue-700 transition-colors"
                      >
                        Save Configuration
                      </button>
                      <button
                        onClick={() => setShowConfigModal(false)}
                        className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-[500] hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {configSolution === "creative" && (
                  <div className="space-y-6">
                    {/* Premium Design Suite */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-semibold text-gray-900">
                          Premium Design Suite
                        </span>
                        <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                          <div className="w-4 h-4 bg-white rounded-full transform translate-x-0"></div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Project Name
                        </label>
                        <input
                          type="text"
                          placeholder="Pool Services Brand Identity"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                        />
                      </div>
                    </div>

                    {/* Design Services */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <Palette className="w-4 h-4 mr-2 text-black" />
                        <span className="text-sm font-semibold text-gray-900">
                          Design Services
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Logo Design & Branding</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Business Card Design</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Brochure & Flyer Design</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Social Media Graphics</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Vehicle Wraps</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Yard Signs & Banners</span>
                        </label>
                      </div>
                    </div>

                    {/* Brand Configuration */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Brand Style Preference
                        </label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                          <option>Modern & Clean</option>
                          <option>Traditional & Professional</option>
                          <option>Bold & Dynamic</option>
                          <option>Minimalist & Elegant</option>
                          <option>Fun & Approachable</option>
                          <option>Luxury & Premium</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Project Timeline
                        </label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                          <option>1-2 weeks</option>
                          <option>2-3 weeks</option>
                          <option>3-4 weeks</option>
                          <option>4+ weeks</option>
                        </select>
                      </div>
                    </div>

                    {/* Color Preferences */}
                    <div>
                      <label className="block text-sm font-[500] text-gray-900 mb-2">
                        Primary Brand Colors
                      </label>
                      <input
                        type="text"
                        placeholder="Blue, White, Gray (or specific hex codes)"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                      />
                    </div>

                    {/* Logo Requirements */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Logo Requirements
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Text-based Logo</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Icon/Symbol Design</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Combination Mark</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Monogram Design</span>
                        </label>
                      </div>
                    </div>

                    {/* Delivery Formats */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Delivery Formats
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>High-Resolution PNG</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Vector Files (AI/EPS)</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Print-Ready PDF</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Social Media Sizes</span>
                        </label>
                      </div>
                    </div>

                    {/* Special Requirements */}
                    <div>
                      <label className="block text-sm font-[500] text-gray-900 mb-2">
                        Special Requirements
                      </label>
                      <textarea
                        placeholder="Any specific requirements or inspiration..."
                        rows={3}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t">
                      <button
                        onClick={() => {
                          setShowInvestmentSummary(true);
                          setShowConfigModal(false);
                        }}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-[500] hover:bg-blue-700 transition-colors"
                      >
                        Save Configuration
                      </button>
                      <button
                        onClick={() => setShowConfigModal(false)}
                        className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-[500] hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {configSolution === "listings" && (
                  <div className="space-y-6">
                    {/* Premium Listings Suite */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-semibold text-gray-900">
                          Premium Listings Suite
                        </span>
                        <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                          <div className="w-4 h-4 bg-white rounded-full transform translate-x-0"></div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Listings Campaign Name
                        </label>
                        <input
                          type="text"
                          placeholder="Pool Services Directory Campaign"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                        />
                      </div>
                    </div>

                    {/* Directory Platforms */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <MapPin className="w-4 h-4 mr-2 text-black" />
                        <span className="text-sm font-semibold text-gray-900">
                          Directory Platforms
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Google My Business</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Yelp Business</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Yellow Pages</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Better Business Bureau</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Angie's List</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>HomeAdvisor</span>
                        </label>
                      </div>
                    </div>

                    {/* Business Information */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Business Hours
                        </label>
                        <input
                          type="text"
                          placeholder="Mon-Fri 8AM-6PM, Sat 9AM-4PM"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-[500] text-gray-900 mb-2">
                          Reporting Frequency
                        </label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                          <option>Weekly Reports</option>
                          <option>Bi-weekly Reports</option>
                          <option>Monthly Reports</option>
                          <option>Quarterly Reports</option>
                        </select>
                      </div>
                    </div>

                    {/* Service Areas */}
                    <div>
                      <label className="block text-sm font-[500] text-gray-900 mb-2">
                        Service Areas
                      </label>
                      <textarea
                        placeholder="Oxford, MS; Lafayette County; Water Valley; Batesville..."
                        rows={3}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                      />
                    </div>

                    {/* Management Features */}
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <span className="text-sm font-semibold text-gray-900 mb-3 block">
                        Management Features
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Photo Management & Optimization</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="mr-2"
                          />
                          <span>Review Monitoring & Response</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Appointment Booking Integration</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Business Posts & Updates</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Q&A Management</span>
                        </label>
                        <label className="flex items-center text-sm text-gray-900">
                          <input type="checkbox" className="mr-2" />
                          <span>Duplicate Listing Cleanup</span>
                        </label>
                      </div>
                    </div>

                    {/* Primary Services */}
                    <div>
                      <label className="block text-sm font-[500] text-gray-900 mb-2">
                        Primary Services to Highlight
                      </label>
                      <textarea
                        placeholder="Pool cleaning, Pool maintenance, Pool repair, Equipment installation..."
                        rows={3}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t">
                      <button
                        onClick={() => {
                          setShowInvestmentSummary(true);
                          setShowConfigModal(false);
                        }}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-[500] hover:bg-blue-700 transition-colors"
                      >
                        Save Configuration
                      </button>
                      <button
                        onClick={() => setShowConfigModal(false)}
                        className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-[500] hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {configSolution &&
                  ![
                    "seo",
                    "websites",
                    "social-media",
                    "creative",
                    "listings",
                  ].includes(configSolution) && (
                    <div className="space-y-6">
                      {/* XMO Configuration */}
                      {configSolution === "xmo" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              Cross-Media Optimization Technology
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Cross-Media Strategy
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Integrated Brand Campaign</option>
                                  <option>Multi-Channel Lead Generation</option>
                                  <option>Seasonal Promotion Mix</option>
                                  <option>Customer Journey Optimization</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Budget Allocation Method
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>AI-Optimized Distribution</option>
                                  <option>Equal Channel Split</option>
                                  <option>Performance-Based Weighting</option>
                                  <option>Custom Allocation</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Minimum Campaign Budget
                                </label>
                                <input
                                  type="text"
                                  placeholder="$3,000 minimum required"
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <span className="text-sm font-semibold text-gray-900 mb-3 block">
                              Primary Channels
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Search Ads</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Social Media</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Display Advertising</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Email Marketing</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Search Ads Configuration */}
                      {configSolution === "search-ads" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-sm font-semibold text-gray-900">
                                Advanced Search Advertising
                              </span>
                              <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                <div className="w-4 h-4 bg-white rounded-full transform translate-x-0"></div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Campaign Name
                                </label>
                                <input
                                  type="text"
                                  placeholder="Pool Services Search Campaign"
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Daily Budget
                                  </label>
                                  <input
                                    type="number"
                                    placeholder="50"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Monthly Budget Cap
                                  </label>
                                  <input
                                    type="number"
                                    placeholder="1500"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <div className="flex items-center mb-3">
                              <Target className="w-4 h-4 mr-2 text-black" />
                              <span className="text-sm font-semibold text-gray-900">
                                Ad Platforms
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Google Ads (Search Network)</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Google Ads (Display Network)</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Microsoft Advertising (Bing)</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>YouTube Ads</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-[500] text-gray-900 mb-2">
                              Target Keywords
                            </label>
                            <textarea
                              placeholder="pool cleaning, pool maintenance, pool repair..."
                              rows={3}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                            />
                          </div>
                        </div>
                      )}

                      {/* Display Ads Configuration */}
                      {configSolution === "display" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              Targeted Display Advertising
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Campaign Goal
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Brand Awareness</option>
                                  <option>Website Traffic</option>
                                  <option>Lead Generation</option>
                                  <option>Retargeting</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Target Audience
                                </label>
                                <input
                                  type="text"
                                  placeholder="Homeowners, 25-55, Local Area"
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <span className="text-sm font-semibold text-gray-900 mb-3 block">
                              Ad Formats
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Banner Ads</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Video Ads</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Rich Media</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Native Ads</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Social Ads Configuration */}
                      {configSolution === "social-ads" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              Social Media Advertising
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Campaign Goal
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Lead Generation</option>
                                  <option>Website Traffic</option>
                                  <option>Brand Awareness</option>
                                  <option>Engagement</option>
                                </select>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Daily Budget
                                  </label>
                                  <input
                                    type="number"
                                    placeholder="25"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Target Demographics
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="Age 30-60, Homeowners, Local"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <span className="text-sm font-semibold text-gray-900 mb-3 block">
                              Ad Platforms
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Facebook Ads</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Instagram Ads</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>LinkedIn Ads</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Twitter Ads</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* YouTube Ads Configuration */}
                      {configSolution === "youtube" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              YouTube Video Advertising
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Video Campaign Type
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Brand Awareness</option>
                                  <option>Product Showcase</option>
                                  <option>Service Demo</option>
                                  <option>Customer Testimonials</option>
                                </select>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Target Audience
                                  </label>
                                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                    <option>Homeowners 25-55</option>
                                    <option>Local Business Owners</option>
                                    <option>Property Investors</option>
                                    <option>First-time Buyers</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Video Duration Preference
                                  </label>
                                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                    <option>15-30 seconds</option>
                                    <option>30-60 seconds</option>
                                    <option>1-2 minutes</option>
                                    <option>2+ minutes</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Email Marketing Configuration */}
                      {configSolution === "email" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              Targeted Email Marketing
                            </h4>

                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Campaign Type
                                  </label>
                                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                    <option>Newsletter</option>
                                    <option>Promotional</option>
                                    <option>Follow-up Sequence</option>
                                    <option>Seasonal Campaigns</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-[500] text-gray-900 mb-2">
                                    Send Frequency
                                  </label>
                                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                    <option>Weekly</option>
                                    <option>Bi-weekly</option>
                                    <option>Monthly</option>
                                    <option>Quarterly</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <span className="text-sm font-semibold text-gray-900 mb-3 block">
                              Content Types
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Service Updates</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Special Offers</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Educational Tips</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Customer Stories</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Dash by LocalIQ Configuration */}
                      {configSolution === "dash" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              Dash by LocalIQ Analytics
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Dashboard Configuration
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Standard Analytics</option>
                                  <option>Advanced Reporting</option>
                                  <option>Custom Dashboard</option>
                                  <option>Executive Summary</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Reporting Frequency
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Real-time</option>
                                  <option>Daily</option>
                                  <option>Weekly</option>
                                  <option>Monthly</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <span className="text-sm font-semibold text-gray-900 mb-3 block">
                              Key Metrics to Track
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Website Traffic</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Lead Generation</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Conversion Rates</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>ROI Analysis</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Campaign Performance</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Customer Journey</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Chat Configuration */}
                      {configSolution === "chat" && (
                        <div className="space-y-6">
                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">
                              Live Chat Configuration
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-[500] text-gray-900 mb-2">
                                  Chatbot Driver
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-400 bg-white text-black">
                                  <option>Smart Chatbot Silver</option>
                                  <option>Chat Platinum</option>
                                  <option>Premium AI Assistant</option>
                                  <option>Custom Configuration</option>
                                </select>
                              </div>

                              <div>
                                <label className="flex items-center text-sm text-gray-900">
                                  <input type="checkbox" className="mr-2" />
                                  <span>HIPAA Compliance</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <span className="text-sm font-semibold text-gray-900 mb-3 block">
                              Chat Features
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>24/7 Availability</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input
                                  type="checkbox"
                                  defaultChecked
                                  className="mr-2"
                                />
                                <span>Lead Qualification</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Appointment Scheduling</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>FAQ Automation</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>Live Agent Handoff</span>
                              </label>
                              <label className="flex items-center text-sm text-gray-900">
                                <input type="checkbox" className="mr-2" />
                                <span>CRM Integration</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-4 border-t">
                        <button
                          onClick={() => {
                            if (configSolution === "chat") {
                              setShowChatEstimate(true);
                              setShowSearchAdsEstimate(false);
                              setShowInvestmentSummary(false);
                            } else {
                              setShowInvestmentSummary(true);
                            }
                            setShowConfigModal(false);
                          }}
                          className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-[500] hover:bg-blue-700 transition-colors"
                        >
                          Save Configuration
                        </button>
                        <button
                          onClick={() => setShowConfigModal(false)}
                          className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-[500] hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </TooltipProvider>
    </div>
  );
};
export default Dashboard;
