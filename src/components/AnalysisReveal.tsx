import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Eye, Orbit, RotateCw, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AnalysisResult } from "@/types/emotions";
import { HIDDEN_EMOTIONS, SUPPRESSED_EMOTIONS, SURFACE_EMOTIONS } from "@/types/emotions";

interface AnalysisRevealProps {
  analysisResult: AnalysisResult;
  onOpenFullReading: () => void;
}

type EmotionOption = Array<{ key: keyof AnalysisResult; label: string }>;

export interface RevealLayer {
  name: "Spoken" | "Felt" | "Unsaid";
  note: string;
  signal: string;
  score: number;
  copy: string;
  icon: typeof Eye;
}

const strongestSignal = (emotions: EmotionOption, result: AnalysisResult) =>
  emotions.reduce(
    (strongest, emotion) => {
      const score = Math.max(0, Math.min(100, Number(result[emotion.key]) || 0));
      return score > strongest.score ? { name: emotion.label, score } : strongest;
    },
    { name: "No clear signal", score: 0 },
  );

const shortInsight = (insight: string | undefined) => {
  const cleanInsight = insight?.trim();
  if (!cleanInsight) {
    return "A possible reading of this moment, held lightly. Your own sense of it matters most.";
  }
  if (cleanInsight.length <= 240) return cleanInsight;
  return `${cleanInsight.slice(0, 237).trimEnd()}…`;
};

export const buildRevealLayers = (analysisResult: AnalysisResult): RevealLayer[] => {
  const spoken = strongestSignal(SURFACE_EMOTIONS, analysisResult);
  const felt = strongestSignal(HIDDEN_EMOTIONS, analysisResult);
  const unsaid = strongestSignal(SUPPRESSED_EMOTIONS, analysisResult);

  return [
    {
      name: "Spoken",
      note: "What reached the surface",
      signal: spoken.name,
      score: spoken.score,
      copy: `The strongest visible signal in this moment was ${spoken.name.toLowerCase()} — a cue to notice, not a conclusion.`,
      icon: Eye,
    },
    {
      name: "Felt",
      note: "What moved underneath",
      signal: felt.name,
      score: felt.score,
      copy: `Beneath the spoken layer, ${felt.name.toLowerCase()} registered as the strongest undercurrent in this reading.`,
      icon: Orbit,
    },
    {
      name: "Unsaid",
      note: "What may have stayed held",
      signal: unsaid.name,
      score: unsaid.score,
      copy: shortInsight(analysisResult.deepInsight),
      icon: Sparkles,
    },
  ];
};

