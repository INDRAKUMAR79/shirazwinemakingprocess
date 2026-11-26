import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { WINEMAKING_STAGES, MATURATION_OPTIONS } from '../data/shirazQuizData';

interface ReferenceViewProps {
  onBackToChallenge: () => void;
}

export const ProcessGuideView: React.FC<ReferenceViewProps> = ({ onBackToChallenge }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500 mb-1">WSET Level 1 · Red Winemaking Reference</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            How Red Shiraz Wine Is Made
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackToChallenge}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-rose-950 hover:bg-rose-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Quiz</span>
        </button>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {WINEMAKING_STAGES.map((stage) => (
          <div
            key={stage.id}
            className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
          >
            <div className="md:col-span-4 flex items-baseline gap-3">
              <span className="font-mono text-sm font-semibold text-rose-900 tabular-nums">
                0{stage.stepNumber}.
              </span>
              <div>
                <h2 className="font-sans text-base font-semibold text-slate-900">
                  {stage.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{stage.category}</p>
              </div>
            </div>
            <p className="md:col-span-8 text-sm text-slate-600 leading-relaxed">
              {stage.wsetTakeaway}
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(['stainless', 'oak'] as const).map((key) => {
          const item = MATURATION_OPTIONS[key];
          return (
            <div
              key={key}
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
            >
              <p className="text-xs text-slate-500 mb-1">Maturation Choice</p>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {item.vesselSummary}
              </p>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {item.tastingImpact.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export const ShirazProfileView: React.FC<ReferenceViewProps> = ({ onBackToChallenge }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500 mb-1">WSET Level 1 · Principal Black Grape</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            Shiraz / Syrah Varietal Profile
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackToChallenge}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-rose-950 hover:bg-rose-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Quiz</span>
        </button>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 mb-3">
            Climate & Growing Needs
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Shiraz (known as Syrah in France) is a thick-skinned black grape variety. It needs a
            moderate to warm climate with reliable sunlight to ripen sugars and tannins fully
            before September harvest in the Northern Hemisphere.
          </p>
          <dl className="space-y-3 pt-4 border-t border-slate-100 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Moderate Climate Example</dt>
              <dd className="font-medium text-slate-900 mt-0.5">
                Northern Rhône (France) — medium to full body, fresh blackberry & cracked black pepper
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Warm Climate Example</dt>
              <dd className="font-medium text-slate-900 mt-0.5">
                Barossa Valley (Australia) — full-bodied, rich ripe black plum, jammy dark fruit & spice
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 mb-3">
            Key WSET Level 1 Characteristics
          </h2>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <dt className="text-xs text-slate-500">Sweetness</dt>
              <dd className="font-semibold text-slate-900 mt-1">Dry</dd>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <dt className="text-xs text-slate-500">Body</dt>
              <dd className="font-semibold text-slate-900 mt-1">Full-bodied</dd>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <dt className="text-xs text-slate-500">Tannins</dt>
              <dd className="font-semibold text-slate-900 mt-1">High</dd>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <dt className="text-xs text-slate-500">Acidity</dt>
              <dd className="font-semibold text-slate-900 mt-1">Medium</dd>
            </div>
          </dl>
          <div className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
            <p>
              <span className="font-semibold text-slate-900">Fruit & Spice Aromas: </span>
              Blackberry, black plum, black cherry, and black pepper.
            </p>
            <p>
              <span className="font-semibold text-slate-900">Oak Barrel Aromas (optional): </span>
              Vanilla, toast, clove, cedar, and smoke.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
