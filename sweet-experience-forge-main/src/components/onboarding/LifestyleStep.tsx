import { useState } from "react";
import { Dumbbell, Shuffle, Sparkles, Swords, Trophy, Users, Eye, Zap, Heart, UtensilsCrossed, Footprints, Mountain, Gamepad2, Palette, BookOpen, Music } from "lucide-react";
import SelectionCard from "./SelectionCard";
import MultiSelectCard from "./MultiSelectCard";
import SubQuestion from "./SubQuestion";
import StepShell from "./StepShell";

interface LifestyleStepProps {
  onNext: (data: { activityMix: string; interests: string[]; drive: string; spark: string[] }) => void;
}

const activityOptions = [
  { id: "gym-only", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Gym is my main workout" },
  { id: "gym-plus", icon: <Shuffle className="w-5 h-5 text-foreground" />, label: "Mix of gym & extra activities" },
  { id: "many", icon: <Sparkles className="w-5 h-5 text-foreground" />, label: "Into many activities" },
];

const interestOptions = [
  { id: "nutrition", label: "Nutrition & cooking", icon: <UtensilsCrossed className="w-4 h-4 text-foreground" /> },
  { id: "running", label: "Running & endurance", icon: <Footprints className="w-4 h-4 text-foreground" /> },
  { id: "yoga", label: "Yoga & mobility", icon: <Heart className="w-4 h-4 text-foreground" /> },
  { id: "outdoor", label: "Outdoor adventures", icon: <Mountain className="w-4 h-4 text-foreground" /> },
  { id: "sports", label: "Team sports", icon: <Trophy className="w-4 h-4 text-foreground" /> },
  { id: "aesthetics", label: "Body aesthetics", icon: <Sparkles className="w-4 h-4 text-foreground" /> },
  { id: "mental", label: "Mental health", icon: <Heart className="w-4 h-4 text-foreground" /> },
  { id: "biohacking", label: "Biohacking", icon: <Zap className="w-4 h-4 text-foreground" /> },
];

const driveOptions = [
  { id: "competition", icon: <Swords className="w-5 h-5 text-foreground" />, label: "Friendly competition" },
  { id: "teamwork", icon: <Users className="w-5 h-5 text-foreground" />, label: "Working with others toward a goal" },
  { id: "solo-focus", icon: <Eye className="w-5 h-5 text-foreground" />, label: "Focused on my own journey" },
  { id: "energy", icon: <Zap className="w-5 h-5 text-foreground" />, label: "Soaking up the energy around me" },
];

const sparkOptions = [
  { id: "cooking", label: "Cooking & food", icon: <UtensilsCrossed className="w-4 h-4 text-foreground" /> },
  { id: "music", label: "Music & concerts", icon: <Music className="w-4 h-4 text-foreground" /> },
  { id: "travel", label: "Travel & adventures", icon: <Mountain className="w-4 h-4 text-foreground" /> },
  { id: "reading", label: "Reading & podcasts", icon: <BookOpen className="w-4 h-4 text-foreground" /> },
  { id: "gaming", label: "Gaming & tech", icon: <Gamepad2 className="w-4 h-4 text-foreground" /> },
  { id: "family", label: "Family & parenting", icon: <Heart className="w-4 h-4 text-foreground" /> },
  { id: "art", label: "Art & creativity", icon: <Palette className="w-4 h-4 text-foreground" /> },
];

const LifestyleStep = ({ onNext }: LifestyleStepProps) => {
  const [activityMix, setActivityMix] = useState<string | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [drive, setDrive] = useState<string | null>(null);
  const [spark, setSpark] = useState<string[]>([]);

  const toggleMulti = (arr: string[], setArr: (v: string[]) => void, id: string, max: number) => {
    if (arr.includes(id)) setArr(arr.filter(x => x !== id));
    else if (arr.length < max) setArr([...arr, id]);
  };

  const canContinue = activityMix && interests.length > 0 && drive;

  return (
    <StepShell
      title="Lifestyle & Motivation"
      subtitle="This helps us find your best match"
      encouragement="You're almost there! 🌟"
      onNext={() => canContinue && onNext({ activityMix, interests, drive, spark })}
      nextDisabled={!canContinue}
      nextLabel="Almost done! →"
    >
      <SubQuestion prompt="Beyond the gym, what describes you best?">
        <div className="space-y-2.5">
          {activityOptions.map((opt) => (
            <SelectionCard
              key={opt.id}
              icon={opt.icon}
              label={opt.label}
              selected={activityMix === opt.id}
              onClick={() => setActivityMix(opt.id)}
            />
          ))}
        </div>
      </SubQuestion>

      {activityMix && (
        <SubQuestion prompt="Select up to 3 interests you love" hint="Pick what excites you most" delay={0.15}>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((opt) => (
              <MultiSelectCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                compact
                selected={interests.includes(opt.id)}
                onClick={() => toggleMulti(interests, setInterests, opt.id, 3)}
              />
            ))}
          </div>
        </SubQuestion>
      )}

      {interests.length > 0 && (
        <SubQuestion prompt="I have my best sessions when…" delay={0.15}>
          <div className="space-y-2.5">
            {driveOptions.map((opt) => (
              <SelectionCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                selected={drive === opt.id}
                onClick={() => setDrive(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}

      {drive && (
        <SubQuestion prompt="What lights you up outside fitness?" hint="Pick up to 3" delay={0.15}>
          <div className="flex flex-wrap gap-2">
            {sparkOptions.map((opt) => (
              <MultiSelectCard
                key={opt.id}
                icon={opt.icon}
                label={opt.label}
                compact
                selected={spark.includes(opt.id)}
                onClick={() => toggleMulti(spark, setSpark, opt.id, 3)}
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default LifestyleStep;
