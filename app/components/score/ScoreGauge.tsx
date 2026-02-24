"use client";

import { DASHBOARD_DATA } from "@/app/constants/constant";
import { ArrowDownLeft } from "lucide-react";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";

interface ScoreGaugeProps {
  score: number;
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
  const data = [
    {
      name: "Score",
      value: score,
      fill: "url(#gaugeGradient)",
    },
  ];

  return (
    <div className="relative flex flex-col items-center w-full">
      <div className="absolute top-0 right-0 bg-white rounded-2xl shadow-lg border border-gray-100 px-3 py-2 text-center z-10 w-48">
        <p className="text-[11px] text-[#294F7C] leading-snug">
          You need{" "}
          <span className="font-extrabold text-green-600">
            +{DASHBOARD_DATA.wealthScore.pointsNeeded} points
          </span>{" "}
          to reach a <span className="font-extrabold text-green-600">good</span>{" "}
          score of{" "}
          <span className="font-extrabold text-[#294F7C]">
            {DASHBOARD_DATA.wealthScore.target}
          </span>
        </p>
        <div className="absolute -bottom-5 left-6">
          <ArrowDownLeft
            className="text-gray-400"
            size={20}
            strokeWidth={1.5}
          />
        </div>
      </div>

      <div className="relative mt-10">
        <RadialBarChart
          width={280}
          height={160}
          cx={140}
          cy={140}
          innerRadius={100}
          outerRadius={120}
          barSize={20}
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <defs>
            <linearGradient
              id="gaugeGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="50%" stopColor="#F87171" />
              <stop offset="100%" stopColor="#FB923C" />
            </linearGradient>
          </defs>
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: "#DDE3EE" }}
            dataKey="value"
            cornerRadius={10}
            fill="url(#gaugeGradient)"
          />
        </RadialBarChart>

        <div className="absolute top-21.25 left-1/2 -translate-x-1/2 text-center">
          <p className="text-6xl font-extrabold text-[#EF4444] leading-none">
            {score}
          </p>
        </div>
      </div>

      <p className="text-[13px] font-bold text-[#294F7C] -mt-1 tracking-wide">
        Current WealthUp Score
      </p>

      <p className="text-xs text-[#294F7C] italic mt-2">
        Better than{" "}
        <span className="font-bold text-[#294F7C] not-italic">
          {DASHBOARD_DATA.wealthScore.betterThanPeers}%
        </span>{" "}
        of peers
      </p>
    </div>
  );
}
