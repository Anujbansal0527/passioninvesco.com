"use client";

import { useState, useEffect } from "react";
import styles from "./sipcalculator.module.css";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";
import { Input } from "@/components/ui/input";

export default function Calculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(1000);
  const [expectedReturn, setExpectedReturn] = useState(5);
  const [investmentDuration, setInvestmentDuration] = useState(5);
  const [result, setResult] = useState(null);
  const [chartData, setChartData] = useState([]);

  const calculateSip = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_DATA_API}/api/calculators/sip-calculator?monthlyInvestment=${monthlyInvestment}&investmentDuration=${investmentDuration}&expectedReturn=${expectedReturn}&apikey=${process.env.NEXT_PUBLIC_API_KEY}`
      );
      if (res.status === 200) {
        const data = res.data;
        setResult({
          futureValue: Number(data.futureValue.toFixed(2)),
          totalInvestment: Number(data.totalInvestment.toFixed(2)),
        });
        setChartData(data.yearlyData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    calculateSip();
  }, [monthlyInvestment, investmentDuration, expectedReturn]);

  const chartDataset = chartData.map((item) => ({
    year: `Year ${item.year}`,
    profit: item.growth - item.investedAmount,
    investment: item.investedAmount,
  }));

  return (
<section className={`${styles.sipcalculatorsection} section`}>
  <div className="max-w-screen-xl mx-auto px-4 md:px-2 lg:px-0">
    {/* Section Heading */}
    <div className="text-center flex justify-center items-center mb-10">
      <div className="md:w-[75%]">
        <SectionHeading
          maintitle="Smart"
          title="Investment Planner"
          secondPart="– See What Your Money Can Do"
          paragraph="Use Passion Invesco’s real-time SIP & Goal Planner to understand how your investments in Mutual Funds, Equities, Insurance, FDs, Bonds, and more can grow over time. Get personalized insights — invest confidently for your long-term goals."
        />
      </div>
    </div>

    {/* Input Cards */}
    <div className="flex flex-wrap gap-6 mb-8">
      {/* Monthly Investment */}
      <div className={`${styles.sipCard} flex-1 min-w-[250px]`}>
        <div className="flex justify-between gap-3">
          <label className="font-semibold mb-2 block">
            Monthly Investment (₹)
          </label>
          <input
            type="number"
            value={monthlyInvestment}
            onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
            className={`${styles.sipInput}`}
          />
        </div>
        <Input
          type="range"
          min="500"
          max="50000"
          step="500"
          value={monthlyInvestment}
          onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
          className={`${styles.customRange} customRange w-full mt-3`}
          style={{
            "--progress": `${((monthlyInvestment - 500) / (50000 - 500)) * 100}%`,
          }}
        />
      </div>

      {/* Expected Return */}
      <div className={`${styles.sipCard} flex-1 min-w-[250px]`}>
        <div className="flex justify-between gap-3">
          <label className="font-semibold mb-2 block">
            Expected Return p.a (%)
          </label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(Number(e.target.value))}
            className={`${styles.sipInput}`}
          />
        </div>
        <Input
          type="range"
          min="1"
          max="30"
          step="0.5"
          value={expectedReturn}
          onChange={(e) => setExpectedReturn(Number(e.target.value))}
          className={`${styles.customRange} customRange w-full mt-3`}
          style={{
            "--progress": `${((expectedReturn - 1) / (30 - 1)) * 100}%`,
          }}
        />
      </div>

      {/* Investment Duration */}
      <div className={`${styles.sipCard} flex-1 min-w-[250px]`}>
        <div className="flex justify-between gap-3">
          <label className="font-semibold mb-2 block">
            Investment Duration (Y)
          </label>
          <input
            type="number"
            value={investmentDuration}
            onChange={(e) => setInvestmentDuration(Number(e.target.value))}
            className={`${styles.sipInput}`}
          />
        </div>
        <Input
          type="range"
          min="1"
          max="40"
          step="1"
          value={investmentDuration}
          onChange={(e) => setInvestmentDuration(Number(e.target.value))}
          className={`${styles.customRange} customRange w-full mt-3`}
          style={{
            "--progress": `${((investmentDuration - 1) / (40 - 1)) * 100}%`,
          }}
        />
      </div>
    </div>

    {/* Result and Chart Row */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Result Cards */}
      <div className="grid grid-cols-1 gap-6 md:col-span-1">
        {result && (
          <>
            <div className={`${styles.sipCard}`}>
              <h6 className="mb-2">Invested Amount (₹)</h6>
              <h4 className={`${styles.sipCardData}`}>
                {result.totalInvestment.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h4>
            </div>
            <div className={`${styles.sipCard}`}>
              <h6 className="mb-2">Estimated Return (₹)</h6>
              <h4 className={`${styles.sipCardData}`}>
                {(result.futureValue - result.totalInvestment).toLocaleString(
                  "en-IN",
                  { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                )}
              </h4>
            </div>
            <div className={`${styles.sipCard}`}>
              <h6 className="mb-2">Final Amount (₹)</h6>
              <h4 className={`${styles.sipCardData}`}>
                {result.futureValue.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h4>
            </div>
          </>
        )}
      </div>

      {/* Chart */}
      <div className="md:col-span-2">
        <div className={`${styles.sipChartCard} h-[450px]`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart width={730} height={250} data={chartDataset}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="profit" fill="var(--rv-primary)" />
              <Bar dataKey="investment" fill="var(--rv-secondary)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    {/* CTA */}
    <div className="text-center mt-6 flex flex-col items-center justify-center">
      <h5 className="mb-3">Want a tailored investment plan?</h5>
      <Link href="/login" className="btn btn-primary">
        <span>Get Your Free Plan</span>
      </Link>
    </div>
  </div>
</section>

  );
}
