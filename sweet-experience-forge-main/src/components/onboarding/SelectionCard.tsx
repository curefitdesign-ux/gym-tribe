import { motion } from "framer-motion";
import { ReactNode, forwardRef } from "react";

interface SelectionCardProps {
  icon: ReactNode;
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
}

const SelectionCard = forwardRef<HTMLButtonElement, SelectionCardProps>(
  ({ icon, label, description, selected, onClick }, ref) => {
    return (
      <motion.button
        ref={ref}
        onClick={onClick}
        className={`w-full text-left ${selected ? "selection-card-active" : "selection-card"}`}
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.01 }}
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300 ${
            selected
              ? "ring-1"
              : "bg-secondary ring-1 ring-border/50"
          }`} style={selected ? { background: 'hsl(var(--section-color) / 0.15)', boxShadow: '0 4px 20px -4px hsl(var(--section-color) / 0.4)', outline: '1px solid hsl(var(--section-color) / 0.2)' } : undefined}>
            {icon}
          </div>
          <div className="flex-1">
            <p className="font-display font-semibold text-foreground tracking-tight">{label}</p>
            {description && (
              <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{description}</p>
            )}
          </div>
          {selected && (
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: 'hsl(var(--section-color))', boxShadow: '0 4px 16px -2px hsl(var(--section-color) / 0.4)' }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          )}
        </div>
      </motion.button>
    );
  }
);

SelectionCard.displayName = "SelectionCard";

export default SelectionCard;