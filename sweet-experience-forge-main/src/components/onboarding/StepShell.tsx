import { motion } from "framer-motion";
import { ReactNode, useRef, useEffect, forwardRef } from "react";

interface StepShellProps {
  title: string;
  subtitle?: string;
  encouragement?: string;
  children: ReactNode;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  showNext?: boolean;
}

const StepShell = forwardRef<HTMLDivElement, StepShellProps>(
  ({ title, subtitle, encouragement, children, onNext, nextLabel = "Continue", nextDisabled, showNext = true }, ref) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const childCountRef = useRef(0);

    // Only scroll when direct children count increases (new sub-question appeared)
    useEffect(() => {
      const el = scrollRef.current;
      if (!el) return;
      childCountRef.current = el.children.length;
      const observer = new MutationObserver(() => {
        const newCount = el.children.length;
        if (newCount > childCountRef.current) {
          childCountRef.current = newCount;
          setTimeout(() => {
            el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
          }, 250);
        }
      });
      observer.observe(el, { childList: true });
      return () => observer.disconnect();
    }, []);

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        className="px-6 pb-4"
      >
        {encouragement && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-accent font-medium mb-3 tracking-wide"
          >
            {encouragement}
          </motion.p>
        )}
        <h2 className="font-display text-2xl font-bold text-foreground mb-1 tracking-tight leading-tight">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground mb-6">{subtitle}</p>}
        {!subtitle && <div className="mb-6" />}

        <div ref={scrollRef} className="max-h-[55vh] overflow-y-auto pr-1 scrollbar-hide">
          {children}
        </div>

        {showNext && onNext && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={onNext}
            disabled={nextDisabled}
            className="btn-premium w-full py-3.5 rounded-2xl bg-gradient-primary font-display font-bold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.97] text-sm tracking-tight shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.5)] disabled:opacity-40 disabled:pointer-events-none mt-6"
          >
            {nextLabel}
          </motion.button>
        )}
      </motion.div>
    );
  }
);

StepShell.displayName = "StepShell";

export default StepShell;
