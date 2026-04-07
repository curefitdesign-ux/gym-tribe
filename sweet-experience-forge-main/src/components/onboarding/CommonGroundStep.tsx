import { useState } from "react";
import { Globe, Briefcase, MapPin, MessageSquare } from "lucide-react";
import MultiSelectCard from "./MultiSelectCard";
import SelectionCard from "./SelectionCard";
import SubQuestion from "./SubQuestion";
import StepShell from "./StepShell";

interface CommonGroundStepProps {
  onNext: (data: { languages: string[]; work: string; bangaloreLife: string; conversations: string[] }) => void;
}

const languageOptions = [
  { id: "english", label: "English" },
  { id: "kannada", label: "Kannada" },
  { id: "hindi", label: "Hindi" },
  { id: "tamil", label: "Tamil" },
  { id: "telugu", label: "Telugu" },
  { id: "multilingual", label: "Multilingual" },
];

const workOptions = [
  { id: "tech", label: "Tech / Engineering" },
  { id: "business", label: "Business / Finance" },
  { id: "creative", label: "Creative / Media" },
  { id: "healthcare", label: "Healthcare" },
  { id: "education", label: "Education" },
  { id: "entrepreneur", label: "Entrepreneurship" },
  { id: "government", label: "Government" },
  { id: "student", label: "Student" },
];

const bangaloreOptions = [
  { id: "born", label: "Born here" },
  { id: "5plus", label: "5+ years" },
  { id: "1-4", label: "1–4 years" },
  { id: "less-1", label: "Less than a year" },
];

const conversationOptions = [
  { id: "cricket", label: "Cricket" },
  { id: "music", label: "Music" },
  { id: "food", label: "Food" },
  { id: "movies", label: "Movies & series" },
  { id: "podcasts", label: "Podcasts & YouTube" },
  { id: "books", label: "Books & literature" },
];

const CommonGroundStep = ({ onNext }: CommonGroundStepProps) => {
  const [languages, setLanguages] = useState<string[]>([]);
  const [work, setWork] = useState<string | null>(null);
  const [bangaLife, setBangaLife] = useState<string | null>(null);
  const [convos, setConvos] = useState<string[]>([]);

  const toggleMulti = (arr: string[], setArr: (v: string[]) => void, id: string, max: number) => {
    if (arr.includes(id)) setArr(arr.filter(x => x !== id));
    else if (arr.length < max) setArr([...arr, id]);
  };

  const canContinue = languages.length > 0 && work && bangaLife;

  return (
    <StepShell
      title="Common Ground"
      subtitle="Find people who get you beyond the gym"
      encouragement="Almost there! 🎯"
      onNext={() => canContinue && onNext({ languages, work, bangaloreLife: bangaLife, conversations: convos })}
      nextDisabled={!canContinue}
      nextLabel="Show me my tribe! →"
    >
      <SubQuestion prompt="Which languages do you enjoy speaking?" hint="Multi-select">
        <div className="flex flex-wrap gap-2">
          {languageOptions.map((opt) => (
            <MultiSelectCard
              key={opt.id}
              label={opt.label}
              compact
              selected={languages.includes(opt.id)}
              onClick={() => toggleMulti(languages, setLanguages, opt.id, 6)}
            />
          ))}
        </div>
      </SubQuestion>

      {languages.length > 0 && (
        <SubQuestion prompt="What field do you work in?" delay={0.15}>
          <div className="grid grid-cols-2 gap-2">
            {workOptions.map((opt) => (
              <MultiSelectCard
                key={opt.id}
                label={opt.label}
                compact
                selected={work === opt.id}
                onClick={() => setWork(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}

      {work && (
        <SubQuestion prompt="How long have you been in Bengaluru?" delay={0.15}>
          <div className="flex flex-wrap gap-2">
            {bangaloreOptions.map((opt) => (
              <MultiSelectCard
                key={opt.id}
                label={opt.label}
                compact
                selected={bangaLife === opt.id}
                onClick={() => setBangaLife(opt.id)}
              />
            ))}
          </div>
        </SubQuestion>
      )}

      {bangaLife && (
        <SubQuestion prompt="Pick up to 3 things you could talk about for hours" delay={0.15}>
          <div className="flex flex-wrap gap-2">
            {conversationOptions.map((opt) => (
              <MultiSelectCard
                key={opt.id}
                label={opt.label}
                compact
                selected={convos.includes(opt.id)}
                onClick={() => toggleMulti(convos, setConvos, opt.id, 3)}
              />
            ))}
          </div>
        </SubQuestion>
      )}
    </StepShell>
  );
};

export default CommonGroundStep;
