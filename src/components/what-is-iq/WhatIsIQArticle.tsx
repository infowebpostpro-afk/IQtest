'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  ExternalLink,
  Eye,
  FileText,
  FlaskConical,
  Gauge,
  GraduationCap,
  HelpCircle,
  History,
  Info,
  Layers,
  MessageSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import {
  IQDefinitionDiagram,
  IQvsIntelligenceDiagram,
  TheoreticalBellCurveSVG,
} from './WhatIsIQVisuals';

interface CognitiveAbilityRow {
  ability: string;
  involves: string;
  example: string;
  icon: React.ComponentType<{ className?: string }>;
}

const COGNITIVE_ABILITIES: CognitiveAbilityRow[] = [
  {
    ability: 'Fluid reasoning',
    involves: 'Solving unfamiliar problems',
    example: 'Finding the rule in a visual pattern',
    icon: Sparkles,
  },
  {
    ability: 'Verbal comprehension',
    involves: 'Understanding language and concepts',
    example: 'Explaining how two words are related',
    icon: MessageSquare,
  },
  {
    ability: 'Working memory',
    involves: 'Holding and using information briefly',
    example: 'Remembering numbers while rearranging them',
    icon: Layers,
  },
  {
    ability: 'Processing speed',
    involves: 'Performing certain simple tasks efficiently',
    example: 'Quickly matching symbols',
    icon: Gauge,
  },
  {
    ability: 'Visual-spatial ability',
    involves: 'Understanding shapes and spatial relationships',
    example: 'Identifying a rotated object',
    icon: Eye,
  },
  {
    ability: 'Quantitative reasoning',
    involves: 'Understanding numerical relationships',
    example: 'Solving a number sequence',
    icon: Calculator,
  },
];

const REFERENCE_SCORE_ROWS = [
  { score: '70', distance: '2 standard deviations below', percentile: '2.28th' },
  { score: '85', distance: '1 standard deviation below', percentile: '15.87th' },
  { score: '100', distance: 'At the mean', percentile: '50th' },
  { score: '115', distance: '1 standard deviation above', percentile: '84.13th' },
  { score: '130', distance: '2 standard deviations above', percentile: '97.72nd' },
];

const FAQ_ITEMS = [
  {
    question: 'What is IQ in simple words?',
    answer:
      'IQ, or intelligence quotient, is a standardized score describing performance on selected cognitive tasks relative to an appropriate reference group. It provides information about certain reasoning and mental abilities, but it is not a complete measure of everything that makes someone intelligent or capable.',
  },
  {
    question: 'What does IQ stand for?',
    answer:
      'IQ stands for Intelligence Quotient. The name comes from an earlier approach that compared mental age with chronological age. Modern IQ scores are generally based on standardized norms rather than directly using that historical ratio.',
  },
  {
    question: 'What does IQ measure?',
    answer:
      'IQ tests measure selected cognitive abilities, which may include reasoning, verbal comprehension, working memory, processing speed, and visual-spatial skills. The exact combination depends on the assessment. Some tests measure several domains, while shorter quizzes focus on narrower skills.',
  },
  {
    question: 'What is an IQ score?',
    answer:
      "An IQ score is a standardized result from an intelligence assessment. On many modern scales, the reference mean is 100. A score's meaning depends on the assessment, its norms, and its scoring procedures.",
  },
  {
    question: 'What is the average IQ?',
    answer:
      "The reference average on many modern IQ scales is 100. This value is established by the test's standardization process. It should not be confused with the observed average in every country, online dataset, or self-selected group of test takers.",
  },
  {
    question: 'What is considered a good IQ?',
    answer:
      'There is no single score that determines whether a person is capable or successful. On a mean-100, SD-15 scale, scores above 100 are above the reference mean. Their exact descriptive classifications depend on the assessment. IQ should not be treated as a measure of personal worth.',
  },
  {
    question: 'Is IQ 120 a high score?',
    answer:
      'An IQ of 120 is above the reference mean on a conventional scale with mean 100 and standard deviation 15. Under the theoretical normal model, it corresponds to approximately the 90.9th percentile. Actual score interpretation depends on the specific test and its norms.',
  },
  {
    question: 'Is IQ the same as intelligence?',
    answer:
      'No. Intelligence is a broad psychological construct, while IQ is a score from an assessment intended to sample certain cognitive abilities. An IQ score does not directly capture every aspect of creativity, judgment, personality, or practical competence.',
  },
  {
    question: 'How do IQ tests work?',
    answer:
      'IQ tests present cognitive tasks, record performance, and use established scoring procedures to interpret the results. Professionally standardized assessments compare performance with relevant normative samples. The scoring process may combine several subtests rather than simply count correct answers.',
  },
  {
    question: 'Can IQ change over time?',
    answer:
      'IQ scores can change because of development, changes in cognitive performance, health, educational experiences, practice effects, measurement variability, and other factors. Some individuals show relatively stable scores, but IQ should not be treated as an absolutely fixed number throughout life.',
  },
  {
    question: 'Are online IQ tests reliable?',
    answer:
      'Reliability varies widely. Some online assessments may have supporting evidence, while many informal quizzes do not provide sufficient information about standardization or reliability. A result from an unvalidated online quiz should not be assumed to represent a professionally standardized IQ score.',
  },
  {
    question: 'Does a high IQ guarantee success?',
    answer:
      "No. Cognitive abilities can be relevant to learning and problem-solving, but success depends on many additional factors, including opportunity, effort, knowledge, motivation, health, and circumstances. An IQ score cannot guarantee or fully predict an individual's future achievements.",
  },
];

