const Footer = () => {
  return <footer className="mt-auto py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Venveo is an award-winning digital marketing solutions provider since 2005</p>
              <p className="text-muted-foreground text-xs">©2024 VENVEO</p>
            </div>
          </div>
          
          <div className="flex space-x-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">SITE MAP</a>
            <a href="#" className="hover:text-foreground transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-foreground transition-colors">TERMS AND CONDITIONS</a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;