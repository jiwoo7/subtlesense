export type TierKey = "guest" | "interior" | "atelier";
export type ComparisonValue = string | boolean;

export interface ComparisonFeature {
  id: string;
  label: string;
  guest: ComparisonValue;
  interior: ComparisonValue;
  atelier: ComparisonValue;
  cardCopy?: Partial<Record<TierKey, string>>;
}

export interface PricingTier {
  key: TierKey;
  name: string;
  numeral: string;
  tagline: string;
  intro: string;
  featureIds: string[];
  inheritedFeatureSummary?: string;
  cta: string;
  to: string;
  featured: boolean;
  ribbon?: string;
}

export const comparisonFeatures: ComparisonFeature[] = [
  {
    id: "readingLimit",
    label: "Readings per month",
    guest: "3 / month",
    interior: "Unlimited",
    atelier: "Unlimited",
    cardCopy: {
      guest: "3 readings per month",
      interior: "Unlimited readings",
      atelier: "Unlimited readings",
    },
  },
  {
    id: "analysisLayers",
    label: "Spoken · Felt · Unsaid analysis",
    guest: true,
    interior: true,
    atelier: true,
  },
  {
    id: "privacyProcessing",
    label: "Encrypted, discard-after-reading processing",
    guest: true,
    interior: true,
    atelier: true,
  },
  {
    id: "mindTools",
    label: "Mind tools, games and playlists",
    guest: true,
    interior: true,
    atelier: true,
    cardCopy: { guest: "Mind tools, games & playlists" },
  },
  {
    id: "journalStorage",
    label: "Journal storage",
    guest: "On this device",
    interior: "Cloud-synced",
    atelier: "Cloud-synced",
    cardCopy: {
      guest: "Private journaling on this device",
      interior: "Cloud-synced journal across devices",
    },
  },
  {
    id: "history",
    label: "Full history, mood board and trends",
    guest: false,
    interior: true,
    atelier: true,
  },
  {
    id: "weeklyLetter",
    label: "Weekly interior letter",
    guest: false,
    interior: true,
    atelier: true,
  },
  {
    id: "compareLastReading",
    label: "Compare any reading to the last",
    guest: false,
    interior: true,
    atelier: true,
  },
  {
    id: "priorityResponse",
    label: "Priority AI response times",
    guest: false,
    interior: true,
    atelier: true,
  },
  {
    id: "deeperReasoning",
    label: "Deeper reasoning pass on each reading",
    guest: false,
    interior: true,
    atelier: true,
  },
  {
    id: "interiorBundle",
    label: "Everything in Interior",
    guest: false,
    interior: true,
    atelier: true,
    cardCopy: { atelier: "Everything in Interior" },
  },
  {
    id: "namedSubjects",
    label: "Multiple named subjects, kept separate",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "longitudinalReports",
    label: "Longitudinal reports across a subject’s sessions",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "exports",
    label: "Session exports (PDF and CSV)",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "annotations",
    label: "Annotated readings and private notes",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "customVocabulary",
    label: "Custom emotion vocabulary",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "sessionSetComparison",
    label: "Session-set comparison (before and after a period)",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "whiteGloveOnboarding",
    label: "One-to-one white-glove onboarding",
    guest: false,
    interior: false,
    atelier: true,
  },
  {
    id: "founderAccess",
    label: "Direct line to the founder for feature requests",
    guest: false,
    interior: false,
    atelier: true,
  },
];

export const pricingTiers: PricingTier[] = [
  {
    key: "guest",
    name: "Guest",
    numeral: "I",
    tagline: "For the curious visit.",
    intro: "Enough to feel what this is. Three readings a month, no account, no persuasion.",
    featureIds: ["readingLimit", "analysisLayers", "privacyProcessing", "mindTools", "journalStorage"],
    cta: "Begin quietly",
    to: "/",
    featured: false,
  },
  {
    key: "interior",
    name: "Interior",
    numeral: "II",
    tagline: "The private practice.",
    intro: "For the person who wants to actually see the pattern — week after week, in their own words.",
    featureIds: ["readingLimit", "weeklyLetter", "compareLastReading", "history", "journalStorage", "priorityResponse", "deeperReasoning"],
    cta: "Reserve Interior",
    to: "/auth",
    featured: true,
    ribbon: "Most chosen",
  },
  {
    key: "atelier",
    name: "Atelier",
    numeral: "III",
    tagline: "For the reflective professional.",
    intro: "Built for coaches, therapists, researchers and writers who hold other people’s interiors for a living.",
    featureIds: ["namedSubjects", "longitudinalReports", "exports", "annotations", "customVocabulary", "sessionSetComparison", "whiteGloveOnboarding", "founderAccess"],
    inheritedFeatureSummary: "Everything in Interior",
    cta: "Request Atelier",
    to: "/auth",
    featured: false,
  },
];

export const getTierCardFeatures = (tier: PricingTier) =>
  tier.featureIds.flatMap((id) => {
    const feature = comparisonFeatures.find((item) => item.id === id);
    return feature
      ? [{ id, label: feature.cardCopy?.[tier.key] ?? feature.label }]
      : [];
  });