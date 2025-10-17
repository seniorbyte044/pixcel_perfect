import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const GradeForm = () => {
  const navigate = useNavigate();
  const [categorySearch, setCategorySearch] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    website: "",
    category: "",
    businessName: "",
    cannotFindProfile: false,
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to analysis page with website as the primary display value
    const websiteDisplay = formData.website || formData.businessName || "YOURWEBSITE.COM";
    navigate(`/analysis?businessName=${encodeURIComponent(websiteDisplay)}`);
  };
  
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const allCategories = [
    "Accounting", "Architecture", "Automotive", "Bakery", "Banking", "Beauty Salon", 
    "Bookkeeping", "Catering", "Cleaning Services", "Construction", "Consulting", 
    "Dental", "Digital Marketing", "E-commerce", "Education", "Electronics", 
    "Event Planning", "Fashion", "Finance", "Fitness", "Food & Beverage", 
    "Graphic Design", "Hair Salon", "Healthcare", "Home Services", "Hospitality", 
    "Insurance", "Interior Design", "IT Services", "Landscaping", "Law Firm", 
    "Manufacturing", "Marketing", "Medical", "Photography", "Plumbing", 
    "Real Estate", "Restaurant", "Retail", "Security", "Software", "Technology", 
    "Transportation", "Travel", "Veterinary", "Web Design", "Other"
  ];
  
  const filteredCategories = allCategories.filter(category =>
    category.toLowerCase().includes(categorySearch.toLowerCase())
  );

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 className="text-xl font-bold text-black mb-2">GRADE YOUR ONLINE PRESENCE</h2>
      <p className="text-gray-600 text-sm mb-6">We'll gather the necessary information for your digital audit</p>
      
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName" className="text-sm font-[500] text-gray-700 mb-1 block">
              First Name
            </Label>
            <Input 
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              placeholder="Enter first name" 
              className="border-gray-300 bg-white text-black placeholder:text-gray-400"
            />
          </div>
          <div>
            <Label htmlFor="lastName" className="text-sm font-[500] text-gray-700 mb-1 block">
              Last Name
            </Label>
            <Input 
              id="lastName"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              placeholder="Enter last name" 
              className="border-gray-300 bg-white text-black placeholder:text-gray-400"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="email" className="text-sm font-[500] text-gray-700 mb-1 block">
            Email Address
          </Label>
          <Input 
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            placeholder="Enter email address" 
            className="border-gray-300 bg-white text-black placeholder:text-gray-400"
          />
        </div>
        
        <div>
          <Label htmlFor="phone" className="text-sm font-[500] text-gray-700 mb-1 block">
            Phone Number
          </Label>
          <Input 
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            placeholder="Enter phone number" 
            className="border-gray-300 bg-white text-black placeholder:text-gray-400"
          />
        </div>
        
        <div>
          <Label htmlFor="website" className="text-sm font-[500] text-gray-700 mb-1 block">
            Website
          </Label>
          <Input 
            id="website"
            value={formData.website}
            onChange={(e) => handleInputChange("website", e.target.value)}
            placeholder="Enter website URL" 
            className="border-gray-300 bg-white text-black placeholder:text-gray-400"
          />
        </div>
        
        <div>
          <Label htmlFor="category" className="text-sm font-[500] text-gray-700 mb-1 block">
            Select Category
          </Label>
          <Select onValueChange={(value) => handleInputChange("category", value)}>
            <SelectTrigger className="border-gray-300 bg-white text-black">
              <SelectValue placeholder="Choose your business category" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-gray-300 shadow-lg z-50">
              <div className="p-2">
                <Input
                  placeholder="Search categories..."
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  className="mb-2 border-gray-300 bg-white text-black placeholder:text-gray-400"
                />
              </div>
              <div className="max-h-60 overflow-y-auto">
                {filteredCategories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </div>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="businessProfile" className="text-sm font-[500] text-gray-700 mb-1 block">
            Search for Google Business Profile
          </Label>
          <Input 
            id="businessProfile"
            value={formData.businessName}
            onChange={(e) => handleInputChange("businessName", e.target.value)}
            placeholder="Business name" 
            className="border-gray-300 bg-white text-black placeholder:text-gray-400"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="find-profile" 
            checked={formData.cannotFindProfile}
            onCheckedChange={(checked) => handleInputChange("cannotFindProfile", !!checked)}
            className="border-gray-300" 
          />
          <Label htmlFor="find-profile" className="text-sm text-gray-600">
            Unable to find Google Business Profile
          </Label>
        </div>
        
        <Button type="submit" className="w-full bg-lime-400 hover:bg-lime-500 text-black font-semibold py-3">
          Submit →
        </Button>
      </form>
    </div>
  );
};

export default GradeForm;