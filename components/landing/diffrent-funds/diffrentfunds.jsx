"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./diffrentFunds.module.css";
import Link from "next/link";
import SectionHeading from "@/components/landing/section-heading/sectionheading";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
const calculateCompoundInterest = (monthly, years, rate) => {
  if (monthly === 0 || rate === 0 || years === 0) return 0;
  const r = rate / 100 / 12;
  const n = years * 12;
  return Math.round(monthly * (((Math.pow(1 + r, n) - 1) / r) * (1 + r)));
};

const calculateSavingReturn = (monthlyAmount, rate, years) => {
  if (monthlyAmount === 0 || rate === 0 || years === 0) {
    return { investment: 0, interest: 0, final: 0 };
  }

  const months = years * 12;
  let totalInterest = 0;

  for (let i = 0; i < months; i++) {
    const remainingMonths = months - i;
    const interest = monthlyAmount * rate * (remainingMonths / 12);
    totalInterest += interest;
  }
  const totalInvestment = monthlyAmount * months;
  const finalAmount = totalInvestment + totalInterest;

  return {
    investment: totalInvestment,
    interest: totalInterest,
    final: finalAmount,
  };
};

// Format INR values
const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);

const DiffrentFunds = () => {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(10);
  const monthlyRef = useRef(null);
  const yearsRef = useRef(null);

  const funds = [
    {
      name: "Saving Account",
      rate: 3.5,
      type: "simple",
      values: [
        {
          name: "val1",
          value: Math.floor(
            calculateSavingReturn(monthly, 3.5 / 100, years).investment
          ),
          fill: "#262626",
        },
        {
          name: "val2",
          value:
            Math.floor(calculateSavingReturn(monthly, 3.5 / 100, years).final) -
            Math.floor(
              calculateSavingReturn(monthly, 3.5 / 100, years).investment
            ),
          fill: "var(--rv-primary)",
        },
      ],
    },
    {
      name: "Fixed Deposit",
      rate: 6,
      type: "compound",
      values: [
        {
          name: "val1",
          value: Math.floor(
            calculateSavingReturn(monthly, 6 / 100, years).investment
          ),
          fill: "#262626",
        },
        {
          name: "val2",
          value:
            Math.floor(calculateCompoundInterest(monthly, years, 6)) -
            Math.floor(
              calculateSavingReturn(monthly, 6 / 100, years).investment
            ),
          fill: "var(--rv-primary)",
        },
      ],
    },
    {
      name: "Gold",
      rate: 9,
      type: "compound",
      values: [
        {
          name: "val1",
          value: Math.floor(
            calculateSavingReturn(monthly, 9 / 100, years).investment
          ),
          fill: "#262626",
        },
        {
          name: "val2",
          value:
            Math.floor(calculateCompoundInterest(monthly, years, 9)) -
            Math.floor(
              calculateSavingReturn(monthly, 9 / 100, years).investment
            ),
          fill: "var(--rv-primary)",
        },
      ],
    },
    {
      name: "Mutual Fund",
      rate: 15,
      type: "compound",
      values: [
        {
          name: "val1",
          value: Math.floor(
            calculateSavingReturn(monthly, 15 / 100, years).investment
          ),
          fill: "#262626",
        },
        {
          name: "val2",
          value:
            Math.floor(calculateCompoundInterest(monthly, years, 15)) -
            Math.floor(
              calculateSavingReturn(monthly, 15 / 100, years).investment
            ),
          fill: "var(--rv-primary)",
        },
      ],
    },
    // { name: 'Advised Plan (15%)', rate: 15, type: 'compound' },
  ];

  const calculateFundReturn = (monthly, years, rate, type) => {
    return type === "simple"
      ? calculateSavingReturn(monthly, rate / 100, years).final
      : calculateCompoundInterest(monthly, years, rate);
  };

  //  console.log(calculateSavingReturn(monthly, 3.5 / 100, years));

  return (
    <section className={`${styles.diffrentFunds} section`}>
      <div className="max-w-screen-xl mx-auto px-4 md:px-0">
        <div className={styles.sectionHeading}>
          <SectionHeading
            smalltitle="Different Funds"
            title="Bigger Gains"
            secondPart="That Work for You"
            paragraph="With the same monthly investment, your money can grow steadily—or exponentially. Compare popular options side by side and discover how smart choices can maximize your returns."
          />
        </div>

        {/* Inputs */}
        <div className={styles.controlsGrid}>
          {/* Monthly Investment */}
          <div className={styles.sliderBox}>
            <div className={styles.labelRow}>
              <label className={styles.label} htmlFor="monthly">
                Monthly Invested Amount
              </label>
              <input
                type="number"
                id="monthly"
                min="1"
                max="50000"
                step="1"
                value={monthly}
                onChange={(e) => {
                  let val = parseInt(e.target.value) || 1;
                  if (val < 1) val = 1;
                  if (val > 50000) val = 50000;
                  setMonthly(val);
                }}
                className={styles.valueInput}
              />
            </div>
            <input
              ref={monthlyRef}
              type="range"
              min="1"
              max="50000"
              step="1"
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="customRange w-full"
              style={{
                "--progress":
                  (((isNaN(monthly) ? 0 : monthly) - 1) / (50000 - 1)) * 100 +
                  "%",
              }}
            />
          </div>

          {/* Time Period */}
          <div className={styles.sliderBox}>
            <div className={styles.labelRow}>
              <label className={styles.label} htmlFor="years">
                Time Period (in years)
              </label>
              <input
                type="number"
                id="years"
                min="1"
                max="30"
                step="1"
                value={years}
                onChange={(e) => {
                  let val = parseInt(e.target.value) || 1;
                  if (val < 1) val = 1;
                  if (val > 30) val = 30;
                  setYears(val);
                }}
                className={styles.valueInput}
              />
            </div>
            <input
              ref={yearsRef}
              type="range"
              min="1"
              max="30"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="customRange w-full"
              style={{
                "--progress":
                  (((isNaN(years) ? 0 : years) - 1) / (30 - 1)) * 100 + "%",
              }}
            />
          </div>
        </div>

        {/* Fund Comparison Cards */}
        <div className={styles.fundGrid}>
          {funds.map((fund, idx) => (
            <div key={idx} className={styles.card}>
              <h4 className={styles.fundName}>{fund.name}</h4>
              <p className={styles.amount}>
                ₹{" "}
                {formatINR(
                  calculateFundReturn(monthly, years, fund.rate, fund.type)
                )}
              </p>
              <p className={styles.rate}>
                (with {fund.rate}%{" "}
                {fund.type === "simple" ? "simple" : "compounded"} return)
              </p>
            </div>
          ))}
        </div>

        <div>
          <div className={styles.chartCard}>
            {funds.map((fund, idx) => (
              <div key={idx} className={styles.PieChartCards}>
                <div className={styles.PieChartdata}>
                  <b>{fund.rate}%</b>
                  <span>Return</span>
                </div>
                <ResponsiveContainer key={idx} width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={fund.values}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={90}
                      label
                    />
                    {fund.values.map((entry, i) => (
                      <Cell key={`cell-${i}`} fill={entry.fill} />
                    ))}
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Note */}
        <div className={styles.colordata}>
          <ul>
            <li>
              <span></span> Invested Amount
            </li>
            <li>
              <span></span> Return Amount
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DiffrentFunds;
