import type { AnalysisResult } from "@/types/emotions";

export interface SafeSharePayload {
  title: string;
  text: string;
  url: string;
}

const SITE_URL = "https://subtlesense.lovable.app";

export const createSafeSharePayload = (result: AnalysisResult): SafeSharePayload => {
  // Deliberately do not serialize scores, insights, advice, or other private reading data.
  void result;

  return {
    title: "Subtle Sense",
    text: "I took a quiet minute to check in with myself using Subtle Sense. Try a private 60-second reflection.",
    url: SITE_URL,
  };
};