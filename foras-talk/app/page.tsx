"use client";

import { useState, useEffect, useCallback } from "react";
import { slides } from "./slides-data";
import {
  TitleSlide, StatementSlide, GapSlide, LabelSlide, ThreeShiftsSlide,
  VibeCodingSlide, ArabicAdviceSlide, BridgeSlide, PromptTechniquesSlide,
  ContextIngredientsSlide, ContextWindowSlide, ChartSlide, MdFilesSlide,
  MyAdvice1Slide, MyAdvice2Slide, ThreePermanentsSlide, ModelReviewSlide,
  PatienceSlide, CloseSlide,
} from "./slide-components";

const TOTAL = slides.length;
type SlideRecord = Record<string, unknown>;

function renderSlide(slide: typeof slides[0]) {
  const d = slide as SlideRecord;
  switch (slide.type) {
    case "title": return <TitleSlide data={d} />;
    case "statement": return <StatementSlide data={d} />;
    case "gap": return <GapSlide data={d} />;
    case "label": return <LabelSlide data={d} />;
    case "three-shifts": return <ThreeShiftsSlide data={d} />;
    case "vibe-coding": return <VibeCodingSlide />;
    case "advice-arabic": return <ArabicAdviceSlide data={d} />;
    case "bridge": return <BridgeSlide data={d} />;
    case "prompt-techniques": return <PromptTechniquesSlide data={d} />;
    case "context-ingredients": return <ContextIngredientsSlide data={d} />;
    case "context-window": return <ContextWindowSlide />;
    case "chart": return <ChartSlide data={d} />;
    case "md-files": return <MdFilesSlide />;
    case "my-advice": return <MyAdvice1Slide data={d} />;
    case "my-advice-2": return <MyAdvice2Slide data={d} />;
    case "three-permanents": return <ThreePermanentsSlide data={d} />;
    case "model-review": return <ModelReviewSlide />;
    case "patience": return <PatienceSlide />;
    case "close": return <CloseSlide />;
    default: return <div style={{ color: "#fff", padding: "4rem", fontFamily: "Caveat,cursive", fontSize: "2rem" }}>Slide {slide.id}</div>;
  }
}

export default function Presentation() {
  const [current, setCurrent] = useState(0);
  const [showHelp, setShowHelp] = useState(true);

  const go = useCallback((dir: number) => {
    setCurrent(c => Math.max(0, Math.min(TOTAL - 1, c + dir)));
    setShowHelp(false);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (["ArrowRight","ArrowDown"," "].includes(e.key)) go(1);
      if (["ArrowLeft","ArrowUp"].includes(e.key)) go(-1);
      if (e.key === "Home") setCurrent(0);
      if (e.key === "End") setCurrent(TOTAL - 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go]);

  const slide = slides[current];
  const progress = ((current + 1) / TOTAL) * 100;

  return (
    <div
      style={{ width: "100vw", height: "100vh", background: "#0a0a0a", position: "relative", overflow: "hidden", cursor: "default" }}
      onClick={() => go(1)}
    >
      <div style={{ width: "100%", height: "100%" }}>{renderSlide(slide)}</div>

      {/* Progress bar */}
      <div style={{ position: "fixed", bottom: 0, left: 0, width: `${progress}%`, height: "3px", background: "#4ade80", transition: "width 0.3s ease", zIndex: 100 }} />

      {/* Slide number */}
      <div style={{ position: "fixed", bottom: "1.2rem", right: "1.5rem", fontFamily: "'Inter',sans-serif", fontSize: "0.7rem", color: "#333", zIndex: 100 }}>
        {current + 1} / {TOTAL}
      </div>

      {showHelp && (
        <div style={{ position: "fixed", bottom: "1.2rem", left: "50%", transform: "translateX(-50%)", fontFamily: "'Inter',sans-serif", fontSize: "0.65rem", color: "#333", zIndex: 100, letterSpacing: "0.08em" }}>
          CLICK · ARROW KEYS · SPACE
        </div>
      )}

      {/* Left click zone for going back */}
      <div
        style={{ position: "fixed", left: 0, top: 0, width: "15%", height: "100%", zIndex: 50, cursor: "w-resize" }}
        onClick={e => { e.stopPropagation(); go(-1); }}
      />
    </div>
  );
}
