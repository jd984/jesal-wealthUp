"use client";

import { GreetingBanner } from "@/app/components/layout/GreetingBanner";
import { RoadmapCard } from "@/app/components/roadmap/RoadmapCard";
import { FinancialIndependenceCard } from "@/app/components/score/FinancialIndependenceCard";
import { GradientScoreBar } from "@/app/components/score/GradientScoreBar";
import { ScoreGauge } from "@/app/components/score/ScoreGauge";
import { DASHBOARD_DATA } from "@/app/constants/constant";
import Image from "next/image";

export default function WealthUpDashboard() {
  const { user, wealthScore, roadmapSteps } = DASHBOARD_DATA;

  return (
    <div className="min-h-screen bg-[#ECF4FB] font-sans">
      <header className="flex justify-center items-center py-4">
        <Image
          src="/logo.png"
          alt="WealthUp Logo"
          width={140}
          height={40}
          className="object-contain"
          priority
        />
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 flex flex-col gap-5">
        <GreetingBanner
          name={user.name}
          age={user.age}
          tagline={user.tagline}
          isVerified={user.isVerified}
        />

        <section className="bg-white rounded-2xl p-6 shadow-sm shadow-blue-300 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
            <div
              className="flex items-center justify-center rounded-2xl px-6 py-6 relative"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 110%, #E2E8F0 0%, #F1F5F9 60%, #EFF6FF 100%)",
              }}
            >
              <ScoreGauge score={wealthScore.current} />
            </div>

            <div className="flex flex-col gap-5">
              <FinancialIndependenceCard />

              <div>
                <h2 className="text-sm font-semibold text-[#294F7C] mb-3">
                  Your score breakdown
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                  {wealthScore.breakdown.map((item) => (
                    <GradientScoreBar key={item.label} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-5 shadow-sm shadow-blue-300 border border-gray-100">
          <h2 className="text-sm text-[#294F7C] mb-4">
            Your personalized roadmap to{" "}
            <span className="font-bold text-[#294F7C]">70+ WealthUp score</span>
          </h2>
          <div className="flex flex-col lg:flex-row gap-4">
            {roadmapSteps.map((step) => (
              <RoadmapCard key={step.id} step={step} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
