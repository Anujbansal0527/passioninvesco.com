import { Suspense } from "react";
import CalculatorTabs from "./CalculatorTabs"; // new client component
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";

export default function Page() {
  return (
    <div className="">
      <div className="">
        <RvBreadcrumbs
          maintitle="Tools"
          maintitleLink="/tools/calculators"
          lastTitle="Calculators"
        />
      </div>
      <div className="section">
      <div className="max-w-screen-xl mx-auto main-section">
        <Suspense fallback={<div>Loading calculators...</div>}>
          <CalculatorTabs />
        </Suspense>
      </div>
    </div> 
    </div> 
  );
}
