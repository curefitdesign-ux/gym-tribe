import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { Flame, Dumbbell, Heart, Trophy, Target, Brain } from "lucide-react";
import { toast } from "sonner";
import WelcomeStep from "@/components/onboarding/WelcomeStep";
import CuriosityHookStep from "@/components/onboarding/CuriosityHookStep";
import SingleSelectStep from "@/components/onboarding/SingleSelectStep";
import MultiSelectStep from "@/components/onboarding/MultiSelectStep";
import SummaryStep from "@/components/onboarding/SummaryStep";
import IdentityRevealStep from "@/components/onboarding/IdentityRevealStep";
import ProgressBar from "@/components/onboarding/ProgressBar";
import SectionTransition from "@/components/onboarding/SectionTransition";
import SquadFeed from "@/components/squad/SquadFeed";

const TOTAL_QUESTIONS = 8;

const goalOptions = [
  { id: "build-muscle", icon: <Dumbbell className="w-5 h-5 text-foreground" />, label: "Getting stronger" },
  { id: "lose-weight", icon: <Flame className="w-5 h-5 text-foreground" />, label: "Losing weight" },
  { id: "stay-fit", icon: <Heart className="w-5 h-5 text-foreground" />, label: "Staying active" },
  { id: "performance", icon: <Trophy className="w-5 h-5 text-foreground" />, label: "Training for something" },
  { id: "recover", icon: <Target className="w-5 h-5 text-foreground" />, label: "Recovering / rebuilding" },
  { id: "stress", icon: <Brain className="w-5 h-5 text-foreground" />, label: "Feeling better overall" },
];

const capabilityOptions = [
  { id: "starting", icon: <span className="text-xl">🌱</span>, label: "Just getting started" },
  { id: "consistent", icon: <span className="text-xl">⚡</span>, label: "Trying to stay consistent" },
  { id: "regular", icon: <span className="text-xl">💪</span>, label: "In a good rhythm" },
  { id: "experienced", icon: <span className="text-xl">🏆</span>, label: "This is a big part of my life" },
];

const sessionOptions = [
  { id: "strength", icon: <span className="text-lg">🏋️</span>, label: "Strength training" },
  { id: "cardio", icon: <span className="text-lg">🏃</span>, label: "Cardio / HIIT" },
  { id: "functional", icon: <span className="text-lg">⚙️</span>, label: "A mix of everything" },
  { id: "structured", icon: <span className="text-lg">📋</span>, label: "Group classes" },
  { id: "recovery", icon: <span className="text-lg">🧘</span>, label: "Recovery / mobility" },
];

const motivationOptions = [
  { id: "competing", icon: <span className="text-lg">🏁</span>, label: "I'm pushing myself harder" },
  { id: "together", icon: <span className="text-lg">🤝</span>, label: "We're pushing each other" },
  { id: "solo", icon: <span className="text-lg">🎧</span>, label: "I'm just locked in" },
  { id: "energy", icon: <span className="text-lg">⚡</span>, label: "The energy around me clicks" },
];

const lifestyleOptions = [
  { id: "running", label: "Running" },
  { id: "food", label: "Nutrition" },
  { id: "yoga", label: "Yoga" },
  { id: "outdoor", label: "Outdoor activities" },
  { id: "sports", label: "Sports" },
  { id: "aesthetics", label: "Physique building" },
  { id: "wellness", label: "Mental wellness" },
  { id: "performance", label: "Performance / optimisation" },
];

const anchorOptions = [
  { id: "food", icon: <span className="text-lg">🍳</span>, label: "Food" },
  { id: "music", icon: <span className="text-lg">🎵</span>, label: "Music" },
  { id: "travel", icon: <span className="text-lg">✈️</span>, label: "Travel" },
  { id: "reading", icon: <span className="text-lg">📚</span>, label: "Reading" },
  { id: "gaming", icon: <span className="text-lg">🎮</span>, label: "Gaming" },
  { id: "creative", icon: <span className="text-lg">🎨</span>, label: "Creative work" },
  { id: "sports-fan", icon: <span className="text-lg">📺</span>, label: "Sports" },
];

