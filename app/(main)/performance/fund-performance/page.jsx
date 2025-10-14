import FundCategoryTabs from "@/components/FundCategoryTabs/page";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
 
export default function MarketUpdate() {
 
  return (
    <div className="">
      <div className="">
        <RvBreadcrumbs
          maintitle="Tools"
          maintitleLink="/tools/calculators"
          lastTitle="Calculators"
          lastTitleLink="/tools/calculators"
          lastTitle2="Fund Performance"
        />
      </div>
      <div className="section">
      <div className="max-w-screen-xl mx-auto px-2">
        <FundCategoryTabs/>
      </div>
    </div>
    </div>
  );
}  