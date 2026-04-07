import { useState, useEffect, useRef, ReactNode } from "react";
import { motion } from "framer-motion";
import SelectionCard from "./SelectionCard";

interface Option {
  id: string;
  icon: ReactNode;
  label: string;
}

interface SingleSelectStepProps {
  questionNumber: number;
  totalQuestions: number;
  title: string;
  subtitle?: string;
  encouragement?: string;
  options: Option[];
  onNext: (selected: string) => void;
  sectionTheme?: "fitness" | "lifestyle" | "commonality";
  autoAdvance?: boolean;
}

const sectionColorVar: Record<string, string> = {
  fitness: "--section-fitness",
  lifestyle: "--section-lifestyle",
  commonality: "--section-commonality",
};

const SingleSelectStep = ({
  questionNumber,
  totalQuestions,
  title,
  subtitle,
  encouragement,
  options,
  onNext,
  sectionTheme = "fitness",
  autoAdvance = true,
}: SingleSelectStepProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const advanceTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  const handleSelect = (id: string) => {
    setSelected(id);
    if (autoAdvance) {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      advanceTimer.current = setTimeout(() => onNext(id), 400);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="px-6 pb-4 flex flex-col relative"
      style={{ "--section-color": `var(${sectionColorVar[sectionTheme]})` } as React.CSSProperties}
    >
      {/* Ambient section glow */}
      {sectionTheme !== "fitness" && (
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none -z-10"
          style={{ background: `hsl(var(${sectionColorVar[sectionTheme]}) / 0.04)` }}
        />
      )}

      <p className="text-xs text-muted-foreground mb-4 tracking-wider">
        Question {questionNumber} of {totalQuestions}
      </p>

      {encouragement && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-medium mb-3 tracking-wide"
          style={{ color: `hsl(var(${sectionColorVar[sectionTheme]}))` }}
        >
          {encouragement}
        </motion.p>
      )}

      <h2 className="font-display text-2xl font-bold text-foreground mb-1 tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-sm text-muted-foreground mb-6">{subtitle}</p>}
      {!subtitle && <div className="mb-6" />}

      <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1 scrollbar-hide">
        {options.map((opt, i) => (
          <motion.div
            key={opt.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.25 }}
          >
            <SelectionCard
              icon={opt.icon}
              label={opt.label}
              selected={selected === opt.id}
              onClick={() => handleSelect(opt.id)}
            />
          </motion.div>
        ))}
      </div>

      {!autoAdvance && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          onClick={() => selected && onNext(selected)}
          disabled={!selected}
          className="btn-premium w-full py-3.5 rounded-2xl bg-gradient-primary font-display font-bold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.97] text-sm tracking-tight shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.5)] disabled:opacity-40 disabled:pointer-events-none mt-6"
        >
          Next →
        </motion.button>
      )}
    </motion.div>
  );
};

export default SingleSelectStep;