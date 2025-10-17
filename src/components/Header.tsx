import { Button } from "@/components/ui/button";
const Header = () => {
  return <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
            <span className="text-foreground font-semibold">VENVEO</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">SERVICES</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">RESULTS</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">INSIGHTS</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">RESOURCES</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">ABOUT</a>
          </nav>
          
          <Button variant="destructive" className="bg-red-500 hover:bg-red-600">
            GET A CONSULT →
          </Button>
        </div>
      </div>
    </header>;
};
export default Header;