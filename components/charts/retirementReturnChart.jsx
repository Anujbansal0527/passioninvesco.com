"use client";
import EChartsReact from "echarts-for-react";
import React, { useMemo } from "react";
import { Card } from "../ui/card";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const RetrementBarChart = ({
  years,
  Intrested,
  principalBarAmount,
  balance,
}) => {
 // Get CSS variable values
  const primaryColor = getComputedStyle(document.documentElement).getPropertyValue("--rv-primary") || "#0f62fe";
  const secondaryColor = getComputedStyle(document.documentElement).getPropertyValue("--rv-secondary") || "#198754";
  const thirdColor = getComputedStyle(document.documentElement).getPropertyValue("--rv-bg-secondary") || "#c07411ff";

  const option = useMemo(() => ({
    tooltip: {
      trigger: "axis",
      valueFormatter: (value) => formatCurrency(value),
      axisPointer: { type: "shadow" },
    },
    legend: {
      orient: "horizontal",
      top: "top",
      left: "center",
      itemGap: 20,
      padding: [10, 10],
      type: "scroll",
      textStyle: { fontSize: 14 },
    },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: [{ type: "category", data: years }],
    yAxis: [
      { type: "value", axisLabel: { formatter: (value) => formatCurrency(value) } },
      { type: "value", axisLabel: { formatter: (value) => formatCurrency(value) } },
    ],
    series: [
      {
        name: "Future Monthly Expense",
        type: "line",
        smooth: true,
        yAxisIndex: 1,
        data: Intrested,
        itemStyle: { color: primaryColor },
        lineStyle: { color: primaryColor },
      },
      {
        name: "Future Yearly Expense",
        type: "bar",
        stack: "Ad",
        emphasis: { focus: "series" },
        data: principalBarAmount,
        itemStyle: { color: secondaryColor },
      },
      {
        name: "Retirement Corpus Value",
        type: "line",
        smooth: true,
        yAxisIndex: 1,
        data: balance,
        itemStyle: { color: thirdColor },
        lineStyle: { color: thirdColor },
      },
    ],
  }), [Intrested, principalBarAmount, balance, years, primaryColor, secondaryColor,thirdColor]);


  return (
     <Card className="flex flex-col border border-[var(--rv-primary)]">
    <div className="col-12 ">
      <div
        className="w-auto mt-5 position-relative overflow-hidden bar-graph"
        id="echarts-containers"
      >
        <EChartsReact option={option} />
      </div>
    </div>
    </Card>
  );
};

export default RetrementBarChart;