const AnalysisReveal = ({ analysisResult, onOpenFullReading }: AnalysisRevealProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  const layers = useMemo(() => buildRevealLayers(analysisResult), [analysisResult]);

  const activeLayer = layers[activeStep];

  useEffect(() => {
    if (!isRevealed) {
      setVisibleCharacters(0);
      return;
    }

    setVisibleCharacters(0);
    if (prefersReducedMotion) {
      setVisibleCharacters(activeLayer.copy.length);
      return;
    }

    let count = 0;
    const timer = window.setInterval(() => {
      count = Math.min(count + 1, activeLayer.copy.length);
      setVisibleCharacters(count);
      if (count >= activeLayer.copy.length) window.clearInterval(timer);
    }, 11);

    return () => window.clearInterval(timer);
  }, [activeLayer.copy, isRevealed, prefersReducedMotion]);

  const isCopyComplete = visibleCharacters >= activeLayer.copy.length;
  const ActiveIcon = activeLayer.icon;

  const handleCardAction = () => {
    if (!isRevealed) {
      setIsRevealed(true);
      return;
    }
    if (!isCopyComplete) return;
    if (activeStep < layers.length - 1) {
      setActiveStep((step) => step + 1);
      setIsRevealed(true);
      return;
    }
    onOpenFullReading();
  };

  return (
    <section className="relative mx-auto w-full max-w-4xl pt-5 pb-24 sm:py-8" aria-labelledby="analysis-reveal-title">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
        className="mb-6 text-center sm:mb-8"
      >
        <p className="eyebrow mb-3">Chapter II · The Reading</p>
        <h2 id="analysis-reveal-title" className="editorial-heading text-3xl text-foreground sm:text-4xl">
          Three layers, <span className="editorial-italic text-gold">turned by hand.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm font-light leading-relaxed text-muted-foreground">
          A quiet reveal of the signals in this moment. Take what resonates; leave the rest.
        </p>
      </motion.header>

      <div className="mx-auto w-[calc(100%-2rem)] max-w-xl">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="eyebrow" aria-live="polite">
            0{activeStep + 1} <span className="text-border">/</span> 0{layers.length} · {activeLayer.name}
          </p>
          <div className="flex items-center gap-1.5" role="img" aria-label={`Card ${activeStep + 1} of ${layers.length}`}>
            {layers.map((layer, index) => (
              <span
                key={layer.name}
                className={`h-px w-8 transition-colors duration-500 ${index <= activeStep ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
        </div>

        <div className="relative [perspective:1200px]">
          {activeStep === 2 && isRevealed && !prefersReducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
              <motion.span className="absolute left-[8%] top-[13%] h-1.5 w-1.5 rounded-full bg-primary/80" animate={{ opacity: [0, 1, 0], y: [8, -8, -18] }} transition={{ duration: 3.1, repeat: Infinity, delay: 0.2 }} />
              <motion.span className="absolute left-[23%] top-[78%] h-1 w-1 rounded-full bg-foreground/70" animate={{ opacity: [0, 0.9, 0], y: [7, -8, -16] }} transition={{ duration: 3.6, repeat: Infinity, delay: 0.8 }} />
              <motion.span className="absolute right-[12%] top-[20%] h-1.5 w-1.5 rounded-full bg-primary/70" animate={{ opacity: [0, 1, 0], y: [8, -7, -17] }} transition={{ duration: 3.4, repeat: Infinity, delay: 1.1 }} />
              <motion.span className="absolute right-[27%] top-[82%] h-1 w-1 rounded-full bg-foreground/60" animate={{ opacity: [0, 0.8, 0], y: [6, -8, -15] }} transition={{ duration: 3.8, repeat: Infinity, delay: 1.6 }} />
              <motion.span className="absolute left-[48%] top-[8%] h-1 w-1 rounded-full bg-primary/60" animate={{ opacity: [0, 1, 0], y: [8, -7, -16] }} transition={{ duration: 3.3, repeat: Infinity, delay: 0.5 }} />
              <motion.span className="absolute left-[59%] top-[88%] h-1.5 w-1.5 rounded-full bg-primary/70" animate={{ opacity: [0, 0.9, 0], y: [7, -9, -18] }} transition={{ duration: 4, repeat: Infinity, delay: 1.3 }} />
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeStep}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: activeStep === 1 ? -120 : activeStep === 2 ? 120 : -12, rotateZ: activeStep === 2 ? 2 : -1, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, rotateY: 0, rotateZ: 0, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 75, y: -8, scale: 0.97 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 min-h-[25rem] overflow-visible border border-primary/35 bg-card/95 p-6 sm:min-h-[24rem] sm:p-8"
              style={{ transformStyle: "preserve-3d" }}
            >
              {activeStep === 1 && isRevealed && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[6%] -right-[6%] top-[42%] z-0 h-28 rounded-[50%] border border-primary/45 sm:-left-[12%] sm:-right-[12%]"
                  initial={{ opacity: 0, scale: 0.75, rotateX: 60, rotateZ: -18 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 60, rotateZ: 342 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 18, repeat: prefersReducedMotion ? 0 : Infinity, ease: "linear" }}
                >
                  <span className="absolute inset-x-5 -inset-y-2 rounded-[50%] border border-primary/20" />
                  <motion.span
                    className="absolute right-[8%] top-[12%] h-2 w-2 rounded-full bg-primary"
                    animate={prefersReducedMotion ? undefined : { scale: [1, 1.4, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              )}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-primary/50" />
              <div className="relative z-10 flex min-h-[22rem] flex-col sm:min-h-[22rem]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">A signal to consider</p>
                    <p className="mt-1 text-xs text-muted-foreground">Model estimate · {activeLayer.score}%</p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary/35 text-primary">
                    <ActiveIcon className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
                  </div>
                </div>

                <div className="my-auto py-8">
                  <p className="eyebrow mb-3">{activeLayer.note}</p>
                  <h3 className="editorial-heading max-w-full break-words text-4xl leading-tight text-gold sm:text-5xl">
                    {activeLayer.signal}
                  </h3>
                  <div className="mt-5 h-px w-full bg-border">
                    <motion.div
                      className="h-px bg-primary/80"
                      initial={{ width: "0%" }}
                      animate={{ width: `${activeLayer.score}%` }}
                      transition={{ duration: prefersReducedMotion ? 0 : 1.1, delay: prefersReducedMotion ? 0 : 0.2, ease: [0.25, 1, 0.5, 1] }}
                    />
                  </div>
                  <p className="mt-5 min-h-[5.5rem] text-base font-light leading-relaxed text-foreground/90 sm:text-lg" aria-label={activeLayer.copy}>
                    <span className="reading-type-glow text-gold">{activeLayer.copy.slice(0, visibleCharacters)}</span>
                    {isRevealed && !isCopyComplete && <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-px animate-pulse bg-primary align-middle" />}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-4">
                  <span className="eyebrow text-[0.6rem]">{activeLayer.name}</span>
                  <span className="text-[0.65rem] font-light text-muted-foreground">A reading, not a verdict</span>
                </div>
              </div>

              <AnimatePresence>
                {!isRevealed && (
                  <motion.div
                    key="sealed-card"
                    initial={{ opacity: 1, rotateY: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -165 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 z-20"
                    style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                  >
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleCardAction}
                      aria-label={`Turn the card to reveal ${activeLayer.name}`}
                      className="h-full w-full flex-col justify-between rounded-none border-0 bg-card px-6 py-7 text-foreground hover:bg-card sm:px-8 sm:py-8"
                    >
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="eyebrow">Reading card · 0{activeStep + 1}</span>
                        <span className="eyebrow">Subtle Sense</span>
                      </span>
                      <span className="flex flex-col items-center">
                        <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-primary/45">
                          <span className="absolute inset-2 rounded-full border border-primary/25" />
                          <span className="editorial-heading text-5xl text-gold">{["I", "II", "III"][activeStep]}</span>
                        </span>
                        <span className="mt-7 block text-center">
                          <span className="editorial-heading block text-2xl">{activeLayer.name}</span>
                          <span className="mt-2 block text-sm font-light text-muted-foreground">{activeLayer.note}</span>
                        </span>
                      </span>
                      <span className="eyebrow flex items-center gap-2 text-primary">
                        <RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Turn to reveal
                      </span>
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex min-h-12 items-center justify-center">
          {isRevealed && (
            <Button
              type="button"
              onClick={handleCardAction}
              disabled={!isCopyComplete}
              className="group min-w-52 gap-3"
              aria-busy={!isCopyComplete}
            >
              {isCopyComplete
                ? activeStep < layers.length - 1
                  ? `Reverse card · ${layers[activeStep + 1].name}`
                  : "Open the full reading"
                : "The words are arriving…"}
              {isCopyComplete && activeStep === layers.length - 1 ? (
                <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              )}
            </Button>
          )}
        </div>

        <p className="mt-2 text-center text-xs font-light leading-relaxed text-muted-foreground">
          These are model signals from one capture; only you can say what feels true.
        </p>
      </div>
    </section>
  );
};

export default AnalysisReveal;