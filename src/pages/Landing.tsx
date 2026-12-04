import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Brain, Shield, Zap, Users, BarChart3, History, LogOut, Linkedin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AnimatedBackground from "@/components/AnimatedBackground";
import RealAnalysisDashboard from "@/components/RealAnalysisDashboard";
import AnalysisReveal from "@/components/AnalysisReveal";
import ShareResults from "@/components/ShareResults";
import ThemePickerButton from "@/components/ThemePickerButton";
import MindToolsSection from "@/components/landing/MindToolsSection";
import MobileLanding from "@/components/landing/MobileLanding";
import FaqSection from "@/components/landing/FaqSection";
import ValidationSection from "@/components/landing/ValidationSection";
import logoUrl from "@/assets/subtle-sense-logo.png";



const TransparencySection = lazy(() => import("@/components/landing/TransparencySection"));
const RealWorldUseCases = lazy(() => import("@/components/landing/RealWorldUseCases"));
const SampleReadings = lazy(() => import("@/components/landing/SampleReadings"));
const SocialProof = lazy(() => import("@/components/landing/SocialProof"));
const FounderNote = lazy(() => import("@/components/landing/FounderNote"));
const LiveCounter = lazy(() => import("@/components/landing/LiveCounter"));
import { supabase } from "@/integrations/supabase/client";
import type { AnalysisResult } from "@/types/emotions";
import type { User } from "@supabase/supabase-js";
import Seo from "@/components/Seo";

const MediaUploadZone = lazy(() => import("@/components/MediaUploadZone"));
const ExitPoll = lazy(() => import("@/components/ExitPoll"));

const AnalyzerFallback = () => (
  <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-8 min-h-[320px] flex items-center justify-center text-center">
    <div>
      <p className="font-display text-lg font-bold text-foreground mb-2">Preparing the live analyzer…</p>
      <p className="text-sm text-muted-foreground">Camera, audio, and AI tools are loading safely.</p>
    </div>
  </div>
);

