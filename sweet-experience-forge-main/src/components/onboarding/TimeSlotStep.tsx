import { motion } from "framer-motion";
import SelectionCard from "./SelectionCard";
import { Sun, Sunset, Moon } from "lucide-react";

interface TimeSlotStepProps {
  selected: string | null;
  onSelect: (slot: string) => void;
}

const slots = [
  { id: "morning", icon: <Sun className="w-5 h-5 text-foreground" />, label: "Early Bird", description: "5 AM – 9 AM" },
  { id: "afternoon", icon: <Sunset className="w-5 h-5 text-foreground" />, label: "Afternoon Push", description: "12 PM – 4 PM" },
  { id: "evening", icon: <Moon className="w-5 h-5 text-foreground" />, label: "Night Owl", description: "6 PM – 10 PM" },
];

const TimeSlotStep = ({ selected, onSelect }: TimeSlotStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="px-6"
    >
      <h2 className="font-display text-3xl font-extrabold text-foreground mb-1 tracking-tight">When do you train?</h2>
      <p className="text-sm text-muted-foreground mb-8">We'll match you with people on the same schedule</p>

      <div className="space-y-3">
        {slots.map((slot, i) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <SelectionCard
              icon={slot.icon}
              label={slot.label}
              description={slot.description}
              selected={selected === slot.id}
              onClick={() => onSelect(slot.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TimeSlotStep;
