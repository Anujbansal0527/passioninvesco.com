import React from "react";
import BseChartSection from "../bsechartSection/bsechartSection";
import TopPerformingFunds from "./typesofmfTop5/page";
import Link from "next/link";

const MutalFundSection = () => {
  return (
    <div className="main-section bg-[var(--rv-primary)]">
      <div className="max-w-screen-xl mx-auto">
        <div className="section-title text-center mx-auto max-w-3xl">
          <h3 className="wow fadeInUp">FundPerformers</h3>
          <h2 className="text-anime-style-2" data-cursor="-opaque">
            Discover Consistently <span>Tracked Funds</span> Backed by Data
          </h2>
          <p className=" mt-2 text-base md:text-lg">
            <span className="text-white">Stay informed with top-performing mutual fund schemes based on
            historical data. No recommendations are implied.</span>
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch w-full max-w-7xl">
            <div className="h-full flex flex-col">
              <BseChartSection />
            </div>
            <div className="h-full flex flex-col">
              <TopPerformingFunds />
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/performance/fund-performance">
            <span className="btn-default btn-highlighted">View All Funds</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MutalFundSection;