const Landing = () => {
  const navigate = useNavigate();
  const [isMounted, setIsMounted] = useState(false);
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showFullReading, setShowFullReading] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user ?? null);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setCurrentUser(session?.user ?? null);
    });
  }, []);

  const featureToneClasses = {
    primary: { badge: "bg-primary/15", icon: "text-primary" },
    accent: { badge: "bg-accent/15", icon: "text-accent" },
  } as const;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setIsAnalyzed(false);
    setAnalysisResult(null);
    setShowFullReading(false);
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setIsAnalyzed(true);
    setIsAnalyzing(false);
    setShowFullReading(false);
  };

  const handleAnalysisError = () => {
    setIsAnalyzing(false);
  };

  const features = [
    {
      icon: Brain,
      title: "Deep AI Detection",
      description: "Detects hidden & suppressed emotions beyond the surface using advanced AI",
      tone: "primary" as const,
    },
    {
      icon: Zap,
      title: "Instant Insights",
      description: "Get personalized suggestions within seconds addressing what you're truly feeling",
      tone: "accent" as const,
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Encrypted in transit, analyzed in real time, and immediately discarded — never stored or used for training",
      tone: "primary" as const,
    },
    {
      icon: Users,
      title: "For Everyone",
      description: "Anyone seeking emotional awareness can benefit from deep analysis",
      tone: "accent" as const,
    }
  ];

  const stats = [
    { value: "20", label: "Emotions Detected" },
    { value: "89%", label: "Peak Accuracy" },
    { value: "<8s", label: "Response time" },
    { value: "Deep", label: "AI Analysis" }
  ];

  const scrollToTry = () => {
    if (typeof document === "undefined") return;
    document.getElementById("try-it-out")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden sm:overflow-hidden">
      <Seo title={"Subtle Sense — 60-Second AI Emotion & Micro-Expression Detector"} description={"Discover your spoken, felt, and suppressed emotions in 60 seconds using AI webcam and voice tone analysis. Free, private, no signup required."} path="/" />
      <AnimatedBackground />
      
      <MobileLanding />

      <div className="relative z-10 hidden sm:block">
        {/* ============ HEADER ============ */}
        <header className="container mx-auto px-8 lg:px-12 pt-8 pb-6 border-b border-border/60">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={logoUrl}
                alt="Subtle Sense"
                className="w-10 h-10 object-contain"
                style={{ filter: "drop-shadow(0 0 12px hsl(var(--primary) / 0.35))" }}
              />
              <span className="editorial-heading text-xl tracking-[0.32em] uppercase text-foreground">
                Subtle&nbsp;Sense
              </span>
            </div>

            <div className="hidden md:flex items-center gap-10">
              <a href="#philosophy" onClick={(e) => { e.preventDefault(); navigate("/philosophy"); }} className="nav-link">Philosophy</a>
              <a href="#features" className="nav-link">The Method</a>
              <a href="#samples" className="nav-link">Readings</a>
              <a href="#try-it-out" className="nav-link">Analysis</a>
              <button onClick={() => navigate("/pricing")} className="nav-link">Pricing</button>
            </div>

            <div className="flex items-center gap-4">
              {currentUser ? (
                <>
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="nav-link hidden lg:inline-flex items-center gap-2"
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    Mood Board
                  </button>
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="nav-link hidden lg:inline-flex items-center gap-2"
                  >
                    <History className="w-3.5 h-3.5" />
                    History
                  </button>
                  <button
                    onClick={async () => {
                      await supabase.auth.signOut();
                      setCurrentUser(null);
                    }}
                    className="nav-link inline-flex items-center gap-2"
                    title="Sign out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : null}
              <ThemePickerButton />
              <button onClick={scrollToTry} className="btn-editorial-ghost">
                Begin
              </button>
            </div>
          </nav>
        </header>

        {/* ============ HERO ============ */}
        <section className="container mx-auto px-8 lg:px-12 pt-20 pb-32">
          <div className="max-w-5xl mx-auto text-center">

            <p className="eyebrow mb-8 animate-reveal">
              <span className="text-gold animate-shimmer">Founding Members</span>
              <span className="mx-3 text-border">·</span>
              First 500 receive lifetime 50% off
            </p>

            <h1 className="editorial-heading text-[3.5rem] md:text-[5.25rem] lg:text-[6.5rem] leading-[0.98] mb-10 animate-rise-in">
              For the ones who over-explain
              <br />
              <span className="editorial-italic text-gold animate-shimmer inline-block mt-2 text-[1.02em]">
                and under-feel.
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed mb-4 font-light"
            >
              A sixty-second reading of what you didn&rsquo;t say. Subtle Sense observes
              micro-expression, cadence and tone &mdash; and returns a quiet, considered
              account of the emotions you seldom name aloud.
            </motion.p>

            <p className="eyebrow text-gold animate-shimmer mb-12">
              Understand · Empathize · Elevate
            </p>

            <ValidationSection />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.75, ease: [0.25, 1, 0.5, 1] }}
              className="mt-12 flex items-center justify-center gap-4"
            >
              <button onClick={scrollToTry} className="btn-editorial">
                Start Analysis
              </button>
              <button onClick={() => navigate("/pricing")} className="btn-editorial-ghost">
                See Membership
              </button>
            </motion.div>

            {/* Gold hairline */}
            <div className="mt-24 gold-hairline" />

            {/* Editorial index strip */}
            <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.9 + i * 0.12, ease: [0.25, 1, 0.5, 1] }}
                  className="text-center md:text-left"
                >
                  <p className="editorial-heading text-4xl md:text-5xl text-gold">
                    {stat.value}
                  </p>
                  <p className="eyebrow mt-3">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ============ THE METHOD ============ */}
        <section id="features" className="container mx-auto px-8 lg:px-12 py-28 border-t border-border/60">
          <div className="grid lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-6">Chapter I &mdash; The Method</p>
              <h2 className="editorial-heading text-4xl md:text-5xl leading-tight">
                A quiet observation, <br />
                <span className="editorial-italic">rendered with precision.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                Every session is composed of four disciplined passes &mdash; each attending
                to a different layer of expression. The result is not a verdict, but a
                mirror; a careful account of what was there to be seen.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-border/60">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-8 lg:p-10 border-b border-border/60 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0 animate-editorial-in"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <p className="eyebrow mb-6">№ {String(index + 1).padStart(2, "0")}</p>
                <feature.icon className="w-5 h-5 text-primary mb-8" strokeWidth={1.25} />
                <h3 className="editorial-heading text-2xl mb-4 text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ ANALYSIS ============ */}
        <div id="try-it-out" style={{ scrollMarginTop: 80 }}>
          <section className="container mx-auto px-8 lg:px-12 py-28 border-t border-border/60">
            <div className="grid lg:grid-cols-12 gap-12 mb-16">
              <div className="lg:col-span-5">
                <p className="eyebrow mb-6">Chapter II &mdash; The Session</p>
                <h2 className="editorial-heading text-4xl md:text-5xl leading-tight">
                  Begin your <br />
                  <span className="editorial-italic">private analysis.</span>
                </h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 flex items-end">
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                  Speak, look, or upload a short clip. The reading returns in moments and
                  is yours alone &mdash; analysed over an encrypted connection, then discarded. Nothing is stored without consent.
                </p>
              </div>
            </div>

            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Suspense fallback={<AnalyzerFallback />}>
                  {isMounted ? (
                    <MediaUploadZone
                      onStartAnalysis={handleStartAnalysis}
                      onAnalysisComplete={handleAnalysisComplete}
                      onAnalysisError={handleAnalysisError}
                      isAnalyzing={isAnalyzing}
                    />
                  ) : (
                    <AnalyzerFallback />
                  )}
                </Suspense>

                {isAnalyzing && (
                  <div className="border border-border/60 p-6 animate-editorial-in">
                    <div className="flex items-center justify-between mb-4">
                      <p className="eyebrow">In session</p>
                      <p className="eyebrow text-primary">Observing</p>
                    </div>
                    <h4 className="editorial-heading text-xl text-foreground mb-1">
                      Reading composition&hellip;
                    </h4>
                    <p className="text-sm text-muted-foreground font-light mb-5">
                      Attending to micro-expression, cadence, and tone.
                    </p>
                    <div className="h-px bg-border relative overflow-hidden">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-primary"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 8, ease: [0.25, 1, 0.5, 1] }}
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 border-t border-border/60">
                  {[
                    { label: "Detection", value: "20" },
                    { label: "Method", value: "Multi-pass" },
                    { label: "Reads", value: "Suppressed" },
                  ].map((stat, i) => (
                    <div
                      key={stat.label}
                      className={`p-5 ${i < 2 ? "border-r border-border/60" : ""}`}
                    >
                      <p className="editorial-heading text-2xl text-foreground">{stat.value}</p>
                      <p className="eyebrow mt-2">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {isAnalyzed && analysisResult && !showFullReading ? (
                <AnalysisReveal analysisResult={analysisResult} onOpenFullReading={() => setShowFullReading(true)} />
              ) : (
                isAnalyzed ? (
                  <RealAnalysisDashboard isAnalyzed={isAnalyzed} analysisResult={analysisResult} />
                ) : <aside className="hidden lg:flex flex-col justify-between border border-border/50 bg-transparent backdrop-blur-[2px] p-8 animate-editorial-in">
                  <div>
                    <p className="eyebrow mb-6">Chapter II · ii — The Reading</p>
                    <h3 className="editorial-heading text-3xl leading-tight text-foreground">
                      What the session <span className="editorial-italic text-gold">attends to.</span>
                    </h3>
                    <p className="text-sm text-muted-foreground font-light mt-4 leading-relaxed">
                      Three quiet layers. Each returned as a composed reading — never a verdict.
                    </p>
                  </div>

                  <div className="mt-10 space-y-5">
                    {[
                      { n: "I", t: "Spoken", d: "What you present — cadence, tone, phrasing." },
                      { n: "II", t: "Felt", d: "The undercurrent — micro-expression, hesitation, pace." },
                      { n: "III", t: "Unsaid", d: "What the composition seldom names aloud." },
                    ].map((r) => (
                      <div key={r.t} className="flex gap-5 pt-5 border-t border-border/40">
                        <span className="eyebrow text-gold w-8 flex-shrink-0">{r.n}</span>
                        <div className="flex-1">
                          <p className="editorial-heading text-lg text-foreground leading-tight">{r.t}</p>
                          <p className="text-xs text-muted-foreground font-light mt-1.5 leading-relaxed">{r.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="gold-hairline mt-10 mb-5" />
                  <p className="eyebrow text-muted-foreground">
                    Private by design · Encrypted, then discarded · Nothing stored without consent
                  </p>
                </aside>
              )}
            </div>




            {isMounted && isAnalyzed && showFullReading && (
              <div className="grid sm:grid-cols-2 gap-4 mt-8 max-w-6xl mx-auto">
                <Suspense fallback={<div className="border border-border/60 p-5" />}>
                  <ExitPoll isVisible={true} onDismiss={() => {}} />
                </Suspense>
                <ShareResults isVisible={true} analysisResult={analysisResult} />
              </div>
            )}
          </section>
        </div>

        {/* Sample Readings */}
        <div className="border-t border-border/60">
          <Suspense fallback={<div className="h-32" />}>
            <SampleReadings />
          </Suspense>
        </div>

        {/* Mind Tools */}
        <div className="border-t border-border/60">
          <MindToolsSection />
        </div>

        {/* Transparency */}
        <div className="hidden sm:block border-t border-border/60">
          <Suspense fallback={<div className="h-32" />}>
            <TransparencySection />
          </Suspense>
        </div>

        {/* Real World Use Cases */}
        <div className="hidden sm:block border-t border-border/60">
          <Suspense fallback={<div className="h-32" />}>
            <RealWorldUseCases />
          </Suspense>
        </div>

        {/* Social Proof */}
        <div className="border-t border-border/60">
          <Suspense fallback={<div className="h-32" />}>
            <SocialProof />
          </Suspense>
        </div>

        {/* Live counter */}
        <div className="border-t border-border/40">
          <Suspense fallback={<div className="h-16" />}>
            <LiveCounter />
          </Suspense>
        </div>

        {/* Founder Note */}
        <div className="border-t border-border/60">
          <Suspense fallback={<div className="h-32" />}>
            <FounderNote />
          </Suspense>
        </div>

        <FaqSection />

        {/* ============ FOOTER ============ */}
        <footer className="container mx-auto px-8 lg:px-12 py-16 border-t border-border/60">
          <div className="grid md:grid-cols-12 gap-12 md:gap-8">
            {/* Brand column */}
            <div className="md:col-span-5 lg:col-span-4">
              <div className="flex items-center gap-4 mb-6">
                <img src={logoUrl} alt="" className="w-11 h-11 object-contain opacity-90" />
                <p className="editorial-heading text-xl tracking-[0.28em] uppercase text-foreground">
                  Subtle Sense
                </p>
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-xs mb-6">
                A quiet instrument for emotional self-observation. Read the surface, the undercurrent, and what is seldom named aloud.
              </p>
              <a
                href="/methodology"
                className="eyebrow inline-flex items-center gap-1.5 text-gold border-b border-border hover:border-gold transition-colors pb-0.5"
              >
                How we read <span className="text-[10px]">›</span>
              </a>
              <br />
              <a
                href="/guides"
                className="eyebrow inline-flex items-center gap-1.5 mt-4 text-gold border-b border-border hover:border-gold transition-colors pb-0.5"
              >
                The Quiet Library <span className="text-[10px]">›</span>
              </a>
            </div>

            {/* As seen on */}
            <div className="md:col-span-7 lg:col-span-5">
              <p className="eyebrow mb-6 text-muted-foreground">As seen on</p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://launchkiwi.com/p/subtlesense"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block opacity-90 hover:opacity-100 transition-opacity"
                >
                  <img
                    src="https://launchkiwi.com/badge-dark.svg"
                    alt="Featured on LaunchKiwi"
                    width="150"
                    height="47"
                    className="w-[150px] h-auto"
                  />
                </a>
                <a
                  href="https://www.uneed.best/tool/subtlesense"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block opacity-90 hover:opacity-100 transition-opacity"
                >
                  <img
                    src="https://www.uneed.best/badge/dr/subtlesense.svg?theme=dark"
                    alt="SubtleSense Domain Rating by Ahrefs, on Uneed"
                    className="h-[47px] w-auto"
                  />
                </a>
              </div>
            </div>

            {/* Correspondence */}
            <div className="md:col-span-12 lg:col-span-3 lg:text-right">
              <p className="eyebrow mb-5 text-muted-foreground">Correspondence</p>
              <div className="space-y-3">
                <a
                  href="mailto:naiyyathapa@gmail.com"
                  className="block text-sm text-foreground border-b border-border hover:border-primary transition-colors w-fit lg:ml-auto pb-0.5"
                >
                  naiyyathapa@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/naiyya-thapa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 eyebrow text-muted-foreground hover:text-gold transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                </a>
              </div>
              <p className="eyebrow mt-8 text-muted-foreground/80">Est. 2025 · Made by Naiyya Thapa</p>
            </div>
          </div>
        </footer>

        <section className="container mx-auto px-8 lg:px-12 pb-14">
          <p className="text-center text-[10px] tracking-[0.24em] uppercase text-muted-foreground/60 mb-6">
            © {new Date().getFullYear()} Subtle Sense · Naiyya Thapa. All rights reserved.
          </p>
          <p className="mx-auto max-w-4xl text-center text-xs text-muted-foreground/80 leading-relaxed font-light tracking-wide">
            Disclaimer &mdash; This service employs artificial intelligence to offer
            impressions of emotional states for informational and educational purposes
            only. It is not a medical diagnosis nor a substitute for professional advice.
            If you or someone you know is in crisis, please contact a licensed
            professional or emergency services.
          </p>
        </section>

      </div>
    </div>
  );
};

export default Landing;
