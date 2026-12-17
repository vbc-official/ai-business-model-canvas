import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-business-model-canvas",
  "title": "AI Business Model Canvas - Map complete 9-block Business Model and Lean Canvases with unit-economics stress tests | Xây dựng mô hình kinh doanh 9 khối BMC và Lean Canvas kèm kiểm chứng dòng doanh thu",
  "description": "Map complete 9-block Business Model and Lean Canvases with unit-economics stress tests. Xây dựng mô hình kinh doanh 9 khối BMC và Lean Canvas kèm kiểm chứng dòng doanh thu. Target: Founders, Strategists / Startup, Chủ doanh nghiệp.",
  "prompts": [
    "Create a 9-block Business Model Canvas (BMC) for an established business, new venture, or corporate initiative",
    "Build a Lean Canvas tailored for an early-stage startup searching for problem-solution fit",
    "Audit an existing business model for disconnects between Customer Segments, Value Propositions, Channels, and Cost Structure"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
