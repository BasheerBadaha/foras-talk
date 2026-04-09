export type Slide = {
  id: number;
  type: string;
  [key: string]: unknown;
};

export const slides: Slide[] = [
  // 1. TITLE
  {
    id: 1,
    type: "title",
    title: "Adapt or Fall Behind",
    subtitle: "How Smart Professionals Use AI Without Losing Their Value",
    speaker: "Basheer Badaha",
    role: "Head of QA / Engineering Leader",
    date: "Saturday, April 11, 2026 · 7:00 PM · Zoom",
    tags: ["What AI IS changing", "What AI is NOT changing", "How to position yourself"],
  },

  // 2. CORE LINE
  {
    id: 2,
    type: "statement",
    line1: "AI will not replace you.",
    line1Color: "#ffffff",
    line2: "Someone using AI better than you will.",
    line2Color: "#4ade80",
  },

  // 3. THE GAP
  {
    id: 3,
    type: "gap",
    left: {
      label: "Most people",
      big: "Use AI",
      sub: "like Google",
      points: ["Short question.", "Hope for a good answer.", "Get disappointed."],
    },
    right: {
      label: "Strong professionals",
      big: "Use AI",
      sub: "like a senior advisor",
      points: ["Context given.", "Output reviewed.", "Judgment applied."],
    },
  },

  // 4. WHAT IS CHANGING — label
  {
    id: 4,
    type: "label",
    pill: "Part 1",
    heading: "What AI IS Changing",
  },

  // 5. THREE SHIFTS
  {
    id: 5,
    type: "three-shifts",
    shifts: [
      {
        num: "01",
        title: "How work gets done",
        body: "Tasks that took hours now take minutes. Drafting, researching, summarising, translating. Already happening across every industry.",
        punch: '"Being average is now automated."',
        color: "#4ade80",
      },
      {
        num: "02",
        title: "What the market rewards",
        body: "Losing value: repetitive tasks, first drafts, basic research. Gaining value: judgment, context, relationships, accountability.",
        punch: '"AI raised the bar, not lowered it."',
        color: "#fbbf24",
      },
      {
        num: "03",
        title: "Who can build",
        body: "Non-technical founders are shipping products. 25% of Y Combinator's latest batch had 95%+ AI-generated codebases.",
        punch: "This is called Vibe Coding →",
        color: "#f87171",
      },
    ],
  },

  // 6. VIBE CODING
  {
    id: 6,
    type: "vibe-coding",
  },

  // 7. STAY UPDATED — Arabic advice
  {
    id: 7,
    type: "advice-arabic",
    arabic: "خليكم متابعين الأخبار والتحديثات",
    english: "The tool you used last week may already be outdated.\nFollowing AI updates is not optional anymore — it is part of the job.",
    punch: "The fastest-moving moment in tech history is right now.",
  },

  // 8. BRIDGE — Two skills
  {
    id: 8,
    type: "bridge",
    line1: "Everyone is talking about AI.",
    line2: "Very few separate the two skills that actually matter.",
    skills: [
      { label: "Prompt Engineering", desc: "How you speak to AI" },
      { label: "Context Engineering", desc: "What AI knows when you speak" },
    ],
  },

  // 9. PROMPT ENGINEERING — label
  {
    id: 9,
    type: "label",
    pill: "Skill 1",
    heading: "Prompt Engineering",
    sub: "How you ask is everything.",
  },

  // 10. PROMPT TECHNIQUES
  {
    id: 10,
    type: "prompt-techniques",
    techniques: [
      {
        name: "Zero-Shot",
        desc: "Just ask. No examples.",
        example: '"Summarise this email in 3 bullet points."',
        note: "Works for simple tasks. Breaks on nuance.",
        color: "#60a5fa",
      },
      {
        name: "Few-Shot",
        desc: "Show an example first, then ask.",
        example: '"Here\'s a bullet I like: [example]. Write 3 more in this style."',
        note: "One example beats 100 words of instruction.",
        color: "#4ade80",
      },
      {
        name: "Chain of Thought",
        desc: "Ask it to reason step by step.",
        example: '"Think through this step by step before answering."',
        note: "Dramatically improves accuracy on complex decisions.",
        color: "#fbbf24",
      },
      {
        name: "Role-Based",
        desc: "Assign a perspective before asking.",
        example: '"Act as a senior hiring manager. What would you flag in this CV?"',
        note: "Changes the lens. Changes the output.",
        color: "#f87171",
      },
    ],
  },

  // 11. CONTEXT ENGINEERING — label
  {
    id: 11,
    type: "label",
    pill: "Skill 2",
    heading: "Context Engineering",
    sub: "What the AI knows when you ask.",
  },

  // 12. CONTEXT INGREDIENTS
  {
    id: 12,
    type: "context-ingredients",
    analogy: "Prompt engineering is how you describe the operation.\nContext engineering is whether the surgeon has your medical history.",
    ingredients: [
      { num: "1", label: "ROLE", desc: "Who you are and your situation", example: '"I am a 24-year-old marketing graduate applying for a startup role..."', color: "#4ade80" },
      { num: "2", label: "GOAL", desc: "The outcome, not just the task", example: '"...I want to stand out, not sound like everyone else."', color: "#60a5fa" },
      { num: "3", label: "CONTEXT", desc: "Specific details AI cannot guess", example: '"...company values creativity, hates corporate language..."', color: "#fbbf24" },
      { num: "4", label: "CONSTRAINTS", desc: "Format, tone, length, what to avoid", example: '"3 paragraphs, human tone, max 200 words."', color: "#f87171" },
      { num: "5", label: "EXAMPLES", desc: "Show what good looks like. Most powerful, least used.", example: '"Here\'s a tone I like: [paste]. Match this feel."', color: "#a78bfa" },
    ],
  },

  // 13. CONTEXT WINDOW
  {
    id: 13,
    type: "context-window",
  },

  // 14. CHART — Human vs LLM vs None
  {
    id: 14,
    type: "chart",
    title: "Who writes the context file matters more than the tool.",
    subtitle: "Success rate (%) — agent.md benchmarking study",
    insight1: "LLM-generated CLAUDE.md ≈ No context file at all.\nNearly zero difference across all models.",
    insight2: "Human-written context wins on weaker models.\nBut on Sonnet-4.5 — no context scores 73%, higher than both.",
    insight3: '"A poorly written context file actively confuses a capable model."',
    data: [
      { model: "Sonnet-4.5", none: 73, llm: 65, human: 69 },
      { model: "GPT-5.2", none: 68, llm: 68, human: 69 },
      { model: "GPT-5.1 Mini", none: 56, llm: 50, human: 55 },
      { model: "Qwen3-30B", none: 46, llm: 44, human: 55 },
    ],
  },

  // 15. MD FILES — for technical people
  {
    id: 15,
    type: "md-files",
  },

  // 16. MY ADVICE #1
  {
    id: 16,
    type: "my-advice",
    num: "#1",
    big: "Write your CLAUDE.md yourself.",
    punch: "Every. Single. Time.",
    punchColor: "#4ade80",
    sub: "AI can suggest structure.\nYou provide the truth about your project.",
    include: ["Your custom conventions — things your team invented", "Your hard constraints — what must never happen", "Lessons learned the hard way"],
    skip: "Anything obvious. General best practices. Tutorial-level instructions.",
  },

  // 17. MY ADVICE #2
  {
    id: 17,
    type: "my-advice-2",
    num: "#2",
    big: "A stale CLAUDE.md is worse than none.",
    punchColor: "#fbbf24",
    sub: "It doesn't just fail to help — it actively misleads.",
    triggers: [
      "When a new feature ships",
      "When a major decision changes direction",
      "Every time you say \"we don't do it that way anymore\"",
    ],
  },

  // 18. WHAT IS NOT CHANGING — label
  {
    id: 18,
    type: "label",
    pill: "Part 2",
    heading: "What AI is NOT Changing",
    sub: "The things that make you irreplaceable.",
  },

  // 19. THREE PERMANENTS
  {
    id: 19,
    type: "three-permanents",
    items: [
      {
        num: "01",
        title: "Your Judgment",
        body: "AI gives you an answer. You decide if it fits your specific reality. Your market, your client, your community — no model was trained on that.",
        color: "#4ade80",
      },
      {
        num: "02",
        title: "Trust & Relationships",
        body: "Nobody gives a contract to an algorithm. Nobody calls an AI at 11pm when a project is falling apart. AI speeds up the work. It does not build the relationship.",
        color: "#4ade80",
      },
      {
        num: "03",
        title: "Accountability",
        body: "Whoever presses send is responsible. Whoever signs off owns the outcome. No AI takes the consequences when something goes wrong. You do. Always.",
        color: "#fbbf24",
      },
    ],
    coreLineAgain: true,
  },

  // 20. MODEL REVIEWING MODEL
  {
    id: 20,
    type: "model-review",
  },

  // 21. PATIENCE WARNING
  {
    id: 21,
    type: "patience",
  },

  // 22. CLOSE
  {
    id: 22,
    type: "close",
  },
];
