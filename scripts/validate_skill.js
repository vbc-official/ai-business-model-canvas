#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
