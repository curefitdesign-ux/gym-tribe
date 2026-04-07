import { motion } from "framer-motion";
import { ReactNode, forwardRef } from "react";

interface MultiSelectCardProps {
  icon?: ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
  compact?: boolean;
}

const MultiSelectCard = forwardRef<HTMLButtonElement, MultiSelectCardProps>(
  ({ icon, label, selected, onClick, compact }, ref) => {
    return (
      <motion.button
        ref={ref}
        onClick={onClick}
        className={`text-left transition-all duration-300 ${
          compact
            ? selected
              ? "glass-tag-active"
              : "glass-tag"
            : selected
              ? "selection-card-active"
              : "selection-card"
        }`}
        whileTap={{ scale: 0.96 }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="flex items-center gap-3">
          {icon && (
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
              selected
                ? "ring-1"
                : "bg-secondary/60 ring-1 ring-border/40"
            }`} style={selected ? { background: 'hsl(var(--section-color) / 0.2)', boxShadow: 'inset 0 0 0 1px hsl(var(--section-color) / 0.3)' } : undefined}>
              {icon}
            </div>
          )}
          <span className={compact ? "" : "font-display font-semibold text-foreground tracking-tight text-sm"}>
            {label}
          </span>
          {selected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="ml-auto w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: 'hsl(var(--section-color))' }}
            >
              <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                <path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          )}
        </div>
      </motion.button>
    );
  }
);

MultiSelectCard.displayName = "MultiSelectCard";

export default MultiSelectCard;