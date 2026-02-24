export const DASHBOARD_DATA = {
  user: {
    name: "Ankit",
    age: 28,
    greeting: "Good Morning",
    isVerified: true,
    tagline: "your income is strong, but your wealth efficiency is lagging.",
  },

  wealthScore: {
    current: 43,
    target: 70,
    pointsNeeded: 27,
    betterThanPeers: 46,
    breakdown: [
      { label: "Emergency Funds", score: 0, max: 20, color: "red" },
      { label: "Liquidity", score: 11, max: 20, color: "orange" },
      { label: "Investments", score: 20, max: 20, color: "green" },
      { label: "Health Insurance", score: 20, max: 20, color: "green" },
      { label: "Life Insurance", score: 7, max: 20, color: "orange" },
      { label: "Savings", score: 16, max: 20, color: "green" },
    ],
  },

  financialIndependence: {
    currentTrajectoryAge: 65,
    potentialAge: 38,
    yearsSooner: 27,
    currentLabel: "Based on current savings you have",
    potentialLabel: "By following our personalized roadmap",
  },

  roadmapSteps: [
    {
      id: 1,
      step: "Step 1: Critical",
      stepLabel: "Critical",
      title: "Build your safety net (Emergency fund)",
      description:
        "Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.",
      isCritical: true,
      isLocked: false,
      ctaLabel: "Start Investing Today",
      ctaPoints: 20,
      expressSetup: true,
      expressLabel: "Express setup: Complete in under 3 minutes",
      savingOptions: [500, 1000, 5000, 6000],
      defaultSaving: 500,
      savingLabel: "I can commit to saving ₹500 monthly",
      recommendedFunds: [
        {
          id: 1,
          name: "HDFC Mid-Cap Fund",
          returns: "26.6%",
          logo: "hdfc",
          color: "#d32f2f",
        },
        {
          id: 2,
          name: "Bandhan Small Ca...",
          returns: "32% (3Y)",
          logo: "bandhan",
          color: "#e65100",
        },
      ],
    },
    {
      id: 2,
      step: "Step 2",
      stepLabel: "",
      title: "Optimize investments",
      description:
        "Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile.",
      isCritical: false,
      isLocked: true,
      ctaLabel: "Begin Investing",
      ctaPoints: 12,
      lockMessage: "Complete step 1 (critical) to unlock",
      recommendedFunds: [],
    },
    {
      id: 3,
      step: "Step 3",
      stepLabel: "",
      title: "Maximize growth",
      description:
        "Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles.",
      isCritical: false,
      isLocked: true,
      ctaLabel: "Analyse your Mutual Funds",
      ctaPoints: 8,
      lockMessage: "Complete step 1 (critical) to unlock",
      recommendedFunds: [],
    },
  ],
};

export type ScoreBreakdown = (typeof DASHBOARD_DATA.wealthScore.breakdown)[0];
export type RoadmapStep = (typeof DASHBOARD_DATA.roadmapSteps)[0];
export type RecommendedFund =
  (typeof DASHBOARD_DATA.roadmapSteps)[0]["recommendedFunds"][0];
