import React, { useState } from 'react';
import { Award, RotateCcw, Wine } from 'lucide-react';
import {
  MaturationChoice,
  MATURATION_OPTIONS,
  WINEMAKING_STAGES,
} from '../data/shirazQuizData';

interface CompletionReportProps {
  maturationChoice: MaturationChoice;
  firstTryCount: number;
  totalStages: number;
  onChangeMaturation: (choice: MaturationChoice) => void;
  onRestart: () => void;
  onReviewStage: (index: number) => void;
}

export const CompletionReport: React.FC<CompletionReportProps> = ({
  maturationChoice,
  firstTryCount,
  totalStages,
  onChangeMaturation,
  onRestart,
  onReviewStage,
}) => {
  const [imgError, setImgError] = useState(false);
  const selectedMaturation = MATURATION_OPTIONS[maturationChoice];
  const accuracyPercent = Math.round((firstTryCount / totalStages) * 100);
  const { wsetProfile } = selectedMaturation;

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative bg-slate-900 min-h-[260px]">
            {!imgError ? (
              <img
                src="/src/assets/images/shiraz_bottling_glass_1795660921644.jpg"
                alt="Bottled Shiraz wine beside a tasting glass on limestone"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-rose-950 text-white p-8">
                <Wine className="w-10 h-10 text-rose-200 mb-2" aria-hidden="true" />
                <p className="font-display text-lg font-semibold">Bottled Shiraz</p>
              </div>
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs text-slate-200 font-medium mb-1">
                Winemaking Complete · Bottled
              </p>
              <h1 className="font-display text-2xl font-bold text-white text-balance">
                {wsetProfile.styleName}
              </h1>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    WSET Level 1 Shiraz Challenge Result
                  </p>
                  <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                    <Award className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>All 8 stages completed from vineyard to bottle</span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs text-slate-500">First-Try Accuracy</p>
                  <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                    {firstTryCount} / {totalStages} ({accuracyPercent}%)
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h2 className="font-sans text-sm font-semibold text-slate-900">
                    Systematic Approach to Tasting Profile
                  </h2>

                  <div
                    className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                    role="group"
                    aria-label="Compare maturation style"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeMaturation('stainless')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        maturationChoice === 'stainless'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Stainless Steel
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeMaturation('oak')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        maturationChoice === 'oak'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Oak Barrels
                    </button>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {wsetProfile.summaryNote}
                </p>

                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm pt-4 border-t border-slate-100">
                  <div>
                    <dt className="text-xs text-slate-500">Appearance</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">{wsetProfile.appearance}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Sweetness</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">{wsetProfile.sweetness}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Body & Acidity</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">
                      {wsetProfile.body} · {wsetProfile.acidity} acid
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Tannin</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">{wsetProfile.tannin}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Primary Flavours</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">
                      {wsetProfile.primaryFlavours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Oak Influence</dt>
                    <dd className="font-medium text-slate-900 mt-0.5">{wsetProfile.oakFlavours}</dd>
                  </div>
                </dl>

                <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Food Pairing Idea: </span>
                  {wsetProfile.foodPairing}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Toggle Stainless Steel vs. Oak Barrels above to compare how maturation shapes Shiraz.
              </p>
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-rose-950 hover:bg-rose-900 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retake Challenge</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Your Completed 8-Stage Shiraz Sequence
          </h2>
          <span className="text-xs text-slate-500">
            Click any stage to review its WSET Level 1 takeaway
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {WINEMAKING_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => onReviewStage(idx)}
              className="text-left p-3.5 rounded-lg border border-slate-200 hover:border-rose-900/50 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-900"
            >
              <p className="font-mono text-xs text-slate-500 tabular-nums mb-1">
                0{stage.stepNumber} · {stage.category}
              </p>
              <p className="text-sm font-semibold text-slate-900">
                {stage.id === 'maturation'
                  ? `Maturation (${maturationChoice === 'oak' ? 'Oak Barrels' : 'Stainless Steel'})`
                  : stage.name}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
