import { useId } from "react";

const steps = [
  {
    title: "Camera & Mic Check",
    description: "Choose a webcam, audio, or short video reading and review the consent prompt before you begin.",
  },
  {
    title: "60-Second AI Scan",
    description: "Subtle Sense reads facial expression, voice tone, and cadence through an encrypted connection.",
  },
  {
    title: "Spoken, Felt & Unsaid Breakdown",
    description: "Receive three reflective layers that help you notice what was spoken, felt, and left unsaid.",
  },
];

const questions = [
  {
    question: "Is my webcam video stored or private?",
    answer: "Captures are encrypted in transit, analyzed on a secure server, and discarded after the reading. Your personal journal is not included in anything you share.",
  },
  {
    question: "How accurate is AI emotion detection?",
    answer: "The reading is an interpretation of visible and vocal cues, and it can be wrong. Use it as a prompt for reflection, not as a diagnosis or a measure of truth.",
  },
  {
    question: "Do I need to create an account?",
    answer: "No account is needed for Guest readings. Sign in only if you want personal history and journal entries synced across devices.",
  },
];

const SeoContentSection = () => {
  const sectionId = useId();

  return (
    <section className="container mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-border/60">
      <div className="max-w-6xl mx-auto">
        <section aria-labelledby={`${sectionId}-how`} className="mb-16 sm:mb-20">
          <p className="eyebrow mb-4 text-gold">A short reading, in three parts</p>
          <h2 id={`${sectionId}-how`} className="editorial-heading text-3xl sm:text-4xl mb-10">
            How Subtle Sense Works
          </h2>
          <ol className="grid md:grid-cols-3 gap-x-8">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-border/60 py-6 sm:py-8">
                <span aria-hidden="true" className="eyebrow text-gold/70">0{index + 1}</span>
                <h3 className="editorial-heading text-xl sm:text-2xl mt-4 mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby={`${sectionId}-faq`}>
          <p className="eyebrow mb-4 text-gold">Quietly answered</p>
          <h2 id={`${sectionId}-faq`} className="editorial-heading text-3xl sm:text-4xl mb-8">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl divide-y divide-border/60 border-y border-border/60">
            {questions.map((item) => (
              <article key={item.question} className="py-6 sm:py-7">
                <h3 className="editorial-heading text-xl sm:text-2xl mb-3">{item.question}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default SeoContentSection;