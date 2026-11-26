import React from 'react';
import { WineTelemetry } from '../data/shirazQuizData';

interface WineTelemetryStripProps {
  telemetry: WineTelemetry;
}

export const WineTelemetryStrip: React.FC<WineTelemetryStripProps> = ({ telemetry }) => {
  const metrics = [
    { label: 'Grape & Climate', value: telemetry.climateAndGrape },
    { label: 'Alcohol (ABV)', value: telemetry.alcoholPercent },
    { label: 'Tannin & Colour', value: telemetry.tanninAndColour },
    { label: 'Maturation Vessel', value: telemetry.maturationVessel },
  ];

  return (
    <section
      aria-label="Current wine state"
      className="grid grid-cols-2 lg:grid-cols-4 gap-3"
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="bg-white border border-slate-200 rounded-xl px-4 py-3.5"
        >
          <p className="text-xs text-slate-500 mb-1 truncate">{metric.label}</p>
          <p className="font-mono text-xs sm:text-sm font-semibold text-slate-900 tabular-nums truncate">
            {metric.value}
          </p>
        </div>
      ))}
    </section>
  );
};
