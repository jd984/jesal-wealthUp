"use client";

import { RecommendedFund } from "@/app/constants/constant";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronRight } from "lucide-react";
import { useCallback } from "react";

interface FundCarouselProps {
  funds: RecommendedFund[];
}

export function FundCarousel({ funds }: FundCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div>
      <p className="text-xs font-semibold text-[#294F7C] mb-2">
        Recommended Funds (Top performers)
      </p>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-2">
            {funds.map((fund) => (
              <div key={fund.id} className="flex-[0_0_auto] w-45">
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                    style={{ backgroundColor: fund.color }}
                  >
                    {fund.logo.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-[#294F7C] leading-none truncate">
                      {fund.name}
                    </p>
                    <p className="text-[10px] text-green-600 font-medium mt-0.5">
                      {fund.returns}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={scrollNext}
          className="absolute -right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-7 h-7 rounded-full bg-white border border-gray-300 shadow-sm hover:bg-gray-50 transition-colors"
        >
          <ChevronRight size={14} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
}
