"use client";

import styles from "./Calculators.module.css";
import { motion } from "framer-motion";
import { useState } from "react";
import { Calculator } from "lucide-react";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
import { calculator, planning, performance } from "@/data/calculators";
import Link from "next/link";

export default function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState("calculator");

  const tabs = [
    { id: "calculator", label: "Calculators" },
    { id: "planning", label: "Planning" },
    { id: "performance", label: "Performance" },
  ];

  const renderItems = (items) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.route || item.link}
          className="flex items-center flex-col text-center justify-center gap-5 bg-[#F4FEFF] border border-[var(--rv-primary)] p-5 rounded-lg"
        >
          <div>
            <Calculator className="text-[var(--rv-primary)]" size={32} />
          </div>
          <div>
            <h3 className="font-semibold text-xl">{item.title}</h3>
            <p className="text-lg opacity-80">{item.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <div className={styles.contactPage}>
      <RvBreadcrumbs maintitle="Calculators" />

      <div className="max-w-screen-xl mx-auto px-4 section">
        <div className="flex flex-col gap-10 w-full items-center">
          {/* Tabs */}
          <div className="relative flex border border-[var(--rv-primary)] rounded-lg overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative z-10 px-8 py-3 transition-colors duration-300 text-black font-semibold"
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-bg"
                    className="absolute inset-0 -z-10 bg-[var(--rv-primary)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="w-full">
            {activeTab === "calculator" && renderItems(calculator)}
            {activeTab === "planning" && renderItems(planning)}
            {activeTab === "performance" && renderItems(performance)}
          </div>
        </div>
      </div>
    </div>
  );
}
