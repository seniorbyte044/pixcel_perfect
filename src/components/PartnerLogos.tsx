const PartnerLogos = () => {
  return (
    <div className="mt-16 mb-8">
      <div className="flex justify-center items-center space-x-12 opacity-70">
        <div className="bg-gray-100 px-6 py-3 rounded">
          <span className="text-gray-600 font-semibold text-sm">amazon ads</span>
          <div className="text-xs text-gray-500">Verified Partner</div>
        </div>
        
        <div className="bg-gray-100 px-6 py-3 rounded">
          <span className="text-gray-600 font-semibold text-sm">Meta</span>
          <div className="text-xs text-gray-500">Business Partner</div>
        </div>
        
        <div className="bg-gray-100 px-6 py-3 rounded flex items-center space-x-2">
          <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
          <span className="text-gray-600 font-semibold text-sm">Google Partner</span>
        </div>
        
        <div className="bg-gray-100 px-6 py-3 rounded">
          <span className="text-gray-600 font-semibold text-sm">Microsoft</span>
          <div className="text-xs text-gray-500">Advertising Partner</div>
        </div>
      </div>
    </div>
  );
};

export default PartnerLogos;