'use client';

import React, { useState } from 'react';

/**
 * Diagram illustrating how standardized IQ compares task performance
 * against a reference group (normative sample).
 */
export const IQDefinitionDiagram: React.FC = () => {
  return (
    <figure className="bg-[#F8FBFF] rounded-2xl border border-[#DCE7FA] p-4 sm:p-5">
      <svg
        viewBox="0 0 640 160"
        className="w-full h-auto"
        role="img"
        aria-labelledby="iq-def-diagram-title iq-def-diagram-desc"
      >
        <title id="iq-def-diagram-title">
          How Standardized IQ Relates Individual Performance to a Reference Group
        </title>
        <desc id="iq-def-diagram-desc">
          Diagram showing cognitive task performance compared with an age-matched reference group to produce a standardized IQ score centered at 100.
        </desc>

        {/* Box 1: Individual Task Performance */}
        <rect x="12" y="24" width="180" height="104" rx="14" fill="#FFFFFF" stroke="#CBD8F0" strokeWidth="1.5" />
        <text x="102" y="56" textAnchor="middle" fill="#2453FF" fontSize="11" fontWeight="700">
          STEP 1
        </text>
        <text x="102" y="78" textAnchor="middle" fill="#07152F" fontSize="14" fontWeight="800">
          Cognitive Tasks
        </text>
        <text x="102" y="99" textAnchor="middle" fill="#475569" fontSize="11.5">
          Observed performance
        </text>
        <text x="102" y="114" textAnchor="middle" fill="#475569" fontSize="11.5">
          on selected tasks
        </text>

        {/* Arrow 1 -> 2 */}
        <path d="M198 76 L224 76" stroke="#2453FF" strokeWidth="2" strokeLinecap="round" />
        <polygon points="224,71 234,76 224,81" fill="#2453FF" />
        <circle cx="211" cy="76" r="3" fill="#4779FF" className="motion-safe:animate-pulse" />

        {/* Box 2: Reference Group */}
        <rect x="238" y="24" width="180" height="104" rx="14" fill="#FFFFFF" stroke="#CBD8F0" strokeWidth="1.5" />
        <text x="328" y="56" textAnchor="middle" fill="#2453FF" fontSize="11" fontWeight="700">
          COMPARISON
        </text>
        <text x="328" y="78" textAnchor="middle" fill="#07152F" fontSize="14" fontWeight="800">
          Reference Group
        </text>
        <text x="328" y="99" textAnchor="middle" fill="#475569" fontSize="11.5">
          Normative sample
        </text>
        <text x="328" y="114" textAnchor="middle" fill="#475569" fontSize="11.5">
          (often similar age)
        </text>

        {/* Arrow 2 -> 3 */}
        <path d="M424 76 L450 76" stroke="#2453FF" strokeWidth="2" strokeLinecap="round" />
        <polygon points="450,71 460,76 450,81" fill="#2453FF" />
        <circle cx="437" cy="76" r="3" fill="#4779FF" className="motion-safe:animate-pulse" />

        {/* Box 3: Standardized IQ */}
        <rect x="464" y="24" width="164" height="104" rx="14" fill="#EEF2FF" stroke="#2453FF" strokeWidth="1.5" />
        <text x="546" y="56" textAnchor="middle" fill="#2453FF" fontSize="11" fontWeight="700">
          RESULT
        </text>
        <text x="546" y="78" textAnchor="middle" fill="#07152F" fontSize="14" fontWeight="800">
          Standardized IQ
        </text>
        <text x="546" y="99" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="600">
          Reference mean = 100
        </text>
        <text x="546" y="114" textAnchor="middle" fill="#475569" fontSize="11.5">
          Relative scale score
        </text>
      </svg>
    </figure>
  );
};

/**
 * Interactive, mathematically plotted theoretical normal distribution curve
 * (Mean 100, SD 15) across z in [-3, 3] (IQ 55 to 145).
 */
