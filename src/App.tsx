import { useMemo, useState } from 'react';
import { Header, ActiveView } from './components/Header';
import { ProcessPipeline } from './components/ProcessPipeline';
import { WineTelemetryStrip } from './components/WineTelemetryStrip';
import { StageVisualCard } from './components/StageVisualCard';
import { QuizDeck } from './components/QuizDeck';
import { CompletionReport } from './components/CompletionReport';
import { ProcessGuideView, ShirazProfileView } from './components/ReferenceViews';
import {
  WINEMAKING_STAGES,
  INITIAL_TELEMETRY,
  QuizOption,
  MaturationChoice,
  WineTelemetry,
} from './data/shirazQuizData';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledOptionsMap(): Record<number, QuizOption[]> {
  const map: Record<number, QuizOption[]> = {};
  for (const stage of WINEMAKING_STAGES) {
    map[stage.stepNumber] = shuffleArray(stage.options);
  }
  return map;
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('challenge');
  const [sessionKey, setSessionKey] = useState(0);
  const [highestUnlockedIndex, setHighestUnlockedIndex] = useState(0);
  const [viewedStageIndex, setViewedStageIndex] = useState(0);
  const [solvedSteps, setSolvedSteps] = useState<Set<number>>(() => new Set());
  const [wrongAttemptSteps, setWrongAttemptSteps] = useState<Set<number>>(() => new Set());
  const [selectedOptionByStep, setSelectedOptionByStep] = useState<Record<number, string>>({});
  const [maturationChoice, setMaturationChoice] = useState<MaturationChoice | null>(null);
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  const shuffledOptionsMap = useMemo(() => {
    void sessionKey;
    return buildShuffledOptionsMap();
  }, [sessionKey]);

  const currentStage = WINEMAKING_STAGES[viewedStageIndex];
  const isCurrentStageSolved = solvedSteps.has(currentStage.stepNumber);

  const liveTelemetry: WineTelemetry = useMemo(() => {
    const solvedNumbers = Array.from(solvedSteps).sort((a, b) => a - b);
    if (solvedNumbers.length === 0) {
      return INITIAL_TELEMETRY;
    }

    const latestSolvedStep = solvedNumbers[solvedNumbers.length - 1];
    const latestStage = WINEMAKING_STAGES[latestSolvedStep - 1];
    const base = { ...latestStage.telemetryAfter };

    if (latestSolvedStep >= 7 && maturationChoice) {
      base.maturationVessel =
        maturationChoice === 'oak' ? 'Oak Barrels' : 'Stainless Steel';
      if (latestSolvedStep === 8) {
        base.maturationVessel =
          maturationChoice === 'oak'
            ? 'Oak Barrels · Bottled'
            : 'Stainless Steel · Bottled';
      }
    }

    return base;
  }, [solvedSteps, maturationChoice]);

  const firstTryCount = useMemo(() => {
    let count = 0;
    for (const stepNum of solvedSteps) {
      if (!wrongAttemptSteps.has(stepNum)) {
        count += 1;
      }
    }
    return count;
  }, [solvedSteps, wrongAttemptSteps]);

  const handleRestart = () => {
    setSessionKey((prev) => prev + 1);
    setHighestUnlockedIndex(0);
    setViewedStageIndex(0);
    setSolvedSteps(new Set());
    setWrongAttemptSteps(new Set());
    setSelectedOptionByStep({});
    setMaturationChoice(null);
    setIsQuizComplete(false);
    setActiveView('challenge');
  };

  const handleSelectOption = (option: QuizOption) => {
    const stepNum = currentStage.stepNumber;
    if (solvedSteps.has(stepNum)) return;

    setSelectedOptionByStep((prev) => ({
      ...prev,
      [stepNum]: option.id,
    }));

    if (option.isCorrect) {
      setSolvedSteps((prev) => {
        const next = new Set(prev);
        next.add(stepNum);
        return next;
      });
    } else {
      setWrongAttemptSteps((prev) => {
        const next = new Set(prev);
        next.add(stepNum);
        return next;
      });
    }
  };

  const handleAdvanceStage = () => {
    const isFinal = viewedStageIndex === WINEMAKING_STAGES.length - 1;
    if (isFinal) {
      setIsQuizComplete(true);
      return;
    }

    const nextIndex = viewedStageIndex + 1;
    if (nextIndex > highestUnlockedIndex) {
      setHighestUnlockedIndex(nextIndex);
    }
    setViewedStageIndex(nextIndex);
  };

  const handleReviewStageFromReport = (index: number) => {
    setIsQuizComplete(false);
    setViewedStageIndex(index);
    setActiveView('challenge');
  };

  const visualTitle = isCurrentStageSolved
    ? `${currentStage.stepNumber < 10 ? `0${currentStage.stepNumber}` : currentStage.stepNumber}. ${currentStage.name}`
    : currentStage.stepNumber === 1
      ? 'WSET Level 1 Shiraz Winemaking Challenge'
      : `Stage 0${currentStage.stepNumber} Decision`;

  const visualCaption = isCurrentStageSolved
    ? currentStage.imageCaption
    : currentStage.stepNumber === 1
      ? 'Select the correct starting step in the vineyard to begin crafting your Shiraz.'
      : 'Choose the next stage in the red winemaking process to unlock this step.';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeView={activeView}
        onSelectView={(view) => {
          setActiveView(view);
        }}
        onRestart={handleRestart}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeView === 'process' && (
          <ProcessGuideView onBackToChallenge={() => setActiveView('challenge')} />
        )}

        {activeView === 'profile' && (
          <ShirazProfileView onBackToChallenge={() => setActiveView('challenge')} />
        )}

        {activeView === 'challenge' && isQuizComplete && maturationChoice && (
          <CompletionReport
            maturationChoice={maturationChoice}
            firstTryCount={firstTryCount}
            totalStages={WINEMAKING_STAGES.length}
            onChangeMaturation={setMaturationChoice}
            onRestart={handleRestart}
            onReviewStage={handleReviewStageFromReport}
          />
        )}

        {activeView === 'challenge' && !isQuizComplete && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <StageVisualCard
                  imageUrl={currentStage.imageUrl}
                  imageAlt={currentStage.imageAlt}
                  kicker={`WSET Level 1 · Stage ${currentStage.stepNumber} of 8`}
                  title={visualTitle}
                  caption={visualCaption}
                />

                <ProcessPipeline
                  stages={WINEMAKING_STAGES}
                  highestUnlockedIndex={highestUnlockedIndex}
                  viewedStageIndex={viewedStageIndex}
                  solvedSteps={solvedSteps}
                  maturationChoice={maturationChoice}
                  onSelectStage={(idx) => setViewedStageIndex(idx)}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <QuizDeck
                  stage={currentStage}
                  shuffledOptions={shuffledOptionsMap[currentStage.stepNumber]}
                  selectedOptionId={selectedOptionByStep[currentStage.stepNumber] ?? null}
                  isStageSolved={isCurrentStageSolved}
                  maturationChoice={maturationChoice}
                  isFinalStage={viewedStageIndex === WINEMAKING_STAGES.length - 1}
                  isQuizComplete={
                    solvedSteps.size === WINEMAKING_STAGES.length && maturationChoice !== null
                  }
                  onSelectOption={handleSelectOption}
                  onSelectMaturation={setMaturationChoice}
                  onAdvanceStage={handleAdvanceStage}
                />
              </div>
            </div>

            <WineTelemetryStrip telemetry={liveTelemetry} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>Shiraz Cellar Lab</span>
          <span>WSET Level 1 Red Winemaking Study Challenge</span>
        </div>
      </footer>
    </div>
  );
}
