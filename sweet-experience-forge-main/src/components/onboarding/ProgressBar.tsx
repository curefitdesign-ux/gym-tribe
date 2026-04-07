import { motion } from "framer-motion";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const sections = [
  { label: "Fitness", colorVar: "--section-fitness", questions: 3 },
  { label: "Lifestyle", colorVar: "--section-lifestyle", questions: 3 },
  { label: "Commonality", colorVar: "--section-commonality", questions: 2 },
];

const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  let questionsCompleted = Math.min(currentStep, totalSteps);

  let runningTotal = 0;
  let activeSectionIndex = 0;
  for (let i = 0; i < sections.length; i++) {
    if (questionsCompleted <= runningTotal + sections[i].questions) {
      activeSectionIndex = i;
      break;
    }
    runningTotal += sections[i].questions;
    if (i === sections.length - 1) activeSectionIndex = i;
  }

  return (
    <div className="flex-1 flex flex-col gap-1">
      <div className="flex justify-between items-center">
        {sections.map((section, i) => {
          const isActive = i === activeSectionIndex;
          const sectionStart = sections.slice(0, i).reduce((a, s) => a + s.questions, 0);
          const isDone = questionsCompleted >= sectionStart + section.questions;
          return (
            <motion.span
              key={section.label}
              animate={{ opacity: isActive ? 1 : isDone ? 0.6 : 0.3 }}
              className="text-[9px] font-bold tracking-widest uppercase"
              style={{ color: `hsl(var(${section.colorVar}))` }}
            >
              {section.label}
            </motion.span>
          );
        })}
      </div>
      <div className="flex gap-1 h-1.5">
        {sections.map((section, i) => {
          const sectionStart = sections.slice(0, i).reduce((a, s) => a + s.questions, 0);
          const progressInSection = Math.max(0, Math.min(section.questions, questionsCompleted - sectionStart));
          const fillPercent = (progressInSection / section.questions) * 100;

          return (
            <div
              key={section.label}
              className="flex-1 rounded-full overflow-hidden bg-muted"
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: `hsl(var(${section.colorVar}))` }}
                initial={{ width: 0 }}
                animate={{ width: `${fillPercent}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;