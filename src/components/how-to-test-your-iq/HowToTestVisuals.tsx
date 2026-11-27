'use client';

import React from 'react';

/**
 * Diagram illustrating three common IQ testing pathways:
 * Online Practice, Professional Assessment, and High-IQ Society Testing.
 */
export const TestingPathwaysDiagram: React.FC = () => {
  return (
    <figure className="bg-[#F8FBFF] rounded-2xl border border-[#DCE7FA] p-4 sm:p-5">
      <svg
        viewBox="0 0 720 170"
        className="w-full h-auto"
        role="img"
        aria-labelledby="testing-pathways-title testing-pathways-desc"
      >
        <title id="testing-pathways-title">
          Three Common IQ Testing Pathways
        </title>
        <desc id="testing-pathways-desc">
          Diagram showing three pathways for testing IQ: online reasoning practice for curiosity and learning, professional psychological assessment for formal evaluation, and supervised high-IQ society testing for membership qualification.
        </desc>

        {/* Box 1: Online Practice */}
        <rect x="12" y="18" width="216" height="130" rx="14" fill="#FFFFFF" stroke="#CBD8F0" strokeWidth="1.5" />
        <text x="120" y="46" textAnchor="middle" fill="#2453FF" fontSize="10.5" fontWeight="700">
          PATHWAY 1
        </text>
        <text x="120" y="68" textAnchor="middle" fill="#07152F" fontSize="13.5" fontWeight="800">
          Online Practice Test
        </text>
        <text x="120" y="90" textAnchor="middle" fill="#475569" fontSize="11">
          Curiosity &amp; learning
        </text>
        <text x="120" y="106" textAnchor="middle" fill="#475569" fontSize="11">
          Accuracy results
        </text>
        <text x="120" y="122" textAnchor="middle" fill="#475569" fontSize="11">
          Explanations
        </text>

        {/* Arrow 1 → 2 */}
        <path d="M234 83 L248 83" stroke="#2453FF" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="248,78 258,83 248,88" fill="#2453FF" />
        <circle cx="241" cy="83" r="2.5" fill="#4779FF" className="motion-safe:animate-pulse" />

        {/* Box 2: Professional Assessment */}
        <rect x="262" y="18" width="216" height="130" rx="14" fill="#EEF2FF" stroke="#2453FF" strokeWidth="1.5" />
        <text x="370" y="46" textAnchor="middle" fill="#2453FF" fontSize="10.5" fontWeight="700">
          PATHWAY 2
        </text>
        <text x="370" y="68" textAnchor="middle" fill="#07152F" fontSize="13.5" fontWeight="800">
          Professional Assessment
        </text>
        <text x="370" y="90" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="600">
          Formal cognitive evaluation
        </text>
        <text x="370" y="106" textAnchor="middle" fill="#475569" fontSize="11">
          Standardized scores
        </text>
        <text x="370" y="122" textAnchor="middle" fill="#475569" fontSize="11">
          Professional interpretation
        </text>

        {/* Arrow 2 → 3 */}
        <path d="M484 83 L498 83" stroke="#2453FF" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="498,78 508,83 498,88" fill="#2453FF" />
        <circle cx="491" cy="83" r="2.5" fill="#4779FF" className="motion-safe:animate-pulse" />

        {/* Box 3: High-IQ Society */}
        <rect x="512" y="18" width="196" height="130" rx="14" fill="#FFFFFF" stroke="#CBD8F0" strokeWidth="1.5" />
        <text x="610" y="46" textAnchor="middle" fill="#2453FF" fontSize="10.5" fontWeight="700">
          PATHWAY 3
        </text>
        <text x="610" y="68" textAnchor="middle" fill="#07152F" fontSize="13.5" fontWeight="800">
          High-IQ Society Test
        </text>
        <text x="610" y="90" textAnchor="middle" fill="#475569" fontSize="11">
          Membership qualification
        </text>
        <text x="610" y="106" textAnchor="middle" fill="#475569" fontSize="11">
          Eligibility determination
        </text>
        <text x="610" y="122" textAnchor="middle" fill="#475569" fontSize="11">
          Under society rules
        </text>
      </svg>
    </figure>
  );
};

