import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SubQuestionProps {
  prompt: string;
  hint?: string;
  children: ReactNode;
  delay?: number;
}

const SubQuestion = ({ prompt, hint, children, delay = 0 }: SubQuestionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="mb-8"
    >
      <p className="font-display font-semibold text-foreground text-base mb-1 tracking-tight">{prompt}</p>
      {hint && <p className="text-xs text-muted-foreground mb-4">{hint}</p>}
      {!hint && <div className="mb-4" />}
      {children}
    </motion.div>
  );
};

export default SubQuestion;