const languageOptions = [
  { id: "english", icon: <span className="text-sm">🌐</span>, label: "English" },
  { id: "hindi", icon: <span className="text-sm">🇮🇳</span>, label: "Hindi" },
  { id: "kannada", icon: <span className="text-sm">🏛️</span>, label: "Kannada" },
  { id: "tamil", icon: <span className="text-sm">📜</span>, label: "Tamil" },
  { id: "telugu", icon: <span className="text-sm">🎭</span>, label: "Telugu" },
  { id: "multiple", icon: <span className="text-sm">🗣️</span>, label: "Mix of everything" },
];

const cityOptions = [
  { id: "new", icon: <span className="text-sm">🆕</span>, label: "Just moved here" },
  { id: "1-4", icon: <span className="text-sm">🌱</span>, label: "Been here a few years" },
  { id: "5+", icon: <span className="text-sm">🌳</span>, label: "Pretty settled" },
  { id: "born", icon: <span className="text-sm">🏠</span>, label: "Grew up here" },
];

/*
  Step sequence:
  0: Welcome (unchanged)
  1: Hook (unchanged)
  2: Goal (Q1 - Fitness)
  3: Capability (Q2 - Fitness)
  4: SessionStyle (Q3 - Fitness)
  5: → Section Transition "Now — how you live"
  6: Motivation (Q4 - Lifestyle)
  7: Lifestyle interests (Q5 - Lifestyle)
  8: Anchor (Q6 - Lifestyle)
  9: → Section Transition "Last part — what connects you"
  10: Language (Q7 - Commonality)
  11: City (Q8 - Commonality)
  12: Summary
  13: Reveal
*/

const STEPS = [
  "welcome", "hook",
  "goal", "capability", "sessionStyle",
  "transition-lifestyle",
  "motivation", "lifestyle", "anchor",
  "transition-commonality",
  "language", "city",
  "summary", "reveal",
] as const;

// Maps step index to question number (1-based) for progress bar
const stepToQuestionIndex: Record<number, number> = {
  2: 0, 3: 1, 4: 2,    // fitness Q1-Q3
  6: 3, 7: 4, 8: 5,    // lifestyle Q4-Q6
  10: 6, 11: 7,         // commonality Q7-Q8
};

