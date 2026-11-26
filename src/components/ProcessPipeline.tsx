import React from 'react';
import { Check, Lock, ArrowRight } from 'lucide-react';
import { WinemakingStage, MaturationChoice } from '../data/shirazQuizData';

interface ProcessPipelineProps {
  stages: WinemakingStage[];
  highestUnlockedIndex: number;
  viewedStageIndex: number;
  solvedSteps: Set<number>;
  maturationChoice: MaturationChoice | null;
  onSelectStage: (index: number) => void;
}

export const ProcessPipeline: React.FC<ProcessPipelineProps> = ({
  stages,
  highestUnlockedIndex,
  viewedStageIndex,
  solvedSteps,
  maturationChoice,
  onSelectStage,
}) => {
  return (
    <section
      aria-label="Shiraz winemaking stages"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="font-sans text-sm font-semibold text-slate-900">
          Winemaking Sequence
        </h2>
        <p className="text-xs text-slate-500 font-mono tabular-nums">
          {solvedSteps.size} of {stages.length} stages completed
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {stages.map((stage, idx) => {
          const isSolved = solvedSteps.has(stage.stepNumber);
          const isCurrentTarget = idx === highestUnlockedIndex && !isSolved;
          const isLocked = idx > highestUnlockedIndex;
          const isViewing = idx === viewedStageIndex;
          const canClick = !isLocked;

          let displayTitle = `Step 0${stage.stepNumber}`;
          if (isSolved) {
            displayTitle =
              stage.id === 'maturation' && maturationChoice
                ? `Maturation · ${maturationChoice === 'oak' ? 'Oak' : 'Steel'}`
                : stage.shortName;
          } else if (isCurrentTarget) {
            displayTitle = stage.stepNumber === 1 ? 'First Step?' : 'Next Step?';
          }

          return (
            <button
              key={stage.id}
              type="button"
              disabled={!canClick}
              onClick={() => canClick && onSelectStage(idx)}
              className={`group relative flex flex-col justify-between text-left p-3 rounded-lg border transition-colors min-h-[74px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-900 ${
                isViewing
                  ? 'bg-rose-950/5 border-rose-900 text-slate-900'
                  : isSolved
                    ? 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900'
                    : isCurrentTarget
                      ? 'bg-white border-rose-900/40 text-slate-900'
                      : 'bg-slate-50/60 border-slate-200/80 text-slate-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="font-mono text-xs tabular-nums font-medium text-slate-500">
                  0{stage.stepNumber}
                </span>
                {isSolved ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Done</span>
                  </span>
                ) : isCurrentTarget ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-900">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Active</span>
                  </span>
                ) : (
                  <Lock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                )}
              </div>

              <span
                className={`mt-2 text-xs sm:text-sm font-semibold truncate ${
                  isLocked ? 'text-slate-400' : 'text-slate-900'
                }`}
                title={displayTitle}
              >
                {displayTitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
