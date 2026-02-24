import { ShieldCheck } from "lucide-react";

interface GreetingBannerProps {
  name: string;
  age: number;
  tagline: string;
  isVerified: boolean;
}

export function GreetingBanner({
  name,
  age,
  tagline,
  isVerified,
}: GreetingBannerProps) {
  return (
    <section className="flex items-center justify-between gap-4 flex-wrap">
      <div>
        <h1 className="text-lg font-bold text-[#294F7C]">
          Good Morning,{" "}
          <span className="font-extrabold text-[#294F7C]">{name}!</span>
        </h1>
        <p className="text-sm text-[#294F7C] mt-0.5">
          At <span className="font-bold text-[#294F7C]">{age}</span>, {tagline}
        </p>
      </div>
      {isVerified && (
        <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full shrink-0">
          <ShieldCheck size={14} className="text-green-600" />
          Verified Analysis
        </div>
      )}
    </section>
  );
}
