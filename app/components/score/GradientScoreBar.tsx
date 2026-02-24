interface GradientScoreBarProps {
  label: string;
  score: number;
  max: number;
}

export function GradientScoreBar({ label, score, max }: GradientScoreBarProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#294F7C]">{label}</span>
        <span className="text-xs text-[#294F7C] font-medium shrink-0">
          {score}&nbsp;/&nbsp;{max}
        </span>
      </div>

      <div className="relative h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${(score / max) * 100}%`,
            background:
              "linear-gradient(to right, #EF4444 0%, #FB923C 33%, #FBBF24 66%, #22C55E 100%)",
          }}
        />
      </div>
    </div>
  );
}
