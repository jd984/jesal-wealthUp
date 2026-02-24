import { FundCarousel } from "@/app/components/roadmap/FundCarousel";
import { DASHBOARD_DATA } from "@/app/constants/constant";
import { Lock, Zap } from "lucide-react";

interface RoadmapCardProps {
  step: (typeof DASHBOARD_DATA.roadmapSteps)[0];
}

export function RoadmapCard({ step }: RoadmapCardProps) {
  const isLocked = step.isLocked;

  return (
    <div
      className={`flex-1 min-w-60 rounded-2xl border p-5 flex flex-col gap-3 transition-all duration-300 ${
        isLocked
          ? "bg-gray-50/80 border-gray-200"
          : "bg-white border-[#294F7C] shadow-sm"
      }`}
    >
      <span
        className={`text-xs font-bold ${step.isCritical ? "text-orange-500" : "text-gray-400"}`}
      >
        {step.step}
      </span>

      <h3
        className={`text-sm font-bold leading-snug ${isLocked ? "text-gray-400" : "text-[#294F7C]"}`}
      >
        {step.title}
      </h3>

      <p
        className={`text-xs leading-relaxed ${isLocked ? "text-gray-400" : "text-[#294F7C]"}`}
      >
        {step.description}
      </p>

      {!isLocked && step.savingOptions && (
        <>
          <p className="text-xs text-[#294F7C] font-medium">
            I can commit to saving{" "}
            <span className="font-bold text-[#294F7C]">
              ₹{step.defaultSaving}
            </span>{" "}
            monthly
          </p>
          <div className="flex flex-wrap gap-2">
            {step.savingOptions.map((amt) => (
              <button
                key={amt}
                className={`px-3 py-1 rounded-md text-xs text-[#585858] font-semibold border transition-colors ${
                  amt === step.defaultSaving
                    ? "bg-[#E6F2FF] border-[#294F7C]"
                    : "bg-white border-gray-300 hover:border-[#294F7C]"
                }`}
              >
                ₹{amt.toLocaleString()}
              </button>
            ))}
            <button
              className="py-1 text-xs font-semibold 
                   border-b border-[#294F7C] text-gray-400"
            >
              ₹ Enter amount
            </button>
          </div>

          {step.recommendedFunds.length > 0 && (
            <FundCarousel funds={step.recommendedFunds} />
          )}
        </>
      )}

      <div className="mt-auto flex flex-col gap-2">
        <button
          disabled={isLocked}
          className={`w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all bg-linear-to-r from-[#294F7C] to-[#4B90E2] text-white ${
            isLocked ? "cursor-not-allowed" : ""
          }`}
        >
          {step.ctaLabel}
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
              isLocked
                ? "bg-gray-300 text-gray-400"
                : "bg-green-400 text-green-900"
            }`}
          >
            +{step.ctaPoints} pts
          </span>
        </button>

        {isLocked && step.lockMessage && (
          <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
            <Lock size={11} /> {step.lockMessage}
          </p>
        )}
        {!isLocked && step.expressSetup && (
          <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1 font-medium">
            <Zap size={12} className="text-gray-500" /> {step.expressLabel}
          </p>
        )}
      </div>
    </div>
  );
}
