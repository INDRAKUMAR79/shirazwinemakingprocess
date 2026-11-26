import React from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, Check } from 'lucide-react';
import {
  WinemakingStage,
  QuizOption,
  MaturationChoice,
  MATURATION_OPTIONS,
} from '../data/shirazQuizData';

interface QuizDeckProps {
  stage: WinemakingStage;
  shuffledOptions: QuizOption[];
  selectedOptionId: string | null;
  isStageSolved: boolean;
  maturationChoice: MaturationChoice | null;
  isFinalStage: boolean;
  isQuizComplete: boolean;
  onSelectOption: (option: QuizOption) => void;
  onSelectMaturation: (choice: MaturationChoice) => void;
  onAdvanceStage: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const QuizDeck: React.FC<QuizDeckProps> = ({
  stage,
  shuffledOptions,
  selectedOptionId,
  isStageSolved,
  maturationChoice,
  isFinalStage,
  isQuizComplete,
  onSelectOption,
  onSelectMaturation,
  onAdvanceStage,
}) => {
  const selectedOption = shuffledOptions.find((opt) => opt.id === selectedOptionId) || null;
  const requiresMaturationChoice = stage.id === 'maturation';
  const canAdvance =
    isStageSolved && (!requiresMaturationChoice || maturationChoice !== null);

  return (
    <section
      aria-label={`Stage ${stage.stepNumber} question`}
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
          <span className="font-mono tabular-nums font-medium">
            Stage {stage.stepNumber} of 8
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{stage.category}</span>
          {isStageSolved && (
            <>
              <span aria-hidden="true" className="ml-auto">
                ·
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Completed</span>
              </span>
            </>
          )}
        </div>

        <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 text-balance leading-snug">
          {stage.question}
        </h1>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
          {stage.contextPrompt}
        </p>

        <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Answer options">
          {shuffledOptions.map((option, idx) => {
            const isSelected = selectedOptionId === option.id;
            const showAsCorrect = isSelected && option.isCorrect;
            const showAsIncorrect = isSelected && !option.isCorrect;

            let cardStyle =
              'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70 text-slate-900';
            if (showAsCorrect || (isStageSolved && option.isCorrect)) {
              cardStyle = 'bg-emerald-50/70 border-emerald-600 text-slate-900';
            } else if (showAsIncorrect) {
              cardStyle = 'bg-amber-50/80 border-amber-600 text-slate-900';
            }

            return (
              <button
                key={option.id}
                type="button"
                disabled={isStageSolved}
                onClick={() => onSelectOption(option)}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3 min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-900 ${cardStyle} ${
                  isStageSolved ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                    showAsCorrect || (isStageSolved && option.isCorrect)
                      ? 'bg-emerald-700 text-white'
                      : showAsIncorrect
                        ? 'bg-amber-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="text-sm font-medium leading-snug flex-1">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        {(selectedOption || isStageSolved) && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 p-4 rounded-lg border text-sm leading-relaxed ${
              isStageSolved
                ? 'bg-emerald-50/60 border-emerald-200 text-slate-800'
                : 'bg-amber-50/70 border-amber-200 text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold mb-1">
              {isStageSolved ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span className="text-emerald-800">Correct</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span className="text-amber-800">Try Again</span>
                </>
              )}
            </div>
            <p className="text-slate-700">
              {isStageSolved
                ? shuffledOptions.find((o) => o.isCorrect)?.feedback
                : selectedOption?.feedback}
            </p>
            {isStageSolved && (
              <p className="mt-2 pt-2 border-t border-emerald-200/80 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">WSET Level 1 Note: </span>
                {stage.wsetTakeaway}
              </p>
            )}
          </div>
        )}

        {requiresMaturationChoice && isStageSolved && (
          <div className="mt-5 pt-5 border-t border-slate-200">
            <h2 className="font-sans text-sm font-semibold text-slate-900 mb-1">
              Choose Your Maturation Vessel
            </h2>
            <p className="text-xs text-slate-600 mb-3">
              Select how you want to mature your Shiraz before bottling. Both are valid WSET Level 1 styles.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(['stainless', 'oak'] as MaturationChoice[]).map((choiceKey) => {
                const detail = MATURATION_OPTIONS[choiceKey];
                const isChosen = maturationChoice === choiceKey;
                return (
                  <button
                    key={choiceKey}
                    type="button"
                    onClick={() => onSelectMaturation(choiceKey)}
                    className={`text-left p-3.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-900 ${
                      isChosen
                        ? 'bg-rose-950/5 border-rose-900 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-slate-900">
                        {detail.title}
                      </span>
                      {isChosen && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-900">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Selected</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mb-2">{detail.subtitle}</p>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {detail.tastingImpact.slice(0, 2).map((point) => (
                        <li key={point} className="leading-snug">
                          · {point}
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
        <span className="text-xs text-slate-500">
          {!isStageSolved
            ? 'Select the correct stage to proceed'
            : requiresMaturationChoice && !maturationChoice
              ? 'Select stainless steel or oak barrels'
              : 'Ready for the next stage'}
        </span>

        <button
          type="button"
          disabled={!canAdvance}
          onClick={onAdvanceStage}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-900 focus-visible:ring-offset-2 ${
            canAdvance
              ? 'bg-rose-950 hover:bg-rose-900 text-white'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>
            {isFinalStage
              ? isQuizComplete
                ? 'View Tasting Report'
                : 'Finish & Bottle Wine'
              : `Continue to Stage ${stage.stepNumber + 1}`}
          </span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