export const TheoreticalBellCurveSVG: React.FC = () => {
  const [selectedIQ, setSelectedIQ] = useState<number>(100);

  const mean = 100;
  const sd = 15;
  const minIQ = 55;
  const maxIQ = 145;
  const xStart = 50;
  const xEnd = 630;
  const yBase = 205;
  const maxPeakHeight = 145;

  const iqToX = (iq: number) => xStart + ((iq - minIQ) / (maxIQ - minIQ)) * (xEnd - xStart);
  const normalDensity = (z: number) => Math.exp(-0.5 * z * z);
  const iqToY = (iq: number) => {
    const z = (iq - mean) / sd;
    return yBase - normalDensity(z) * maxPeakHeight;
  };

  const points: string[] = [];
  for (let iq = minIQ; iq <= maxIQ; iq += 1) {
    points.push(`${iqToX(iq).toFixed(1)},${iqToY(iq).toFixed(1)}`);
  }
  const curvePath = `M ${points.join(' L ')}`;

  const band1Points: string[] = [`${iqToX(85).toFixed(1)},${yBase}`];
  for (let iq = 85; iq <= 115; iq += 1) {
    band1Points.push(`${iqToX(iq).toFixed(1)},${iqToY(iq).toFixed(1)}`);
  }
  band1Points.push(`${iqToX(115).toFixed(1)},${yBase}`);
  const band1Path = `M ${band1Points.join(' L ')} Z`;

  const band2Points: string[] = [`${iqToX(70).toFixed(1)},${yBase}`];
  for (let iq = 70; iq <= 130; iq += 1) {
    band2Points.push(`${iqToX(iq).toFixed(1)},${iqToY(iq).toFixed(1)}`);
  }
  band2Points.push(`${iqToX(130).toFixed(1)},${yBase}`);
  const band2Path = `M ${band2Points.join(' L ')} Z`;

  const markers = [
    { iq: 70, label: '70', sub: '2.28th', sdLabel: '−2 SD' },
    { iq: 85, label: '85', sub: '15.87th', sdLabel: '−1 SD' },
    { iq: 100, label: '100', sub: '50th', sdLabel: 'Mean' },
    { iq: 115, label: '115', sub: '84.13th', sdLabel: '+1 SD' },
    { iq: 130, label: '130', sub: '97.72nd', sdLabel: '+2 SD' },
  ];

  const activeMarker = markers.find((m) => m.iq === selectedIQ) ?? markers[2];

  return (
    <figure className="bg-white rounded-2xl border border-[#E2EAF7] p-4 sm:p-6 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#07152F]">
            Theoretical Normal Distribution (Mean = 100, Standard Deviation = 15)
          </p>
          <p className="text-xs text-[#64748B]">
            Select a benchmark score to inspect its modeled position
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Benchmark IQ score selector">
          {markers.map((m) => {
            const isSelected = m.iq === selectedIQ;
            return (
              <button
                key={m.iq}
                type="button"
                onClick={() => setSelectedIQ(m.iq)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] ${
                  isSelected
                    ? 'bg-[#2453FF] text-white shadow-xs'
                    : 'bg-[#F2F7FF] text-[#1E3A8A] hover:bg-[#E4EEFF]'
                }`}
              >
                IQ {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <svg
        viewBox="0 0 680 265"
        className="w-full h-auto"
        role="img"
        aria-labelledby="bell-curve-title bell-curve-desc"
      >
        <title id="bell-curve-title">
          Theoretical IQ Normal Distribution Bell Curve (Mean 100, SD 15)
        </title>
        <desc id="bell-curve-desc">
          Gaussian curve centered at IQ 100 with standard deviation 15, showing approximate theoretical percentiles at 70 (2.28th), 85 (15.87th), 100 (50th), 115 (84.13th), and 130 (97.72nd).
        </desc>

        <path d={band2Path} fill="#2453FF" fillOpacity="0.08" />
        <path d={band1Path} fill="#2453FF" fillOpacity="0.18" />

        <line x1={xStart} y1={yBase} x2={xEnd} y2={yBase} stroke="#CBD8F0" strokeWidth="1.5" />

        {markers.map((m) => {
          const x = iqToX(m.iq);
          const yTop = iqToY(m.iq);
          const isSelected = m.iq === selectedIQ;
          return (
            <g
              key={m.iq}
              onClick={() => setSelectedIQ(m.iq)}
              className="cursor-pointer"
            >
              <line
                x1={x}
                y1={yTop}
                x2={x}
                y2={yBase}
                stroke={isSelected ? '#2453FF' : '#94A3B8'}
                strokeWidth={isSelected ? '2.5' : '1.2'}
                strokeDasharray={isSelected ? undefined : '4 4'}
              />
              {isSelected && (
                <circle
                  cx={x}
                  cy={yTop}
                  r="9"
                  fill="#2453FF"
                  fillOpacity="0.18"
                  className="motion-safe:animate-pulse"
                />
              )}
              <circle
                cx={x}
                cy={yTop}
                r={isSelected ? '5' : '3.5'}
                fill={isSelected ? '#2453FF' : '#07152F'}
              />
              <text
                x={x}
                y={yBase + 20}
                textAnchor="middle"
                fill={isSelected ? '#2453FF' : '#07152F'}
                fontSize="13"
                fontWeight="800"
              >
                {m.label}
              </text>
              <text
                x={x}
                y={yBase + 36}
                textAnchor="middle"
                fill="#475569"
                fontSize="10.5"
                fontWeight="600"
              >
                {m.sub}
              </text>
            </g>
          );
        })}

        <path d={curvePath} fill="none" stroke="#2453FF" strokeWidth="3" strokeLinecap="round" />

        <text x="340" y="258" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600">
          Standardized IQ Score &amp; Approximate Theoretical Percentile
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#F8FBFF] border border-[#E2EAF7] text-xs sm:text-sm">
        <span className="font-bold text-[#07152F]">
          Selected: IQ {activeMarker.label} ({activeMarker.sdLabel})
        </span>
        <span className="font-semibold text-[#2453FF]">
          Approximate theoretical percentile: {activeMarker.sub}
        </span>
      </div>
    </figure>
  );
};

/**
 * Visual comparison showing Intelligence as the broader construct
 * and IQ as a score derived from selected cognitive tasks.
 */
export const IQvsIntelligenceDiagram: React.FC = () => {
  return (
    <figure className="bg-[#F8FBFF] rounded-2xl border border-[#DCE7FA] p-4 sm:p-5">
      <svg
        viewBox="0 0 640 175"
        className="w-full h-auto"
        role="img"
        aria-labelledby="iq-vs-intel-title iq-vs-intel-desc"
      >
        <title id="iq-vs-intel-title">
          Intelligence Compared With Standardized IQ Scores
        </title>
        <desc id="iq-vs-intel-desc">
          Conceptual diagram showing intelligence as a broad set of human capacities, with IQ scores sampling selected cognitive domains under defined test conditions.
        </desc>

        <rect x="16" y="14" width="608" height="146" rx="18" fill="#FFFFFF" stroke="#CBD8F0" strokeWidth="1.5" />
        <text x="36" y="42" fill="#07152F" fontSize="14" fontWeight="800">
          Intelligence (Broader Psychological Concept)
        </text>
        <text x="36" y="61" fill="#475569" fontSize="11.5">
          Learning, reasoning, adapting, creativity, practical experience, social understanding, motivation
        </text>

        <rect x="36" y="78" width="568" height="66" rx="12" fill="#EEF2FF" stroke="#2453FF" strokeWidth="1.5" />
        <text x="56" y="104" fill="#2453FF" fontSize="13" fontWeight="800">
          IQ Score (Selected Cognitive Assessment Sample)
        </text>
        <text x="56" y="125" fill="#1E3A8A" fontSize="11.5" fontWeight="600">
          Reasoning · Verbal comprehension · Working memory · Processing speed · Visual-spatial tasks
        </text>
      </svg>
    </figure>
  );
};
