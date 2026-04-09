"use client";
import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const BG = "#0a0a0a";
const GREEN = "#4ade80";
const AMBER = "#fbbf24";
const RED = "#f87171";
const BLUE = "#60a5fa";
const MUTED = "#666666";
const SURFACE = "#111111";

const H = (s: string) => ({ fontFamily: "'Caveat', cursive", ...({} as object), color: s });

// ─── PILL LABEL ─────────────────────────────────────────────────────────────
export function Pill({ text, color = "red" }: { text: string; color?: "red" | "green" | "amber" | "blue" }) {
  const colors: Record<string, { bg: string; border: string; fg: string }> = {
    red: { bg: "#c0554a", border: "#c0554a", fg: "#fff" },
    green: { bg: "#0d2b1f", border: GREEN, fg: GREEN },
    amber: { bg: "#2b1f0a", border: AMBER, fg: AMBER },
    blue: { bg: "#0d1f2b", border: BLUE, fg: BLUE },
  };
  const c = colors[color];
  return (
    <span style={{
      display: "inline-block",
      padding: "0.3rem 1.2rem",
      borderRadius: "6px",
      background: c.bg,
      border: `1px solid ${c.border}`,
      color: c.fg,
      fontFamily: "'Caveat', cursive",
      fontSize: "1.4rem",
      fontWeight: 600,
    }}>
      {text}
    </span>
  );
}

// ─── SLIDE 1: TITLE ──────────────────────────────────────────────────────────
export function TitleSlide({ data }: { data: Record<string, unknown> }) {
  const tags = data.tags as string[];
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", padding: "4rem 6rem" }}>
      {/* Foras tag */}
      <div style={{ marginBottom: "1.5rem" }}>
        <Pill text="فرص سعيدة · FORAS.PS" color="green" />
      </div>

      {/* Title */}
      <h1 style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(3rem,6vw,5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: "1rem" }}>
        {data.title as string}
      </h1>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(1.4rem,2.5vw,2rem)", color: GREEN, marginBottom: "2.5rem" }}>
        {data.subtitle as string}
      </p>

      {/* Divider */}
      <div style={{ width: "200px", height: "2px", background: GREEN, marginBottom: "2rem" }} />

      {/* Speaker */}
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.8rem", color: "#fff", fontWeight: 600 }}>{data.speaker as string}</p>
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.9rem", color: MUTED, marginBottom: "0.5rem" }}>{data.role as string}</p>
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.8rem", color: "#444" }}>{data.date as string}</p>

      {/* Tags */}
      <div style={{ display: "flex", gap: "0.8rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
        {tags.map(t => (
          <span key={t} style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.8rem", padding: "0.3rem 0.8rem", border: "1px solid #333", borderRadius: "4px", color: "#888" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── SLIDE 2: STATEMENT ───────────────────────────────────────────────────────
export function StatementSlide({ data }: { data: Record<string, unknown> }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", height: "100%", padding: "4rem 8rem" }}>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2.5rem,5vw,4.5rem)", fontWeight: 700, color: data.line1Color as string, lineHeight: 1.2, marginBottom: "1rem" }}>
        {data.line1 as string}
      </p>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 700, color: data.line2Color as string, lineHeight: 1.2 }}>
        {data.line2 as string}
      </p>
    </div>
  );
}

// ─── SLIDE 3: GAP ────────────────────────────────────────────────────────────
export function GapSlide({ data }: { data: Record<string, unknown> }) {
  type Side = { label: string; big: string; sub: string; points: string[] };
  const left = data.left as Side;
  const right = data.right as Side;

  const side = (s: Side, isRight: boolean) => (
    <div style={{
      flex: 1,
      padding: "2.5rem",
      border: `1px solid ${isRight ? GREEN : "#222"}`,
      borderRadius: "8px",
      background: isRight ? "rgba(74,222,128,0.04)" : "rgba(255,255,255,0.02)",
      display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
    }}>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: isRight ? GREEN : MUTED, marginBottom: "0.5rem" }}>{s.label}</p>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>{s.big}</p>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.8rem", color: isRight ? GREEN : MUTED, marginBottom: "1.5rem" }}>{s.sub}</p>
      {s.points.map(p => (
        <p key={p} style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", color: isRight ? "#ccc" : MUTED, lineHeight: 1.8 }}>{p}</p>
      ))}
    </div>
  );

  return (
    <div style={{ display: "flex", gap: "2rem", height: "100%", padding: "3rem 4rem", alignItems: "center" }}>
      {side(left, false)}
      {side(right, true)}
    </div>
  );
}

