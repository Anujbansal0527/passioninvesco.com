"use client";
import React, { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";

export default function Page() {
  const [primaryColor, setPrimaryColor] = useState("124a7b");
  const [secondaryColor, setSecondaryColor] = useState("f0d310");

  useEffect(() => {
    const rootStyle = getComputedStyle(document.documentElement);
    const primary =
      rootStyle.getPropertyValue("--rv-primary").trim() || "#124a7b";
    const secondary =
      rootStyle.getPropertyValue("--rv-secondary").trim() || "#f0d310";

    setPrimaryColor(primary.replace("#", "").toLowerCase()); // lowercase hex
    setSecondaryColor(secondary.replace("#", "").toLowerCase());
  }, []);

  const iframeSrc = `https://www.redvisiontechnologies.com/iframe/calculator/calculator.php?apikey=&primarycolor=${primaryColor}&secondarycolor=${secondaryColor}&primaryactive=fff&bgcolo=000000`;

  return (
    <div>
      <RvBreadcrumbs
        maintitle="Tools"
        maintitleLink="/tools/calculators"
        lastTitle="Calculators"
        lastTitleLink="/tools/calculators"
        lastTitle2="Tax Calculator"
      />
      <div className="section">
        <div className="max-w-screen-xl mx-auto main-sectionlg:px-1 px-3">
          <div className="mb-5 flex flex-col md:flex-row gap-5 justify-between">
            <span className="text-2xl md:text-3xl font-bold uppercase">
              Tax Calculator
            </span>
          </div>
          <Toaster />
          <div className="w-full max-w-full overflow-hidden mt-5 ">
            <iframe
              src={iframeSrc}
              className="w-full h-[600px] md:h-[800px] lg:h-[900px] border-none  border border-[var(--rv-primary)] p-5 rounded-xl"
              title="Financial Calculator"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
