// A45 AI — the AI feature keys, read once from the gateway's catalogue so the policy services validate against the real list.
import { AI_FEATURE_CATALOG } from "./ai-gateway.js";
export const AI_CATALOG_KEYS: string[] = AI_FEATURE_CATALOG.map((f) => f.key);