const Index = () => {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [selections, setSelections] = useState<Record<string, any>>({});
  const [editingFromSummary, setEditingFromSummary] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => {
    setStep((s) => {
      const prev = s - 1;
      // Skip transitions when going back
      if (prev === 5 || prev === 9) return prev - 1;
      return Math.max(prev, 0);
    });
  };
  const skip = () => { localStorage.setItem("onboarding_completed", "true"); setCompleted(true); };

  const fieldToStep: Record<string, number> = {
    fitnessGoal: 2, capability: 3, sessionStyle: 4, motivation: 6,
    lifestyleInterests: 7, energyAnchor: 8, language: 10, cityTenure: 11,
  };

  const handleEditField = (fieldKey: string) => {
    const targetStep = fieldToStep[fieldKey];
    if (targetStep !== undefined) {
      setEditingFromSummary(true);
      setStep(targetStep);
    }
  };

  const handleSelect = (key: string) => (value: string | string[]) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
    if (editingFromSummary) {
      setEditingFromSummary(false);
      setStep(12); // back to summary
    } else {
      next();
    }
  };

  const handleFinish = useCallback(() => {
    localStorage.setItem("onboarding_completed", "true");
    setCompleted(true);
    setTimeout(() => {
      toast("We found your gym tribe. Turns out they've been here all along. 💜", {
        duration: 5000,
      });
    }, 3000);
  }, []);

  if (completed) {
    return <SquadFeed />;
  }

  // Determine progress bar state
  const isTransition = step === 5 || step === 9;
  const questionIndex = stepToQuestionIndex[step];
  const showProgress = step >= 2 && step <= 12 && !isTransition;
  const progressIndex = questionIndex !== undefined ? questionIndex : TOTAL_QUESTIONS;

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-surface pointer-events-none" />

      {showProgress && (
        <div className="px-6 pt-14 pb-4 flex items-center gap-3 relative z-10">
          <button
            onClick={back}
            className="group w-9 h-9 rounded-full bg-secondary/60 backdrop-blur-sm border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-border/80 active:scale-90 transition-all duration-200"
            aria-label="Go back"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <ProgressBar currentStep={progressIndex} totalSteps={TOTAL_QUESTIONS} />
          <button
            onClick={skip}
            className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors whitespace-nowrap px-2 py-1 rounded-full hover:bg-secondary/40"
          >
            Skip →
          </button>
        </div>
      )}

      <div className="flex-1 flex flex-col justify-center py-8 relative z-10">
        <AnimatePresence mode="wait">
          {step === 0 && <WelcomeStep key="welcome" onContinue={next} onSkip={skip} />}
          {step === 1 && <CuriosityHookStep key="hook" onContinue={next} />}

          {step === 2 && (
            <SingleSelectStep
              key="goal"
              questionNumber={1}
              totalQuestions={TOTAL_QUESTIONS}
              title="What's your focus these days?"
              subtitle="This helps us match your intent."
              options={goalOptions}
              onNext={handleSelect("fitnessGoal")}
              sectionTheme="fitness"
            />
          )}

          {step === 3 && (
            <SingleSelectStep
              key="capability"
              questionNumber={2}
              totalQuestions={TOTAL_QUESTIONS}
              title="How would you describe your current phase?"
              options={capabilityOptions}
              onNext={handleSelect("capability")}
              sectionTheme="fitness"
            />
          )}

          {step === 4 && (
            <SingleSelectStep
              key="sessionStyle"
              questionNumber={3}
              totalQuestions={TOTAL_QUESTIONS}
              title="What do you usually enjoy doing at the gym?"
              subtitle="We'll find people who like similar sessions."
              options={sessionOptions}
              onNext={handleSelect("sessionStyle")}
              sectionTheme="fitness"
            />
          )}

          {step === 5 && (
            <SectionTransition
              key="transition-lifestyle"
              headline="Now, how you live"
              subtitle="A few questions about what drives you outside the gym"
              section="lifestyle"
              onComplete={next}
            />
          )}

          {step === 6 && (
            <SingleSelectStep
              key="motivation"
              questionNumber={4}
              totalQuestions={TOTAL_QUESTIONS}
              title="On your best days at the gym…"
              options={motivationOptions}
              onNext={handleSelect("motivation")}
              sectionTheme="lifestyle"
            />
          )}

          {step === 7 && (
            <MultiSelectStep
              key="lifestyle"
              questionNumber={5}
              totalQuestions={TOTAL_QUESTIONS}
              title="Outside your usual workouts, what pulls you in?"
              subtitle="Pick a few"
              options={lifestyleOptions}
              maxSelections={3}
              onNext={handleSelect("lifestyleInterests")}
              sectionTheme="lifestyle"
            />
          )}

          {step === 8 && (
            <SingleSelectStep
              key="anchor"
              questionNumber={6}
              totalQuestions={TOTAL_QUESTIONS}
              title="When you're not at the gym, where does your energy go?"
              options={anchorOptions}
              onNext={handleSelect("energyAnchor")}
              sectionTheme="lifestyle"
            />
          )}

          {step === 9 && (
            <SectionTransition
              key="transition-commonality"
              headline="Last part, what connects you"
              subtitle="Almost there. These help us find your people."
              section="commonality"
              onComplete={next}
            />
          )}

          {step === 10 && (
            <SingleSelectStep
              key="language"
              questionNumber={7}
              totalQuestions={TOTAL_QUESTIONS}
              title="What do you find yourself speaking most?"
              subtitle="Helps conversations feel natural."
              options={languageOptions}
              onNext={handleSelect("language")}
              sectionTheme="commonality"
            />
          )}

          {step === 11 && (
            <SingleSelectStep
              key="city"
              questionNumber={8}
              totalQuestions={TOTAL_QUESTIONS}
              title="What's your story with this city?"
              encouragement="Last one 🏁"
              options={cityOptions}
              onNext={handleSelect("cityTenure")}
              sectionTheme="commonality"
            />
          )}

          {step === 12 && (
            <SummaryStep
              key="summary"
              selections={selections}
              onContinue={next}
              onEditField={handleEditField}
            />
          )}

          {step === 13 && (
            <IdentityRevealStep
              key="reveal"
              selections={selections}
              onFinish={handleFinish}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
