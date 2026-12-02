import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    question: "How does Subtle Sense detect unspoken or suppressed emotions?",
    answer:
      "Subtle Sense looks for patterns in facial expression, voice tone and cadence, and phrasing, then offers reflections across Spoken, Felt, and Unsaid. These are AI-generated impressions, not certainty or a clinical assessment.",
  },
  {
    question: "Is my webcam video or voice recording saved?",
    answer:
      "No. Video and voice are encrypted in transit, analyzed in real time for one reading, then immediately discarded — never stored or used for training. If you sign in and choose to save a reading, its written result can remain in your history; the raw capture is not kept.",
  },
  {
    question: "Is Subtle Sense free to use?",
    answer:
      "Yes. Guest includes three readings each month with no account or payment. Interior and Atelier are currently reservation tiers; reserving costs nothing.",
  },
  {
    question: "Can Subtle Sense replace therapy or medical diagnosis?",
    answer:
      "No. Subtle Sense is for reflection and education, not diagnosis or treatment, and it cannot replace a licensed mental-health professional. If you are in crisis, contact a qualified professional or local emergency services.",
  },
] as const;

const FaqSection = () => (
  <section
    id="faq"
    aria-labelledby="faq-title"
    className="container mx-auto border-t border-border/60 px-6 py-16 sm:px-8 sm:py-24 lg:px-12"
  >
    <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
      <div>
        <p className="eyebrow mb-5 text-primary/75">A few considered answers</p>
        <h2 id="faq-title" className="editorial-heading text-3xl leading-tight sm:text-4xl">
          Frequently Asked <span className="editorial-italic text-gold">Questions</span>
        </h2>
        <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-muted-foreground">
          A clear note on the reading, your privacy, and what this instrument is — and is not.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full border-t border-border/60">
        {questions.map((item, index) => (
          <AccordionItem key={item.question} value={`question-${index}`} className="border-border/50">
            <AccordionTrigger className="gap-4 py-5 text-left font-normal hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&>svg]:mt-1 [&>svg]:text-primary/70">
              <span className="flex items-start gap-4">
                <span className="eyebrow pt-1 text-primary/65">{String(index + 1).padStart(2, "0")}</span>
                <span className="editorial-heading text-base leading-snug text-foreground sm:text-lg">
                  {item.question}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-5 pl-9 text-sm font-light leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;