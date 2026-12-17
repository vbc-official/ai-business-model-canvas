# AI Business Model Canvas

> **EN:** Map complete 9-block Business Model and Lean Canvases with unit-economics stress tests | **VI:** Xây dựng mô hình kinh doanh 9 khối BMC và Lean Canvas kèm kiểm chứng dòng doanh thu
> **Target Users / Đối tượng:** Founders, Strategists / Startup, Chủ doanh nghiệp | **Group:** Global Bilingual | **Categories:** `Business`

Map complete 9-block Business Model and Lean Canvases with unit-economics stress tests. Xây dựng mô hình kinh doanh 9 khối BMC và Lean Canvas kèm kiểm chứng dòng doanh thu.

---

## When to Use / Khi nào sử dụng

- Create a 9-block Business Model Canvas (BMC) for an established business, new venture, or corporate initiative.
- Build a Lean Canvas tailored for an early-stage startup searching for problem-solution fit.
- Audit an existing business model for disconnects between Customer Segments, Value Propositions, Channels, and Cost Structure.
- Stress-test unit economics (CAC, LTV, gross margin, payback period) and identify the riskiest assumptions to validate first.
- Compare alternative monetization or distribution models for the same product.

## Workflow / Quy trình thực hiện

1. **Select Canvas Architecture (Chọn kiến trúc Canvas phù hợp)**:
2. **Map Value Proposition Fit (Khớp nối Tuyên bố giá trị - Phân khúc)**:
3. **Design Revenue Streams vs. Cost Structure (Thiết kế Dòng doanh thu & Cấu trúc chi phí)**:
4. **Unit-Economics Stress Test (Kiểm chứng Kinh tế đơn vị)**:
5. **Riskiest-Assumption Test Plan (Kế hoạch thử nghiệm giả định rủi ro nhất)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-business-model-canvas/SKILL.md](./skills/ai-business-model-canvas/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-business-model-canvas/references/templates.md](./skills/ai-business-model-canvas/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-business-model-canvas.git
```

### Antigravity (Plugin)
Copy `ai-business-model-canvas/` into your plugins directory / Chép thư mục `ai-business-model-canvas/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-business-model-canvas\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-business-model-canvas/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-business-model-canvas/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-business-model-canvas/SKILL.md` and bilingual templates in `skills/ai-business-model-canvas/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Create a 9-block Business Model Canvas (BMC) for an established business, new venture, or corporate initiative"*
- *"Build a Lean Canvas tailored for an early-stage startup searching for problem-solution fit"*
- *"Audit an existing business model for disconnects between Customer Segments, Value Propositions, Channels, and Cost Structure"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