/**
 * Visual showing the three pillars of test credibility:
 * Norms, Reliability, and Validity.
 */
export const CredibilityTriadSVG: React.FC = () => {
  return (
    <figure className="bg-white rounded-2xl border border-[#E2EAF7] p-4 sm:p-5 shadow-2xs">
      <svg
        viewBox="0 0 680 165"
        className="w-full h-auto"
        role="img"
        aria-labelledby="credibility-triad-title credibility-triad-desc"
      >
        <title id="credibility-triad-title">
          Three Pillars of Test Credibility
        </title>
        <desc id="credibility-triad-desc">
          Diagram showing the three concepts that determine test credibility: Norms (reference information for interpreting performance), Reliability (consistency of scores), and Validity (evidence supporting interpretations).
        </desc>

        {/* Box 1: Norms */}
        <rect x="12" y="14" width="210" height="136" rx="14" fill="#EEF2FF" stroke="#2453FF" strokeWidth="1.5" />
        <text x="117" y="42" textAnchor="middle" fill="#2453FF" fontSize="11" fontWeight="700">
          NORMS
        </text>
        <text x="117" y="64" textAnchor="middle" fill="#07152F" fontSize="13" fontWeight="800">
          Reference Information
        </text>
        <text x="117" y="86" textAnchor="middle" fill="#475569" fontSize="11">
          Performance compared to
        </text>
        <text x="117" y="102" textAnchor="middle" fill="#475569" fontSize="11">
          an appropriate
        </text>
        <text x="117" y="118" textAnchor="middle" fill="#475569" fontSize="11">
          comparison group
        </text>

        {/* Connector dots */}
        <circle cx="232" cy="82" r="3" fill="#2453FF" fillOpacity="0.3" />
        <circle cx="244" cy="82" r="2" fill="#2453FF" fillOpacity="0.5" />
        <circle cx="254" cy="82" r="3" fill="#2453FF" fillOpacity="0.3" />

        {/* Box 2: Reliability */}
        <rect x="264" y="14" width="180" height="136" rx="14" fill="#FFFFFF" stroke="#CBD8F0" strokeWidth="1.5" />
        <text x="354" y="42" textAnchor="middle" fill="#2453FF" fontSize="11" fontWeight="700">
          RELIABILITY
        </text>
        <text x="354" y="64" textAnchor="middle" fill="#07152F" fontSize="13" fontWeight="800">
          Score Consistency
        </text>
        <text x="354" y="86" textAnchor="middle" fill="#475569" fontSize="11">
          Evidence about the
        </text>
        <text x="354" y="102" textAnchor="middle" fill="#475569" fontSize="11">
          consistency or precision
        </text>
        <text x="354" y="118" textAnchor="middle" fill="#475569" fontSize="11">
          of test scores
        </text>

        {/* Connector dots */}
        <circle cx="454" cy="82" r="3" fill="#2453FF" fillOpacity="0.3" />
        <circle cx="466" cy="82" r="2" fill="#2453FF" fillOpacity="0.5" />
        <circle cx="476" cy="82" r="3" fill="#2453FF" fillOpacity="0.3" />

        {/* Box 3: Validity */}
        <rect x="486" y="14" width="182" height="136" rx="14" fill="#EEF2FF" stroke="#2453FF" strokeWidth="1.5" />
        <text x="577" y="42" textAnchor="middle" fill="#2453FF" fontSize="11" fontWeight="700">
          VALIDITY
        </text>
        <text x="577" y="64" textAnchor="middle" fill="#07152F" fontSize="13" fontWeight="800">
          Interpretation Evidence
        </text>
        <text x="577" y="86" textAnchor="middle" fill="#475569" fontSize="11">
          Evidence supporting
        </text>
        <text x="577" y="102" textAnchor="middle" fill="#475569" fontSize="11">
          particular interpretations
        </text>
        <text x="577" y="118" textAnchor="middle" fill="#475569" fontSize="11">
          and uses of test scores
        </text>
      </svg>
    </figure>
  );
};