// ─── SLIDE 4/9/11/18: LABEL ──────────────────────────────────────────────────
export function LabelSlide({ data }: { data: Record<string, unknown> }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: "1.5rem" }}>
      <Pill text={data.pill as string} />
      <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 700, color: "#fff", textAlign: "center" }}>
        {data.heading as string}
      </h2>
      {(data.sub as string) && (
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.6rem", color: MUTED }}>{data.sub as string}</p>
      )}
    </div>
  );
}

// ─── SLIDE 5: THREE SHIFTS ───────────────────────────────────────────────────
export function ThreeShiftsSlide({ data }: { data: Record<string, unknown> }) {
  type Shift = { num: string; title: string; body: string; punch: string; color: string };
  const shifts = data.shifts as Shift[];
  return (
    <div style={{ display: "flex", gap: "1.5rem", height: "100%", padding: "2.5rem 3rem", alignItems: "stretch" }}>
      {shifts.map(s => (
        <div key={s.num} style={{
          flex: 1, border: `1px solid ${s.color}44`, borderRadius: "8px",
          background: `${s.color}08`, padding: "2rem",
          display: "flex", flexDirection: "column",
        }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
            <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", fontWeight: 700, color: "#000" }}>{s.num}</span>
          </div>
          <h3 style={{ fontFamily: "'Caveat',cursive", fontSize: "1.8rem", fontWeight: 700, color: s.color, marginBottom: "0.8rem" }}>{s.title}</h3>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.25rem", color: "#ccc", lineHeight: 1.6, flex: 1 }}>{s.body}</p>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: s.color, marginTop: "1rem", fontStyle: "italic" }}>{s.punch}</p>
        </div>
      ))}
    </div>
  );
}

// ─── SLIDE 6: VIBE CODING ────────────────────────────────────────────────────
export function VibeCodingSlide() {
  return (
    <div style={{ display: "flex", height: "100%", padding: "3rem 4rem", gap: "3rem", alignItems: "center" }}>
      {/* Left */}
      <div style={{ flex: 1 }}>
        <Pill text="Vibe Coding" />
        <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "2.8rem", fontWeight: 700, color: "#fff", margin: "1rem 0" }}>
          Describe what you want.<br />AI builds it.
        </h2>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.35rem", color: "#aaa", lineHeight: 1.7, marginBottom: "1.5rem" }}>
          Coined by Andrej Karpathy (OpenAI co-founder) in Feb 2025.<br />
          Collins Dictionary Word of the Year 2025.
        </p>
        <div style={{ padding: "1rem 1.5rem", background: "#0d1f17", border: `1px solid ${GREEN}44`, borderRadius: "8px", marginBottom: "1rem" }}>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.25rem", color: GREEN }}>25% of Y Combinator Winter 2025 batch had 95%+ AI-generated code.</p>
        </div>
        <div style={{ padding: "1rem 1.5rem", background: "#2b0a0a", border: "1px solid #f8717144", borderRadius: "8px" }}>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.25rem", color: RED }}>AI-generated code has 1.7× more major issues. 2.74× more security vulnerabilities.</p>
        </div>
      </div>

      {/* Right */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1rem" }}>
        {[
          { who: "Entrepreneur", what: "The barrier is no longer technical. It's clarity of vision.", color: GREEN },
          { who: "Business Owner", what: "Your competitors are building custom tools faster than any dev team.", color: AMBER },
          { who: "Developer", what: "Vibe coding threatens vague thinking, not skilled engineers.", color: BLUE },
        ].map(item => (
          <div key={item.who} style={{ padding: "1.5rem", border: `1px solid ${item.color}44`, borderRadius: "8px", background: `${item.color}08` }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", fontWeight: 700, color: item.color, marginBottom: "0.4rem" }}>{item.who}</p>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#ccc" }}>{item.what}</p>
          </div>
        ))}
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.1rem", color: MUTED, fontStyle: "italic", paddingTop: "0.5rem" }}>
          "Karpathy evolved it to 'agentic engineering' in 2026 — AI does more, human oversight becomes more important, not less."
        </p>
      </div>
    </div>
  );
}

