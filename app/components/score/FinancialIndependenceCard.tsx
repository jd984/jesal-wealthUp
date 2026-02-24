import { DASHBOARD_DATA } from "@/app/constants/constant";

export function FinancialIndependenceCard() {
  const { financialIndependence } = DASHBOARD_DATA;

  return (
    <div>
      <h2 className="text-sm font-semibold text-[#294F7C] mb-3 tracking-wide">
        Financial independence age
      </h2>

      <div className="relative border border-gray-200 rounded-xl overflow-visible bg-white">
        <div className="flex">
          <div className="flex-1 flex flex-col items-center justify-center py-6 px-4 gap-1">
            <span className="text-xs text-[#294F7C] font-medium">
              Current Trajectory
            </span>
            <span className="text-5xl font-extrabold text-[#294F7C] leading-none my-2">
              {financialIndependence.currentTrajectoryAge}
            </span>
            <span className="text-[10px] text-[#294F7C] text-center leading-tight max-w-25">
              {financialIndependence.currentLabel}
            </span>
          </div>

          <div className="w-px bg-gray-200 my-5" />

          <div className="flex-1 flex flex-col items-center justify-center py-6 px-4 gap-1">
            <span className="text-xs text-[#5B8DEE] font-semibold">
              Your Potential
            </span>
            <span className="text-5xl font-extrabold text-[#5B8DEE] leading-none my-2">
              {financialIndependence.potentialAge}
            </span>
            <span className="text-[10px] text-[#294F7C] text-center leading-tight max-w-25">
              {financialIndependence.potentialLabel}
            </span>
          </div>
        </div>

        <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <span
            className="flex items-center gap-1 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap"
            style={{
              background: "linear-gradient(135deg, #4ADE80 0%, #16A34A 100%)",
            }}
          >
            ↑ {financialIndependence.yearsSooner} years sooner !
          </span>
        </div>
      </div>
    </div>
  );
}
