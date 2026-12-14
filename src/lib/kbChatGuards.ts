export type AutoFlag = "none" | "knowledge_gap" | "voice_drift" | "fallback";

export const KB_CHAT_MAX_OUTPUT_TOKENS = 1200;

export const KB_CHAT_GENERATION_CONFIG = {
  temperature: 0.25,
  maxOutputTokens: KB_CHAT_MAX_OUTPUT_TOKENS,
} as const;

export function detectAutoFlag(
  reply: string,
  citationsCount: number,
  modelName?: string
): AutoFlag {
  if (modelName === "bm25-offline-synth") {
    return "fallback";
  }
  if (
    citationsCount === 0 ||
    /\b(not documented|don't have information|cannot find|not covered in the current|contact support)\b/i.test(
      reply
    )
  ) {
    return "knowledge_gap";
  }
  return "none";
}

export function isFounderBioQuery(query: string): boolean {
  const q = query.trim().toLowerCase();
  const hasProductResumeOrHireContext =
    /\b(pause|recurring|schedule|subscription|merch seller|door staff|sound guy|crew|bandmate|transaction|expense|sale|show|event|ticket|band)\b/i.test(
      q
    );

  return (
    /\b(tom mares|who (?:built|made|created) (?:bandmath|the app|this app|this)|founder of bandmath|studio chronicle|ai studio architecture)\b/i.test(
      q
    ) ||
    (!hasProductResumeOrHireContext &&
      /\b(cv|r[eé]sum[eé]|hire tom|hiring tom|tom'?s (?:cv|resume|career|background|portfolio))\b/i.test(
        q
      ))
  );
}