export const WhatIsIQArticle: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const faqButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const handleFaqKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % FAQ_ITEMS.length;
      faqButtonRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + FAQ_ITEMS.length) % FAQ_ITEMS.length;
      faqButtonRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      faqButtonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      faqButtonRefs.current[FAQ_ITEMS.length - 1]?.focus();
    }
  };

  return (
    <article className="w-full space-y-10 sm:space-y-14 text-[#07152F] antialiased">
      {/* =================================================================== */}
      {/* SECTION 1: WHAT DOES IQ STAND FOR?                                  */}
      {/* =================================================================== */}
      <section
        id="what-does-iq-stand-for"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <BookOpen className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Core Definition</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            What Does IQ Stand For?
          </h2>
        </div>

        {/* Highlighted Definition Callout */}
        <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-5 sm:p-6 space-y-4">
          <p className="text-[17px] sm:text-[18px] leading-[1.7] text-[#07152F] font-semibold">
            IQ stands for Intelligence Quotient. It is a standardized score used to describe how a person performed on certain cognitive tasks compared with an appropriate reference group, usually people of a similar age.
          </p>
          <IQDefinitionDiagram />
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            In simple terms, IQ helps answer a question: How does someone&apos;s performance on a particular intelligence assessment compare with the performance of others in the test&apos;s reference population?
          </p>
          <p>
            On many modern intelligence tests, the average standardized IQ score is set at 100. A score above 100 indicates performance above that reference mean, while a score below 100 indicates performance below it.
          </p>
          <p>
            However, IQ is not a percentage of intelligence. A person with an IQ of 120 is not 20% more intelligent than a person with an IQ of 100.
          </p>
          <p>
            An IQ score also does not describe everything about someone&apos;s abilities, personality, creativity, knowledge, or potential.
          </p>
          <p>
            The American Psychological Association defines intelligence quotient as a standardized measure based on psychological testing. The details of what a score represents depend on the assessment used and the evidence supporting its interpretation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              IQ Meaning in Simple Words
            </h3>
            <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Imagine two students completing an appropriately standardized reasoning assessment.
              </p>
              <p>
                One student&apos;s performance is near the average of the relevant age group. The other performs higher than most people in that reference group.
              </p>
              <p>
                Their standardized scores might be 100 and 115, respectively.
              </p>
              <p>
                The numbers summarize their relative performance on the assessment. They do not reveal exactly how either student solves problems in everyday life or how successful they will become.
              </p>
              <p>
                This distinction is important because intelligence testing measures selected abilities under defined conditions—not every quality that makes a person capable.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              Is IQ the Same as Intelligence?
            </h3>
            <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155]">
              <p>Not exactly.</p>
              <p>
                Intelligence is a broad psychological concept that includes abilities involved in learning, reasoning, adapting to unfamiliar problems, and using information.
              </p>
              <p>
                IQ is a score derived from a particular intelligence assessment.
              </p>
              <p>
                A useful comparison is physical fitness and a fitness test. A test can measure important aspects of fitness without capturing everything that contributes to physical performance.
              </p>
              <p>
                Similarly, an IQ assessment can provide meaningful information about selected cognitive abilities without representing every aspect of human intelligence.
              </p>
              <p>
                IQ scores can be useful, but they must be interpreted in context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: WHAT DOES AN IQ TEST MEASURE?                            */}
      {/* =================================================================== */}
      <section
        id="what-does-an-iq-test-measure"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <Brain className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Cognitive Domains</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            What Does an IQ Test Measure?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
            <p>
              An IQ test measures performance on a selection of cognitive tasks.
            </p>
            <p>
              These tasks may involve understanding language, recognizing patterns, solving unfamiliar problems, remembering information, or working efficiently under time constraints.
            </p>
            <p>The exact abilities measured depend on the test.</p>
            <p>
              Some professional intelligence assessments contain multiple subtests designed to evaluate different cognitive domains. A narrower online reasoning quiz may focus mainly on patterns or logic.
            </p>
            <p>
              That difference matters because two assessments can both involve reasoning while providing very different kinds of scores.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-[#F8FBFF] border border-[#E2EAF7] shadow-2xs">
              <img
                src="/images/iq-cognitive-domains.webp"
                alt="Visual overview of cognitive test domains including pattern matrices, spatial blocks, memory nodes, and sequences"
                width={1200}
                height={900}
                loading="lazy"
                className="w-full h-auto object-cover motion-safe:transition-transform motion-safe:duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-[21px] sm:text-[24px] font-bold text-[#07152F]">
            Main Cognitive Abilities Measured by IQ Tests
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-[#E2EAF7]">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-[#F2F7FF] border-b border-[#E2EAF7]">
                  <th className="py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider text-[#07152F]">
                    Cognitive ability
                  </th>
                  <th className="py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider text-[#07152F]">
                    What it involves
                  </th>
                  <th className="py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider text-[#07152F]">
                    Simple example
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2FA] text-[15px] sm:text-[16px] text-[#334155]">
                {COGNITIVE_ABILITIES.map((row) => {
                  const Icon = row.icon;
                  return (
                    <tr key={row.ability} className="hover:bg-[#F8FBFF] transition-colors">
                      <td className="py-4 px-5 font-bold text-[#07152F]">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span>{row.ability}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">{row.involves}</td>
                      <td className="py-4 px-5 text-[#475569]">{row.example}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155] pt-2">
            <p>
              Not every assessment includes all six domains. Some tests combine abilities into broader composite scores, while others report several separate indices.
            </p>
            <p>
              For example, the Wechsler Intelligence Scale for Children, Fifth Edition (WISC-V), provides scores related to verbal comprehension, visual-spatial ability, fluid reasoning, working memory, and processing speed.
            </p>
            <p>
              The Stanford–Binet Intelligence Scales also assess multiple cognitive areas through verbal and nonverbal tasks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              What Is General Intelligence (the G Factor)?
            </h3>
            <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Psychologists have long studied why people who perform well on one cognitive task often tend to perform relatively well on other cognitive tasks.
              </p>
              <p>
                The shared statistical component across different mental tests is commonly called general intelligence, or the g factor.
              </p>
              <p>The concept is associated with psychologist Charles Spearman.</p>
              <p>
                It does not mean every cognitive skill is identical. People may have different strengths in vocabulary, spatial reasoning, memory, or other abilities.
              </p>
              <p>
                Instead, the g factor describes a broad pattern of shared variation in cognitive test performance.
              </p>
              <p>
                Some intelligence assessments attempt to estimate general cognitive ability by combining results from several subtests.
              </p>
              <p>
                A single puzzle or short online quiz cannot automatically provide the same breadth of information as a comprehensive, validated assessment.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              Does IQ Measure Creativity or Emotional Intelligence?
            </h3>
            <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Traditional IQ tests are not designed to measure every human ability.
              </p>
              <p>
                Creativity, emotional awareness, motivation, communication, practical judgment, and social skills involve important characteristics that may not be adequately represented by an IQ score.
              </p>
              <p>
                These abilities can interact with cognitive performance, but they should not be treated as interchangeable with standardized intelligence.
              </p>
              <p>
                A person can perform well on a reasoning assessment while finding certain practical situations difficult.
              </p>
              <p>
                Another person may demonstrate strong creativity, communication, or professional expertise without having an unusually high IQ score.
              </p>
              <p>
                IQ provides information about selected cognitive abilities, not a complete definition of a person&apos;s worth or potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: HOW DO IQ TESTS WORK?                                    */}
      {/* =================================================================== */}
      <section
        id="how-do-iq-tests-work"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <Activity className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Assessment Process</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            How Do IQ Tests Work?
          </h2>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            Modern intelligence tests use carefully designed tasks and scoring procedures.
          </p>
          <p>
            A professionally developed assessment typically involves standardized administration, reliability and validity studies, and a reference sample used to interpret scores.
          </p>
          <p>
            The aim is to compare performance under defined conditions rather than simply assign a number based on how many questions someone answers correctly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Step 1 */}
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#2453FF] text-white text-sm font-black">
              1
            </span>
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Step 1: Complete Cognitive Tasks
            </h3>
            <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155]">
              <p>
                The person answers questions or performs activities designed to sample specific mental abilities.
              </p>
              <p>Depending on the assessment, these might include:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Identifying patterns.</li>
                <li>Solving visual problems.</li>
                <li>Explaining word meanings.</li>
                <li>Remembering sequences.</li>
                <li>Working with numbers.</li>
                <li>Matching symbols.</li>
              </ul>
              <p>
                Some tasks have time limits. Others emphasize accuracy or problem-solving rather than speed.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#2453FF] text-white text-sm font-black">
              2
            </span>
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Step 2: Calculate Raw Performance
            </h3>
            <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155]">
              <p>
                The assessment records the person&apos;s performance according to its scoring rules.
              </p>
              <p>This may produce raw scores for individual subtests.</p>
              <p>
                For example, one task may award points for correct answers, while another may use a more detailed scoring method.
              </p>
              <p>A raw score by itself may have limited meaning.</p>
              <p>
                Getting 18 questions correct does not necessarily tell us whether performance was typical, unusually high, or unusually low for the appropriate reference group.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#2453FF] text-white text-sm font-black">
              3
            </span>
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Step 3: Compare Performance With Norms
            </h3>
            <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155]">
              <p>
                The test&apos;s scoring system compares the raw results with information obtained from its normative sample.
              </p>
              <p>
                A normative sample is the reference group used when developing the test&apos;s score interpretation.
              </p>
              <p>
                For many intelligence assessments, age is an important part of the comparison.
              </p>
              <p>
                A child&apos;s performance is interpreted relative to appropriate child norms rather than being judged directly against the same raw performance expectations as a much older adult.
              </p>
              <p>
                The quality and suitability of the normative sample are essential to accurate interpretation.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#2453FF] text-white text-sm font-black">
              4
            </span>
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Step 4: Convert Results Into Standardized Scores
            </h3>
            <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155]">
              <p>
                The assessment converts performance into scores using its established procedures.
              </p>
              <p>
                Some subtests report scaled scores. Groups of subtests may contribute to index scores or broader composite scores.
              </p>
              <p>
                A full-scale IQ score, where supported, summarizes performance across the particular set of abilities included in that assessment.
              </p>
              <p>The precise conversion is test-specific.</p>
              <p>
                It is not always as simple as multiplying a percentage of correct answers by a fixed number.
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-3 md:col-span-2 lg:col-span-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#2453FF] text-white text-sm font-black">
              5
            </span>
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Step 5: Interpret the Result
            </h3>
            <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155]">
              <p>A professional interpretation may consider:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 list-disc pl-5">
                <li>The overall standardized score.</li>
                <li>Individual cognitive-domain scores.</li>
                <li>Percentile ranks.</li>
                <li>Confidence intervals.</li>
                <li>Differences between subtest performances.</li>
                <li>Testing conditions.</li>
                <li>The purpose of the assessment.</li>
              </ul>
              <p>
                A score should be understood as an estimate with some measurement uncertainty, not a perfectly exact description of intelligence.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-6 space-y-3">
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
            Why Are IQ Scores Compared by Age?
          </h3>
          <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155] max-w-3xl">
            <p>
              Cognitive performance changes throughout development and can vary across adulthood.
            </p>
            <p>
              For example, an average 10-year-old and an average 30-year-old may perform differently on many raw cognitive tasks.
            </p>
            <p>
              Modern age-normed IQ scores account for expected age-related performance differences by using appropriate comparison groups.
            </p>
            <p>
              That is why the reference mean can remain approximately 100 across age groups even though raw cognitive performance is not identical.
            </p>
            <p>
              For a more detailed explanation, visit our{' '}
              <Link
                href="/average-iq-by-age"
                className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                Average IQ by Age
              </Link>{' '}
              guide.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: HOW ARE IQ SCORES CALCULATED?                            */}
      {/* =================================================================== */}
      <section
        id="how-are-iq-scores-calculated"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <BarChart3 className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Statistical Scale</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            How Are IQ Scores Calculated?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
            <p>
              The most important thing to understand about modern IQ scoring is that an IQ score is generally a standardized, norm-referenced score.
            </p>
            <p>
              It is not usually calculated from the percentage of questions answered correctly.
            </p>
            <p>
              On many widely used intelligence scales, the reference mean is 100 and the standard deviation is 15.
            </p>
            <p>
              A standard deviation describes the spread of scores around the mean.
            </p>
            <p>
              Under a theoretical normal distribution with these parameters, scores near 100 are more common than scores far from 100.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-[#F8FBFF] border border-[#E2EAF7] shadow-2xs">
              <img
                src="/images/iq-scoring-scale.webp"
                alt="Analytical psychometric UI illustration showing standardized IQ bell curve geometry and score distribution"
                width={1280}
                height={720}
                loading="lazy"
                className="w-full h-auto object-cover motion-safe:transition-transform motion-safe:duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        <TheoreticalBellCurveSVG />

        <div className="space-y-4">
          <h3 className="text-[21px] sm:text-[24px] font-bold text-[#07152F]">
            What Do Mean 100 and Standard Deviation 15 Mean?
          </h3>
          <p className="text-[16px] sm:text-[17px] text-[#334155]">
            Consider these reference scores:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#E2EAF7]">
            <table className="w-full text-left border-collapse min-w-[480px]">
              <thead>
                <tr className="bg-[#F2F7FF] border-b border-[#E2EAF7]">
                  <th className="py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider text-[#07152F]">
                    IQ score
                  </th>
                  <th className="py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider text-[#07152F]">
                    Distance from mean
                  </th>
                  <th className="py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider text-[#07152F]">
                    Approximate theoretical percentile
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2FA] text-[15px] sm:text-[16px] text-[#334155]">
                {REFERENCE_SCORE_ROWS.map((row) => (
                  <tr
                    key={row.score}
                    className={row.score === '100' ? 'bg-[#F8FBFF] font-semibold' : 'hover:bg-[#F8FBFF]'}
                  >
                    <td className="py-3.5 px-5 font-extrabold text-[#07152F]">{row.score}</td>
                    <td className="py-3.5 px-5">{row.distance}</td>
                    <td className="py-3.5 px-5 font-bold text-[#2453FF]">{row.percentile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155] pt-2">
            <p>
              These percentile values assume a theoretical normal distribution with mean 100 and standard deviation 15.
            </p>
            <p>
              Actual assessment reports may use different score distributions, norms, rounding procedures, and interpretive rules.
            </p>
            <p>
              A score of 115 does not mean the person answered 115 questions correctly or achieved 115% accuracy.
            </p>
            <p>
              It means the score is 15 points above the reference mean on that particular scale.
            </p>
            <p>
              For more detailed score visualization, explore our{' '}
              <Link
                href="/iq-score-chart"
                className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                IQ Score Chart
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              What Is the Difference Between Raw Scores and IQ Scores?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>Suppose two people complete different versions of a reasoning task.</p>
              <p>Person A answers 18 out of 20 questions correctly.</p>
              <p>Person B answers 24 out of 30 questions correctly.</p>
              <p>Those are raw results or accuracy figures.</p>
              <p>
                Neither result can be converted into a scientifically supported IQ value without an appropriate scoring system and normative evidence.
              </p>
              <p>
                Question difficulty, test design, reliability, and the relevant reference group all matter.
              </p>
              <p>For this reason:</p>
              <p>80% accuracy is not the same as IQ 80.</p>
              <p>
                Likewise, receiving 16 correct answers on a short practice assessment cannot automatically establish a standardized IQ score.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              What Is an IQ Percentile?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                A percentile rank indicates the percentage of the reference distribution at or below a particular score, under the relevant scoring model.
              </p>
              <p>
                For example, an IQ of 115 corresponds to approximately the 84th percentile on a theoretical normal scale with mean 100 and standard deviation 15.
              </p>
              <p>
                That means the modeled score is higher than approximately 84% of the reference distribution.
              </p>
              <p>
                It does not mean 84% of the questions were answered correctly.
              </p>
              <p>
                You can explore this statistical relationship using our{' '}
                <Link
                  href="/iq-percentile-calculator"
                  className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  IQ Percentile Calculator
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Is the Old Mental-Age Formula Still Used?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Historically, the intelligence quotient was associated with the formula:
              </p>
              <p className="p-3 rounded-xl bg-white border border-[#DCE7FA] font-mono text-sm font-bold text-[#07152F] text-center">
                IQ = (Mental Age ÷ Chronological Age) × 100
              </p>
              <p>
                Mental age referred to performance compared with the typical performance of children at particular ages.
              </p>
              <p>
                For example, under the historical formula, a child aged 10 with an estimated mental age of 12 would have a ratio IQ of 120.
              </p>
              <p>
                However, this historical approach has important limitations, especially when applied to adults.
              </p>
              <p>
                Modern intelligence assessments commonly use deviation-IQ scoring based on standardized reference distributions rather than directly applying the old mental-age ratio.
              </p>
              <p>
                Therefore, a modern IQ score should not be interpreted as a person&apos;s mental age divided by their actual age.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: WHAT IS AN AVERAGE IQ SCORE?                             */}
      {/* =================================================================== */}
      <section
        id="what-is-an-average-iq-score"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <Scale className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Reference Benchmarks</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            What Is an Average IQ Score?
          </h2>
        </div>

        {/* Clean visual band summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#2453FF]">
              Reference Mean
            </p>
            <p className="text-2xl font-black text-[#07152F] mt-1">100</p>
            <p className="text-xs text-[#475569] mt-1">Standardized center</p>
          </div>
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
              ±1 SD Range (85 – 115)
            </p>
            <p className="text-2xl font-black text-[#07152F] mt-1">~68%</p>
            <p className="text-xs text-[#475569] mt-1">Theoretical normal model</p>
          </div>
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
              ±2 SD Range (70 – 130)
            </p>
            <p className="text-2xl font-black text-[#07152F] mt-1">~95%</p>
            <p className="text-xs text-[#475569] mt-1">Theoretical normal model</p>
          </div>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            On many modern IQ scales, 100 is the reference average IQ score.
          </p>
          <p>
            This mean is established through the assessment&apos;s standardization process.
          </p>
          <p>
            Scores above and below 100 describe relative positions within the relevant scoring system.
          </p>
          <p>
            Under the common theoretical normal model with mean 100 and standard deviation 15, approximately 68% of scores fall between 85 and 115.
          </p>
          <p>Approximately 95% fall between 70 and 130.</p>
          <p>
            These figures describe the mathematical model rather than an original worldwide survey of intelligence scores.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              What Does an IQ Score of 100 Mean?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                An IQ score of 100 generally represents performance near the average of the appropriate normative comparison group.
              </p>
              <p>It does not mean someone has answered every question correctly.</p>
              <p>
                It also does not mean the person has an average level of every possible cognitive ability.
              </p>
              <p>
                A composite score can summarize several domains, and the person&apos;s performance may vary among them.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              What Is Considered a High IQ Score?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                An IQ of 115 is one standard deviation above the mean on an SD-15 scale.
              </p>
              <p>An IQ of 130 is two standard deviations above the mean.</p>
              <p>
                These scores represent increasingly uncommon positions in the theoretical reference distribution.
              </p>
              <p>
                However, labels such as high average, very high, or extremely high depend on the assessment&apos;s own classification system.
              </p>
              <p>
                There is no single universal classification system that should be applied to every test without qualification.
              </p>
              <p>
                A high IQ score is also not a guarantee of academic achievement, career success, or strong performance in every area of life.
              </p>
              <p>
                For a more detailed discussion, see our{' '}
                <Link
                  href="/iq-score-chart"
                  className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  IQ Score Chart
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Why Doesn&apos;t Everyone Have the Same IQ?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>People differ in how they perform on cognitive tasks.</p>
              <p>
                Differences can reflect numerous interacting factors, including development, educational experiences, the abilities sampled by the test, health, testing conditions, and other individual or environmental influences.
              </p>
              <p>IQ scores also contain measurement error.</p>
              <p>
                A test result should therefore be interpreted as an estimate obtained under particular circumstances, not an unchanging personal label.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: IQ VS. INTELLIGENCE: ARE THEY THE SAME THING?            */}
      {/* =================================================================== */}
      <section
        id="iq-vs-intelligence"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <Compass className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Scope &amp; Boundaries</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            IQ vs. Intelligence: Are They the Same Thing?
          </h2>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            Although people frequently use IQ and intelligence as if they mean the same thing, they are not identical.
          </p>
          <p>Intelligence is the broader subject of scientific study.</p>
          <p>IQ is one way of measuring selected aspects of cognitive performance.</p>
          <p>
            The distinction is similar to measuring physical health using a particular set of medical indicators: the measurements can be useful without representing every dimension of health.
          </p>
        </div>

        <IQvsIntelligenceDiagram />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#2453FF]">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                What IQ Scores Can Represent
              </h3>
            </div>
            <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155]">
              <p>
                A well-developed intelligence assessment may provide information about performance in cognitive domains such as reasoning, verbal comprehension, visual-spatial processing, working memory, and processing speed.
              </p>
              <p>
                When supported by strong evidence, such scores can be useful in educational, clinical, and research settings.
              </p>
              <p>
                But the appropriate interpretation depends on the test and its intended use.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#64748B]">
              <XCircle className="w-5 h-5" aria-hidden="true" />
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                What IQ Scores Cannot Fully Capture
              </h3>
            </div>
            <div className="space-y-3 text-[16px] leading-[1.7] text-[#334155]">
              <p>An IQ score does not provide a complete evaluation of:</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 list-disc pl-5">
                <li>Creativity.</li>
                <li>Emotional intelligence.</li>
                <li>Motivation.</li>
                <li>Curiosity.</li>
                <li>Persistence.</li>
                <li>Social understanding.</li>
                <li>Moral judgment.</li>
                <li>Practical experience.</li>
                <li>Personality.</li>
                <li>Personal values.</li>
              </ul>
              <p>
                Some of these characteristics may be important for learning, employment, relationships, and everyday functioning.
              </p>
              <p>
                The fact that an IQ test does not directly measure a characteristic does not make that characteristic unimportant.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
            Does IQ Determine Success in Life?
          </h3>
          <div className="max-w-3xl space-y-3 text-[16px] leading-[1.7] text-[#334155]">
            <p>
              IQ scores can be associated with certain educational and occupational outcomes in research, but an association is not a guarantee for an individual.
            </p>
            <p>
              Success also depends on opportunity, knowledge, motivation, health, training, social circumstances, and the specific demands of a situation.
            </p>
            <p>A single intelligence score cannot predict someone&apos;s entire future.</p>
            <p>
              It is more useful to view IQ as one piece of information about cognitive performance rather than as a complete evaluation of personal potential.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: WHAT ARE THE MAIN TYPES OF IQ TESTS?                     */}
      {/* =================================================================== */}
      <section
        id="what-are-the-main-types-of-iq-tests"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <Layers className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Assessment Instruments</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            What Are the Main Types of IQ Tests?
          </h2>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            Intelligence assessments differ in their target age groups, administration procedures, subtests, and scoring systems.
          </p>
          <p>
            Some are comprehensive professional assessments. Others focus on narrower abilities, such as nonverbal reasoning.
          </p>
          <p>
            Online reasoning quizzes are another category, but they should not automatically be considered equivalent to standardized intelligence assessments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-[#EEF2FF] text-[#2453FF] text-xs font-bold">
              Multi-Domain Clinical
            </span>
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              Wechsler Intelligence Scales
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                The Wechsler family includes widely used assessments for different age groups.
              </p>
              <p>Examples include:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>WAIS: Wechsler Adult Intelligence Scale.</li>
                <li>WISC: Wechsler Intelligence Scale for Children.</li>
              </ul>
              <p>
                These assessments contain multiple subtests and can provide information about different cognitive domains.
              </p>
              <p>
                Depending on the edition and scoring structure, results may include composite scores and a Full Scale IQ.
              </p>
              <p>
                Professional interpretation takes account of the person&apos;s assessment profile and the specific instrument used.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-[#EEF2FF] text-[#2453FF] text-xs font-bold">
              Verbal &amp; Nonverbal
            </span>
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              Stanford–Binet Intelligence Scales
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                The Stanford–Binet is another major family of intelligence assessments.
              </p>
              <p>
                Its historical development is connected to earlier work by Alfred Binet and Théodore Simon, later adapted and extended by Lewis Terman.
              </p>
              <p>
                Modern versions evaluate a range of cognitive abilities using verbal and nonverbal tasks.
              </p>
              <p>
                The assessment is designed for standardized administration and interpretation rather than casual self-scoring.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-[#EEF2FF] text-[#2453FF] text-xs font-bold">
              Nonverbal Pattern Reasoning
            </span>
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              Raven&apos;s Progressive Matrices
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>Raven&apos;s Progressive Matrices use visual patterns and matrices.</p>
              <p>
                A person examines a sequence or arrangement of shapes and selects the missing element according to the underlying rule.
              </p>
              <p>These tasks emphasize nonverbal reasoning.</p>
              <p>
                However, a nonverbal format does not automatically remove every cultural, educational, or contextual influence on performance.
              </p>
              <p>
                Raven&apos;s matrices also should not be treated as interchangeable with every comprehensive intelligence assessment.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-6 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-white text-[#2453FF] border border-[#D4E2FA] text-xs font-bold">
              Informal Practice
            </span>
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
              Online IQ Tests and Practice Quizzes
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Online IQ tests range from informal entertainment quizzes to more carefully developed assessments.
              </p>
              <p>
                Some offer pattern-recognition exercises, numerical problems, or visual reasoning challenges.
              </p>
              <p>
                A short online quiz can be useful for familiarization and practice.
              </p>
              <p>
                But producing a validated standardized IQ score requires more than displaying a set of questions and converting accuracy into a number.
              </p>
              <p>
                Before trusting an online IQ claim, look for transparent information about standardization, reliability, validity, normative samples, and intended uses.
              </p>
              <p>
                Our{' '}
                <Link
                  href="/"
                  className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  Free IQ Test
                </Link>{' '}
                provides an informal reasoning challenge and learning experience. Its results should not be interpreted as a professionally standardized Full Scale IQ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8: WHAT CAN AND CAN'T IQ TESTS TELL YOU?                    */}
      {/* =================================================================== */}
      <section
        id="what-can-and-cant-iq-tests-tell-you"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Measurement Quality</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            What Can and Can&apos;t IQ Tests Tell You?
          </h2>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            The usefulness of an IQ result depends on the quality of the assessment and how its results are interpreted.
          </p>
          <p>Two important concepts are reliability and validity.</p>
          <p>Reliability concerns the consistency or precision of measurement.</p>
          <p>
            Validity concerns whether evidence supports a particular interpretation and use of the score.
          </p>
          <p>
            A test might produce consistent scores without adequately measuring the ability it claims to measure.
          </p>
          <p>
            Likewise, a test may be useful for one purpose but not sufficiently supported for another.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Why Test Reliability Matters
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Consider a person who takes two properly administered versions of an assessment under similar conditions.
              </p>
              <p>
                A reliable test should show an appropriate degree of consistency, allowing for measurement error and other expected variations.
              </p>
              <p>
                But even reliable assessments do not produce perfectly exact measurements.
              </p>
              <p>
                Professional reports may include confidence intervals to express uncertainty around estimated scores.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Why Test Validity Matters
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                A test&apos;s validity evidence should support the conclusions people draw from its results.
              </p>
              <p>
                For example, evidence that a visual puzzle measures a narrow reasoning skill does not automatically justify using it to diagnose a condition or predict someone&apos;s suitability for every job.
              </p>
              <p>
                The Standards for Educational and Psychological Testing, developed by major professional organizations, emphasize the need for evidence supporting intended score interpretations.
              </p>
              <p>
                That is why the purpose of a test matters as much as the number it produces.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#07152F]">
              Are Online IQ Tests Accurate?
            </h3>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Some online assessments may have useful measurement evidence, but many publicly available quizzes do not publish enough information to support standardized IQ interpretation.
              </p>
              <p>Common concerns include:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Unknown normative samples.</li>
                <li>Limited evidence of reliability.</li>
                <li>Unclear score-conversion methods.</li>
                <li>Very short question sets.</li>
                <li>Repeated exposure to the same items.</li>
                <li>Uncontrolled testing conditions.</li>
                <li>Claims that exceed what the test actually measures.</li>
              </ul>
              <p>
                These limitations do not make every online reasoning exercise useless.
              </p>
              <p>
                They mean that practice accuracy should not be confused with a validated IQ estimate.
              </p>
              <p>
                Our detailed guide on Are Online IQ Tests Accurate? examines these issues further.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 9: WHO USES IQ TESTS AND WHY?                               */}
      {/* =================================================================== */}
      <section
        id="who-uses-iq-tests-and-why"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <Award className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Applications</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            Who Uses IQ Tests and Why?
          </h2>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            Intelligence assessments may be used in educational, clinical, and research contexts.
          </p>
          <p>
            The decision to administer a particular test should depend on the purpose of the evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                Educational Assessment
              </h3>
            </div>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                An intelligence assessment may be one part of an evaluation of a student&apos;s learning strengths and needs.
              </p>
              <p>
                For example, an educational psychologist may consider cognitive results alongside academic achievement, developmental history, classroom observations, and other information.
              </p>
              <p>
                A single score should not be used in isolation to make complex educational decisions.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center">
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                Clinical and Psychological Assessment
              </h3>
            </div>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Qualified professionals may use intelligence assessments as part of broader psychological or neuropsychological evaluations.
              </p>
              <p>
                The interpretation may involve cognitive profiles, relevant history, behavioral observations, and other measures.
              </p>
              <p>
                An online IQ quiz should not be used as a substitute for such an evaluation.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center">
                <FlaskConical className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                Scientific Research
              </h3>
            </div>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Researchers use cognitive tests to study topics such as development, aging, individual differences, and relationships among cognitive abilities.
              </p>
              <p>
                For research conclusions to be meaningful, investigators must consider sampling, measurement quality, statistical uncertainty, and the appropriateness of comparisons.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-white text-[#2453FF] border border-[#D4E2FA] flex items-center justify-center">
                <Brain className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                Personal Learning and Practice
              </h3>
            </div>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
              <p>
                Many people take reasoning tests simply because they enjoy solving problems.
              </p>
              <p>
                Practice activities can help users become familiar with patterns, sequences, and spatial tasks.
              </p>
              <p>
                Our{' '}
                <Link
                  href="/iq-practice-questions"
                  className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  IQ Practice Questions
                </Link>{' '}
                and{' '}
                <Link
                  href="/abstract-reasoning-test"
                  className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  Abstract Reasoning Test
                </Link>{' '}
                provide opportunities to explore these problem types.
              </p>
              <p>
                Their results should be interpreted as performance on the particular practice questions, not as complete psychological assessments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 10: HOW DID IQ TESTING BEGIN?                               */}
      {/* =================================================================== */}
      <section
        id="how-did-iq-testing-begin"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <History className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Historical Timeline</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            How Did IQ Testing Begin?
          </h2>
        </div>

        <p className="max-w-3xl text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          The history of IQ testing helps explain why modern scores are called intelligence quotients even though the original quotient formula is no longer the standard approach in many assessments.
        </p>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#D4E2FA] space-y-7">
          {/* 1. Binet & Simon */}
          <div className="relative">
            <span
              className="absolute -left-[33px] sm:-left-[41px] top-1 w-4 h-4 rounded-full bg-[#2453FF] ring-4 ring-[#EEF2FF]"
              aria-hidden="true"
            />
            <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-2.5">
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                Alfred Binet and Théodore Simon
              </h3>
              <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
                <p>
                  In the early twentieth century, Alfred Binet and Théodore Simon developed an influential assessment intended to help identify children who might need additional educational support.
                </p>
                <p>Their work became an important foundation for later intelligence testing.</p>
                <p>
                  The purpose was not simply to assign permanent labels to people, but to develop practical methods for understanding certain learning-related difficulties.
                </p>
              </div>
            </div>
          </div>

          {/* 2. William Stern */}
          <div className="relative">
            <span
              className="absolute -left-[33px] sm:-left-[41px] top-1 w-4 h-4 rounded-full bg-[#2453FF] ring-4 ring-[#EEF2FF]"
              aria-hidden="true"
            />
            <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-2.5">
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                William Stern and the Intelligence Quotient
              </h3>
              <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
                <p>
                  Psychologist William Stern proposed expressing intelligence-related performance as a ratio involving mental age and chronological age.
                </p>
                <p>The historical formula multiplied that ratio by 100.</p>
                <p>This approach contributed to the term intelligence quotient.</p>
                <p>
                  However, the formula became less suitable as researchers developed broader methods for assessing intelligence across different ages.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Lewis Terman */}
          <div className="relative">
            <span
              className="absolute -left-[33px] sm:-left-[41px] top-1 w-4 h-4 rounded-full bg-[#2453FF] ring-4 ring-[#EEF2FF]"
              aria-hidden="true"
            />
            <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-2.5">
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                Lewis Terman and Stanford–Binet
              </h3>
              <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
                <p>
                  Lewis Terman extended and adapted earlier intelligence-testing work, contributing to the Stanford–Binet tradition.
                </p>
                <p>
                  Over time, intelligence assessments became more sophisticated in their standardization, scoring, and intended applications.
                </p>
              </div>
            </div>
          </div>

          {/* 4. David Wechsler */}
          <div className="relative">
            <span
              className="absolute -left-[33px] sm:-left-[41px] top-1 w-4 h-4 rounded-full bg-[#2453FF] ring-4 ring-[#EEF2FF]"
              aria-hidden="true"
            />
            <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 sm:p-6 space-y-2.5">
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
                David Wechsler and Modern IQ Scoring
              </h3>
              <div className="space-y-2.5 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
                <p>
                  David Wechsler contributed substantially to the development of modern intelligence scales.
                </p>
                <p>
                  His work helped establish approaches that interpret performance through standardized reference distributions rather than relying only on historical mental-age ratios.
                </p>
                <p>
                  Today, intelligence testing is supported by a much broader field of psychometrics, including research on reliability, validity, test norms, and measurement uncertainty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 11: FREQUENTLY ASKED QUESTIONS ABOUT IQ                     */}
      {/* =================================================================== */}
      <section
        id="frequently-asked-questions-about-iq"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-6 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <HelpCircle className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            Frequently Asked Questions About IQ
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            const triggerId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-[#E2EAF7] bg-[#F8FBFF] overflow-hidden"
              >
                <h3 className="m-0">
                  <button
                    ref={(el) => {
                      faqButtonRefs.current[idx] = el;
                    }}
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                    onKeyDown={(e) => handleFaqKeyDown(e, idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-[17px] sm:text-[18px] font-bold text-[#07152F] hover:bg-[#F2F7FF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2453FF]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2453FF] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={
                    isOpen
                      ? 'px-5 pb-5 pt-1 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]'
                      : 'hidden'
                  }
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 12: SOURCES AND METHODOLOGY                                 */}
      {/* =================================================================== */}
      <section
        id="sources-and-methodology"
        className="bg-white rounded-3xl border border-[#E2EAF7] p-6 sm:p-10 shadow-xs space-y-7 scroll-mt-24"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#2453FF]">
            <FileText className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>References &amp; Methodology</span>
          </div>
          <h2 className="text-[26px] sm:text-3xl lg:text-[34px] font-extrabold text-[#07152F] tracking-tight leading-tight">
            Sources and Methodology
          </h2>
        </div>

        <div className="max-w-3xl space-y-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#334155]">
          <p>
            This guide explains IQ using established psychological terminology and information from professional assessment sources.
          </p>
          <p>
            Its central distinction is between standardized intelligence scores and informal reasoning practice results.
          </p>
          <p>
            The numerical examples use a theoretical normal model with mean 100 and standard deviation 15, a convention used by several widely established intelligence assessments.
          </p>
          <p>
            These examples are educational illustrations, not original population measurements or interpretations of a particular visitor&apos;s result.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
            Main References
          </h3>

          <ol className="space-y-4">
            <li className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 space-y-2">
              <p className="font-bold text-[#07152F]">
                1. American Psychological Association — Dictionary of Psychology
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                <a
                  href="https://dictionary.apa.org/iq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  <span>IQ definition</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://dictionary.apa.org/deviation-iq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
                >
                  <span>Deviation IQ definition</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-[15px] text-[#475569]">
                Defines intelligence quotient and explains the modern standardized-score approach.
              </p>
            </li>

            <li className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 space-y-2">
              <p className="font-bold text-[#07152F]">
                2. Mensa International — What Is IQ?
              </p>
              <a
                href="https://www.mensa.org/what-is-iq/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                <span>Read Mensa&apos;s explanation</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <p className="text-[15px] text-[#475569]">
                Explains historical mental-age scoring, norming, and the interpretation of IQ distributions.
              </p>
            </li>

            <li className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 space-y-2">
              <p className="font-bold text-[#07152F]">
                3. Pearson — Wechsler Intelligence Scale for Children, Fifth Edition
              </p>
              <a
                href="https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/wisc-v/wisc-v-interpretive-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                <span>Official WISC-V interpretive report</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <p className="text-[15px] text-[#475569]">
                Documents standardized composite scores and comparisons with age-based normative samples.
              </p>
            </li>

            <li className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 space-y-2">
              <p className="font-bold text-[#07152F]">
                4. OpenStax Psychology — Measures of Intelligence
              </p>
              <a
                href="https://openstax.org/books/psychology-2e/pages/7-5-measures-of-intelligence"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                <span>Read the educational chapter</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <p className="text-[15px] text-[#475569]">
                Provides historical context, assessment concepts, and an introduction to psychological measurement.
              </p>
            </li>

            <li className="rounded-2xl bg-[#F8FBFF] border border-[#E2EAF7] p-5 space-y-2">
              <p className="font-bold text-[#07152F]">
                5. Standards for Educational and Psychological Testing
              </p>
              <a
                href="https://www.testingstandards.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                <span>Official standards website</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <p className="text-[15px] text-[#475569]">
                Published through collaboration among the American Educational Research Association, American Psychological Association, and National Council on Measurement in Education. These standards address evidence supporting test-score interpretation and appropriate assessment use.
              </p>
            </li>
          </ol>
        </div>

        <div className="rounded-2xl bg-[#F2F7FF] border border-[#D4E2FA] p-6 space-y-3">
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#07152F]">
            Understanding Our Website&apos;s Practice Tools
          </h3>
          <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.7] text-[#334155]">
            <p>
              TheIQTest.org provides educational reasoning exercises, IQ score visualizations, and related tools to help visitors explore cognitive-testing concepts.
            </p>
            <p>
              An informal quiz result should not be confused with a professionally administered, standardized Full Scale IQ assessment.
            </p>
            <p>
              If you need formal score interpretation for educational, clinical, or other important purposes, use an appropriately qualified assessment professional and the documentation for the specific test.
            </p>
            <p>
              Want to explore reasoning questions? Try our{' '}
              <Link
                href="/"
                className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                Free IQ Test
              </Link>{' '}
              or start with the{' '}
              <Link
                href="/quick-iq-test"
                className="font-bold text-[#2453FF] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] rounded"
              >
                Quick IQ Test
              </Link>{' '}
              for a shorter practice experience.
            </p>
          </div>

          <div className="pt-2 border-t border-[#D4E2FA] flex items-start gap-2.5 text-sm text-[#475569]">
            <Info className="w-4 h-4 text-[#2453FF] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Educational notice: This guide provides general information about intelligence testing. It does not provide individual psychological assessment or diagnosis.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
};

