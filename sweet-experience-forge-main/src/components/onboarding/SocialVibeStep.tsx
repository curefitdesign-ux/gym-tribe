import { motion } from "framer-motion";
import SelectionCard from "./SelectionCard";
import { Users, UserCheck, Eye } from "lucide-react";

interface SocialVibeStepProps {
  selected: string | null;
  onSelect: (vibe: string) => void;
}

const vibes = [
  { id: "social", icon: <Users className="w-5 h-5 text-foreground" />, label: "Squad Energy", description: "Love training with others & group challenges" },
  { id: "balanced", icon: <UserCheck className="w-5 h-5 text-foreground" />, label: "Balanced", description: "Open to squad check-ins, train mostly solo" },
  { id: "solo", icon: <Eye className="w-5 h-5 text-foreground" />, label: "Solo Mode", description: "Prefer quiet, but open to light accountability" },
];

const SocialVibeStep = ({ selected, onSelect }: SocialVibeStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="px-6"
    >
      <h2 className="font-display text-3xl font-extrabold text-foreground mb-1 tracking-tight">Social vibe?</h2>
      <p className="text-sm text-muted-foreground mb-8">How much squad energy do you want?</p>

      <div className="space-y-3">
        {vibes.map((vibe, i) => (
          <motion.div
            key={vibe.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <SelectionCard
              icon={vibe.icon}
              label={vibe.label}
              description={vibe.description}
              selected={selected === vibe.id}
              onClick={() => onSelect(vibe.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SocialVibeStep;
