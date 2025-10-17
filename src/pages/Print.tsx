import { useEffect } from "react";
import Export from "./Export";

const Print = () => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Pristine-Pool-Services-Report";

    const afterPrint = () => {
      document.title = prevTitle;
      window.history.back();
    };

    window.addEventListener("afterprint", afterPrint);
    const t = setTimeout(() => window.print(), 300);

    return () => {
      clearTimeout(t);
      window.removeEventListener("afterprint", afterPrint);
      document.title = prevTitle;
    };
  }, []);

  return (
    <div>
      {/* Hide export header when viewing print route on screen */}
      <style>{`@media screen {.export-header{display:none !important;}}`}</style>
      <Export />
    </div>
  );
};

export default Print;