// ─── SLIDE 7: ARABIC ADVICE ──────────────────────────────────────────────────
export function ArabicAdviceSlide({ data }: { data: Record<string, unknown> }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "4rem 8rem", textAlign: "center", gap: "2rem" }}>
      <Pill text="نصيحة" />
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", direction: "rtl" }}>
        {data.arabic as string}
      </p>
      <div style={{ width: "120px", height: "2px", background: "#333" }} />
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.5rem", color: "#aaa", lineHeight: 1.8, whiteSpace: "pre-line" }}>
        {data.english as string}
      </p>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: AMBER, fontWeight: 600 }}>
        {data.punch as string}
      </p>
    </div>
  );
}

// ─── SLIDE 8: BRIDGE ─────────────────────────────────────────────────────────
export function BridgeSlide({ data }: { data: Record<string, unknown> }) {
  type Skill = { label: string; desc: string };
  const skills = data.skills as Skill[];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "4rem 6rem", gap: "2rem", textAlign: "center" }}>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(1.5rem,3vw,2.2rem)", color: "#aaa" }}>{data.line1 as string}</p>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#fff" }}>{data.line2 as string}</p>
      <div style={{ display: "flex", gap: "2rem", marginTop: "1.5rem" }}>
        {skills.map((s, i) => (
          <div key={s.label} style={{
            flex: 1, padding: "2rem 3rem", border: `1px solid ${i === 0 ? "#f87171" : GREEN}`,
            borderRadius: "8px", background: i === 0 ? "#1a0808" : "#0a1a10",
          }}>
            <Pill text={s.label} color={i === 0 ? "red" : "green"} />
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: "#ccc", marginTop: "1rem" }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SLIDE 10: PROMPT TECHNIQUES ─────────────────────────────────────────────
export function PromptTechniquesSlide({ data }: { data: Record<string, unknown> }) {
  type Tech = { name: string; desc: string; example: string; note: string; color: string };
  const techniques = data.techniques as Tech[];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "2.5rem 3.5rem" }}>
      <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "2rem", color: "#fff", marginBottom: "1.5rem" }}>4 Techniques that change everything</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", flex: 1 }}>
        {techniques.map(t => (
          <div key={t.name} style={{
            padding: "1.5rem", border: `1px solid ${t.color}44`, borderRadius: "8px",
            background: `${t.color}06`, display: "flex", flexDirection: "column", gap: "0.5rem",
          }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.5rem", fontWeight: 700, color: t.color }}>{t.name}</p>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#ccc" }}>{t.desc}</p>
            <div style={{ padding: "0.6rem 1rem", background: "#0a0a0a", borderRadius: "4px", border: "1px solid #222" }}>
              <p style={{ fontFamily: "'Fira Code','Courier New',monospace", fontSize: "0.85rem", color: "#aaa", fontStyle: "italic" }}>{t.example}</p>
            </div>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.1rem", color: t.color, fontStyle: "italic" }}>{t.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SLIDE 12: CONTEXT INGREDIENTS ───────────────────────────────────────────
export function ContextIngredientsSlide({ data }: { data: Record<string, unknown> }) {
  type Ing = { num: string; label: string; desc: string; example: string; color: string };
  const ingredients = data.ingredients as Ing[];
  return (
    <div style={{ display: "flex", height: "100%", padding: "2.5rem 3.5rem", gap: "2.5rem" }}>
      {/* Left: analogy */}
      <div style={{ width: "260px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Pill text="Context Engineering" color="green" />
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", color: "#aaa", lineHeight: 1.7, marginTop: "1.5rem", whiteSpace: "pre-line" }}>
          {data.analogy as string}
        </p>
      </div>
      {/* Right: ingredients */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        {ingredients.map(ing => (
          <div key={ing.num} style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <div style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "50%", background: ing.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", fontWeight: 700, color: "#000" }}>{ing.num}</span>
            </div>
            <div style={{ flex: 1, padding: "0.8rem 1rem", border: `1px solid ${ing.color}33`, borderRadius: "6px", background: `${ing.color}06` }}>
              <div style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
                <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", fontWeight: 700, color: ing.color }}>{ing.label}</span>
                <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.1rem", color: "#888" }}>{ing.desc}</span>
              </div>
              <p style={{ fontFamily: "'Fira Code','Courier New',monospace", fontSize: "0.78rem", color: "#666", marginTop: "0.3rem", fontStyle: "italic" }}>{ing.example}</p>
            </div>
          </div>
        ))}
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: GREEN, fontStyle: "italic", textAlign: "center", marginTop: "0.5rem" }}>
          A better prompt to a weaker model beats a lazy prompt to the best model.
        </p>
      </div>
    </div>
  );
}

// ─── SLIDE 13: CONTEXT WINDOW ────────────────────────────────────────────────
export function ContextWindowSlide() {
  return (
    <div style={{ display: "flex", height: "100%", padding: "3rem 4rem", gap: "4rem", alignItems: "center" }}>
      {/* Window diagram */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: MUTED }}>context window</p>
        <div style={{ width: "180px", border: "1px solid #444", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ height: "160px", background: "#0d2b1f", border: `1px solid ${GREEN}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: GREEN }}>Smart zone</p>
          </div>
          <div style={{ height: "80px", background: "#2b0d0d", border: "1px solid #f87171", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: RED }}>Dumb zone</p>
          </div>
        </div>
      </div>
      {/* Text */}
      <div style={{ flex: 1 }}>
        <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "2.5rem", fontWeight: 700, color: "#fff", marginBottom: "1.5rem" }}>
          More context ≠ better results
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { label: "Smart zone", desc: "Early in the window — model pays full attention. Reliable, accurate.", color: GREEN },
            { label: "Dumb zone", desc: "Deep in the window — accuracy drops. Info gets processed less reliably.", color: RED },
            { label: "GPT-5.4 real data", desc: "97% accuracy at 4K tokens → drops to 37% at 1M tokens. OpenAI's own evals.", color: AMBER },
          ].map(item => (
            <div key={item.label} style={{ padding: "1rem 1.2rem", border: `1px solid ${item.color}44`, borderRadius: "6px", background: `${item.color}08` }}>
              <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", fontWeight: 700, color: item.color }}>{item.label}: </span>
              <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#ccc" }}>{item.desc}</span>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", color: GREEN, marginTop: "1.5rem", fontStyle: "italic" }}>
          "Don't dump everything in. Be surgical. Give AI exactly what it needs."
        </p>
      </div>
    </div>
  );
}

// ─── SLIDE 14: CHART ─────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", padding: "0.8rem 1rem" }}>
        <p style={{ fontFamily: "'Caveat',cursive", color: "#fff", marginBottom: "0.3rem" }}>{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ fontFamily: "'Caveat',cursive", color: p.color, fontSize: "1rem" }}>{p.name}: {p.value}%</p>
        ))}
      </div>
    );
  }
  return null;
};

export function ChartSlide({ data }: { data: Record<string, unknown> }) {
  type DataPoint = { model: string; none: number; llm: number; human: number };
  const chartData = data.data as DataPoint[];
  return (
    <div style={{ display: "flex", height: "100%", padding: "2.5rem 3rem", gap: "2.5rem" }}>
      {/* Chart */}
      <div style={{ flex: 1.4, display: "flex", flexDirection: "column" }}>
        <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "1.8rem", color: "#fff", marginBottom: "0.5rem" }}>{data.title as string}</h2>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1rem", color: MUTED, marginBottom: "1rem" }}>{data.subtitle as string}</p>
        <div style={{ flex: 1 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="model" tick={{ fontFamily: "'Caveat',cursive", fill: "#888", fontSize: 14 }} axisLine={{ stroke: "#333" }} tickLine={false} />
              <YAxis domain={[30, 80]} tick={{ fontFamily: "'Caveat',cursive", fill: "#888", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontFamily: "'Caveat',cursive", color: "#888", fontSize: "1rem" }} />
              <Bar dataKey="none" name="None" fill="#6b7280" radius={[4, 4, 0, 0]} />
              <Bar dataKey="llm" name="LLM-written" fill="#d97706" radius={[4, 4, 0, 0]} />
              <Bar dataKey="human" name="Human-written" fill="#4ade80" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Insights */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1rem", justifyContent: "center" }}>
        {[
          { text: data.insight1 as string, color: "#6b7280", border: "#333" },
          { text: data.insight2 as string, color: "#aaa", border: AMBER + "44" },
          { text: data.insight3 as string, color: RED, border: RED + "44" },
        ].map((item, i) => (
          <div key={i} style={{ padding: "1rem 1.2rem", border: `1px solid ${item.border}`, borderRadius: "6px", background: `${item.border}11` }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.15rem", color: item.color, lineHeight: 1.6, whiteSpace: "pre-line" }}>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SLIDE 15: MD FILES ──────────────────────────────────────────────────────
export function MdFilesSlide() {
  return (
    <div style={{ display: "flex", height: "100%", padding: "2.5rem 3.5rem", gap: "3rem", alignItems: "center" }}>
      {/* File tree */}
      <div style={{ flex: 1 }}>
        <Pill text="For technical minds" color="amber" />
        <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "2rem", color: "#fff", margin: "1rem 0" }}>Context that travels with your code</h2>
        <div style={{ background: "#0a0a0a", border: "1px solid #333", borderRadius: "8px", padding: "1.5rem", fontFamily: "'Fira Code','Courier New',monospace", fontSize: "0.9rem", lineHeight: 2 }}>
          <p style={{ color: "#aaa" }}>your-project/</p>
          <p style={{ color: "#aaa", paddingLeft: "1.5rem" }}>├── .claude/</p>
          <p style={{ paddingLeft: "3rem" }}><span style={{ color: GREEN }}>CLAUDE.md</span><span style={{ color: "#555" }}>  # Main instructions</span></p>
          <p style={{ color: "#aaa", paddingLeft: "3rem" }}>└── rules/</p>
          <p style={{ paddingLeft: "4.5rem" }}><span style={{ color: BLUE }}>code-style.md</span><span style={{ color: "#555" }}>  # Style guide</span></p>
          <p style={{ paddingLeft: "4.5rem" }}><span style={{ color: AMBER }}>testing.md</span><span style={{ color: "#555" }}>  # Test conventions</span></p>
          <p style={{ paddingLeft: "4.5rem" }}><span style={{ color: RED }}>security.md</span><span style={{ color: "#555" }}>  # Never do this</span></p>
        </div>
      </div>

      {/* SKILL.md + Claude app */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        <div style={{ padding: "1.5rem", border: `1px solid ${RED}44`, borderRadius: "8px", background: "#1a0808" }}>
          <Pill text="SKILL.md" />
          <div style={{ background: "#0a0a0a", border: "1px solid #222", borderRadius: "6px", padding: "1rem", marginTop: "0.8rem", fontFamily: "'Fira Code',monospace", fontSize: "0.78rem", lineHeight: 1.8 }}>
            <p style={{ color: MUTED }}>---</p>
            <p><span style={{ color: BLUE }}>name</span>: <span style={{ color: GREEN }}>write-e2e</span></p>
            <p><span style={{ color: BLUE }}>description</span>: <span style={{ color: "#aaa" }}>Write happy path E2E test</span></p>
            <p style={{ color: MUTED }}>---</p>
            <p style={{ color: "#aaa" }}>Fix GitHub issue $ARGUMENTS...</p>
          </div>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.1rem", color: "#888", marginTop: "0.8rem" }}>
            Then type: <span style={{ color: GREEN }}>/write-e2e ISS-426</span>
          </p>
        </div>
        <div style={{ padding: "1.5rem", border: `1px solid ${GREEN}44`, borderRadius: "8px", background: "#0a1a10" }}>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", fontWeight: 600, color: GREEN, marginBottom: "0.5rem" }}>Not just for developers</p>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.15rem", color: "#aaa", lineHeight: 1.6 }}>
            In Claude.ai → Skills: write a client proposal, draft in your brand voice, summarise a meeting your way. Build once. Everyone benefits.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 16: MY ADVICE #1 ───────────────────────────────────────────────────
export function MyAdvice1Slide({ data }: { data: Record<string, unknown> }) {
  const include = data.include as string[];
  return (
    <div style={{ display: "flex", height: "100%", padding: "3rem 6rem", gap: "4rem", alignItems: "center" }}>
      <div style={{ flex: 1.2 }}>
        <Pill text={`My Advice ${data.num as string}`} color="green" />
        <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 700, color: "#fff", margin: "1.5rem 0 0.5rem" }}>
          {data.big as string}
        </h2>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "2.5rem", fontWeight: 700, color: data.punchColor as string, marginBottom: "1.5rem" }}>
          {data.punch as string}
        </p>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", color: MUTED, whiteSpace: "pre-line" }}>{data.sub as string}</p>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.1rem", color: GREEN, marginBottom: "0.5rem" }}>INCLUDE ↓</p>
        {include.map(item => (
          <div key={item} style={{ padding: "0.8rem 1rem", border: "1px solid #333", borderRadius: "6px", background: "#111" }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#ccc" }}>→ {item}</p>
          </div>
        ))}
        <div style={{ padding: "0.8rem 1rem", border: `1px solid ${RED}44`, borderRadius: "6px", background: "#1a0808", marginTop: "0.5rem" }}>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.1rem", color: RED }}>SKIP: {data.skip as string}</p>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 17: MY ADVICE #2 ───────────────────────────────────────────────────
export function MyAdvice2Slide({ data }: { data: Record<string, unknown> }) {
  const triggers = data.triggers as string[];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", height: "100%", padding: "3rem 6rem", gap: "1.5rem" }}>
      <Pill text={`My Advice ${data.num as string}`} color="amber" />
      <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: data.punchColor as string, lineHeight: 1.2 }}>
        {data.big as string}
      </h2>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.5rem", color: "#aaa" }}>{data.sub as string}</p>
      <div style={{ width: "120px", height: "2px", background: "#333" }} />
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: AMBER }}>Update when:</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", width: "100%" }}>
        {triggers.map(t => (
          <div key={t} style={{ padding: "0.8rem 1.2rem", border: `1px solid ${AMBER}44`, borderRadius: "6px", background: "#2b1f0a" }}>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#ccc" }}>→ {t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SLIDE 19: THREE PERMANENTS ───────────────────────────────────────────────
export function ThreePermanentsSlide({ data }: { data: Record<string, unknown> }) {
  type Item = { num: string; title: string; body: string; color: string };
  const items = data.items as Item[];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "2.5rem 3.5rem", gap: "1rem" }}>
      {items.map(item => (
        <div key={item.num} style={{
          flex: 1, display: "flex", gap: "1.5rem", alignItems: "center",
          padding: "1.5rem", border: `1px solid ${item.color}44`,
          borderRadius: "8px", background: `${item.color}06`,
        }}>
          <div style={{ width: "50px", height: "50px", flexShrink: 0, borderRadius: "50%", background: item.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", fontWeight: 700, color: "#000" }}>{item.num}</span>
          </div>
          <div>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.6rem", fontWeight: 700, color: item.color }}>{item.title}</p>
            <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#aaa", lineHeight: 1.5 }}>{item.body}</p>
          </div>
        </div>
      ))}
      <div style={{ padding: "1rem 1.5rem", background: GREEN + "15", borderRadius: "6px", textAlign: "center" }}>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: GREEN, fontWeight: 600 }}>
          AI will not replace you. Someone using AI better than you will.
        </p>
      </div>
    </div>
  );
}

// ─── SLIDE 20: MODEL REVIEWING MODEL ─────────────────────────────────────────
export function ModelReviewSlide() {
  return (
    <div style={{ display: "flex", height: "100%", padding: "3rem 4rem", gap: "3rem", alignItems: "center" }}>
      <div style={{ flex: 1 }}>
        <Pill text="How professionals do it" color="blue" />
        <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "2.5rem", fontWeight: 700, color: "#fff", margin: "1rem 0" }}>
          Let one model review another.
        </h2>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.3rem", color: "#aaa", lineHeight: 1.7, marginBottom: "1.5rem" }}>
          Not two subscriptions. Not two accounts.<br />
          One conversation, two models.
        </p>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#ccc", lineHeight: 1.7 }}>
          In Claude, you can switch between Opus, Sonnet, and Haiku in the same session. Draft with one, review with another. Each model has different training, different blind spots.
        </p>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: GREEN, marginTop: "1rem", fontStyle: "italic" }}>
          Same principle as code review — a second pair of eyes catches what the first one missed.
        </p>
      </div>
      {/* Visual */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem" }}>
        {[
          { model: "Sonnet 4.5", role: "Drafts the output", color: GREEN, arrow: true },
          { model: "Opus 4.6", role: "Reviews the draft", color: BLUE, arrow: false },
        ].map((m, i) => (
          <div key={m.model}>
            <div style={{
              padding: "1.5rem 2rem", border: `1px solid ${m.color}66`, borderRadius: "8px",
              background: `${m.color}10`, textAlign: "center", minWidth: "280px",
            }}>
              <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.5rem", fontWeight: 700, color: m.color }}>{m.model}</p>
              <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#aaa" }}>{m.role}</p>
            </div>
            {m.arrow && <div style={{ textAlign: "center", fontSize: "1.5rem", color: "#555", padding: "0.3rem 0" }}>↓</div>}
          </div>
        ))}
        <div style={{ padding: "1rem 1.5rem", background: "#111", border: "1px solid #333", borderRadius: "8px", textAlign: "center" }}>
          <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.2rem", color: "#fff" }}>Higher accuracy. Zero extra cost.</p>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 21: PATIENCE WARNING ───────────────────────────────────────────────
export function PatienceSlide() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", height: "100%", padding: "3rem 7rem", gap: "1.5rem" }}>
      <Pill text="A real warning" />
      <h2 style={{ fontFamily: "'Caveat',cursive", fontSize: "3rem", fontWeight: 700, color: RED, lineHeight: 1.2 }}>
        AI is making us shallower.
      </h2>
      <div style={{ width: "120px", height: "2px", background: "#333" }} />
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.6rem", color: "#ccc", lineHeight: 1.7, maxWidth: "700px" }}>
        We ask AI to summarise instead of reading. We accept the first answer instead of pushing back. We stop going deep.
      </p>
      <div style={{ padding: "1.2rem 1.5rem", border: `1px solid ${AMBER}44`, borderRadius: "8px", background: "#2b1f0a", maxWidth: "700px" }}>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.35rem", color: AMBER, lineHeight: 1.6 }}>
          "The person who reads fully, understands the nuance, and then asks AI the right follow-up — will always outperform the one who just pastes a link and says 'summarise this'."
        </p>
      </div>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.4rem", color: "#fff", fontWeight: 600 }}>
        AI amplifies thinking. If you stop thinking deeply, AI amplifies shallow thinking.
      </p>
    </div>
  );
}

// ─── SLIDE 22: CLOSE ─────────────────────────────────────────────────────────
export function CloseSlide() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", height: "100%", padding: "3rem 6rem", gap: "1.5rem" }}>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 700, color: "#fff" }}>AI will not replace you.</p>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 700, color: GREEN }}>Someone using AI better than you will.</p>
      <div style={{ width: "300px", height: "2px", background: "#333", margin: "0.5rem 0" }} />
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1.6rem", color: MUTED, lineHeight: 1.6 }}>
        You just spent an hour making sure<br />that someone is you.
      </p>
      <div style={{ padding: "1.5rem 2rem", background: GREEN, borderRadius: "8px", marginTop: "1rem" }}>
        <p style={{ fontFamily: "'Caveat',cursive", fontSize: "2rem", fontWeight: 700, color: "#000", textAlign: "center" }}>
          "AI is not your advantage.<br />How you use it is."
        </p>
      </div>
      <p style={{ fontFamily: "'Caveat',cursive", fontSize: "1rem", color: "#444", marginTop: "1rem" }}>
        Basheer Badaha · Head of QA / Engineering Leader · Foras.ps · April 11, 2026
      </p>
    </div>
  );
}
