import { motion } from "framer-motion";
import { Pencil } from "lucide-react";

interface SummaryStepProps {
  selections: Record<string, any>;
  onContinue: () => void;
  onEditField?: (fieldKey: string) => void;
}

const labelMaps: Record<string, Record<string, string>> = {
  fitnessGoal: {
    "build-muscle": "Getting stronger",
    "lose-weight": "Losing weight",
    "stay-fit": "Staying active",
    performance: "Training for something",
    recover: "Recovering / rebuilding",
    stress: "Feeling better overall",
  },
  capability: {
    starting: "Just getting started",
    consistent: "Trying to stay consistent",
    regular: "In a good rhythm",
    experienced: "A big part of my life",
  },
  sessionStyle: {
    strength: "Strength training",
    cardio: "Cardio / HIIT",
    functional: "A mix of everything",
    structured: "Group classes",
    recovery: "Recovery / mobility",
  },
  motivation: {
    competing: "Pushing myself harder",
    together: "Pushing each other",
    solo: "Just locked in",
    energy: "Energy around me clicks",
  },
  energyAnchor: {
    food: "Food",
    music: "Music",
    travel: "Travel",
    reading: "Reading",
    gaming: "Gaming",
    creative: "Creative work",
    "sports-fan": "Sports",
  },
  language: {
    english: "English",
    hindi: "Hindi",
    kannada: "Kannada",
    tamil: "Tamil",
    telugu: "Telugu",
    multiple: "Mix of everything",
  },
  cityTenure: {
    new: "Just moved here",
    "1-4": "Been here a few years",
    "5+": "Pretty settled",
    born: "Grew up here",
  },
};

const summaryFields = [
  { key: "fitnessGoal", label: "Focus" },
  { key: "capability", label: "Phase" },
  { key: "sessionStyle", label: "Sessions" },
  { key: "motivation", label: "Best days" },
  { key: "lifestyleInterests", label: "Interests" },
  { key: "energyAnchor", label: "Energy goes to" },
  { key: "language", label: "Language" },
  { key: "cityTenure", label: "City story" },
];

const SummaryStep = ({ selections, onContinue, onEditField }: SummaryStepProps) => {
  const getDisplay = (key: string, value: any): string => {
    if (Array.isArray(value)) {
      return value.map((v) => labelMaps[key]?.[v] || v).join(", ");
    }
    return labelMaps[key]?.[value] || value || "—";
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="px-6 pb-4 flex flex-col"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs text-accent font-medium mb-3 tracking-wide"
      >
        All done 🎉
      </motion.p>

      <h2 className="font-display text-2xl font-bold text-foreground mb-1 tracking-tight leading-tight">
        This feels like you
      </h2>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        We'll use this to match you with people who move like you.
        <br />
        Your gym details stay private.
      </p>

      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1 scrollbar-hide">
        {summaryFields.map((field, i) => {
          const value = selections[field.key];
          if (!value) return null;
          return (
            <motion.div
              key={field.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              className="glass-panel p-4 cursor-pointer group hover:ring-1 hover:ring-primary/40 transition-all active:scale-[0.98]"
              onClick={() => onEditField?.(field.key)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1 tracking-wide uppercase">
                    {field.label}
                  </p>
                  <p className="font-display font-semibold text-foreground text-sm tracking-tight">
                    {getDisplay(field.key, value)}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-lg bg-secondary/80 group-hover:bg-primary/20 flex items-center justify-center transition-colors shrink-0 ml-3">
                  <Pencil className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onContinue}
        className="btn-premium w-full py-3.5 rounded-2xl bg-gradient-primary font-display font-bold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.97] text-sm tracking-tight shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.5)] mt-6"
      >
        Show Me My Tribe →
      </motion.button>
    </motion.div>
  );
};

export default SummaryStep;
