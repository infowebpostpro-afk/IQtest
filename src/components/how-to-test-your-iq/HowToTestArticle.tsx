'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  Compass,
  ExternalLink,
  Eye,
  FileText,
  Gauge,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  Layers,
  ListChecks,
  Monitor,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
  XCircle,
} from 'lucide-react';
import { TestingPathwaysDiagram, CredibilityTriadSVG } from './HowToTestVisuals';

/* ========================================================================= */
/* DATA DEFINITIONS                                                          */
/* ========================================================================= */

const COMPARISON_TABLE_ROWS = [
  {
    method: 'Free online reasoning test',
    purpose: 'Practice and curiosity',
    expect: 'Questions, accuracy results, and explanations',
  },
  {
    method: 'Professionally administered IQ assessment',
    purpose: 'Formal cognitive evaluation',
    expect: 'Standardized scores and professional interpretation',
  },
  {
    method: 'Supervised high-IQ society testing',
    purpose: 'Membership qualification',
    expect: "Eligibility determination under the society\u2019s rules",
  },
];

const GOAL_DIRECTION_TABLE = [
  { goal: 'Explore IQ-style questions', direction: 'Online reasoning practice' },
  { goal: 'Prepare for familiar question types', direction: 'Practice questions and explanations' },
  { goal: 'Obtain a professional cognitive assessment', direction: 'Qualified assessment professional' },
  { goal: "Evaluate a child\u2019s learning profile", direction: 'Appropriate child-focused professional assessment' },
  { goal: 'Seek Mensa membership', direction: 'Official approved qualification process' },
  { goal: 'Understand an existing IQ score', direction: 'Original test report and qualified interpretation' },
];

const PERCENTILE_TABLE = [
  { score: '85', percentile: '15.87th' },
  { score: '100', percentile: '50th' },
  { score: '115', percentile: '84.13th' },
  { score: '130', percentile: '97.72nd' },
];

const MISTAKES_TABLE = [
  { mistake: 'Treating every online quiz as official', better: 'Check standardization and intended purpose' },
  { mistake: 'Confusing accuracy with IQ', better: 'Distinguish raw results from norm-referenced scores' },
  { mistake: 'Choosing a test unsuitable for your age', better: "Check the assessment\u2019s supported age range" },
  { mistake: 'Repeating the same questions to obtain a higher number', better: 'Recognize practice and familiarity effects' },
  { mistake: 'Ignoring professional instructions', better: "Follow the assessment\u2019s stated procedures" },
  { mistake: 'Treating a percentile as percentage correct', better: 'Interpret percentiles using the reference distribution' },
  { mistake: 'Assuming one score describes every mental ability', better: "Consider the test\u2019s domains and limitations" },
  { mistake: 'Using a casual quiz for major decisions', better: 'Seek an appropriately qualified professional assessment' },
];

const FAQ_ITEMS = [
  {
    question: 'How can I test my IQ for free?',
    answer:
      'You can take a free online reasoning practice test to explore common IQ-style questions. Some websites provide immediate accuracy results and worked explanations. However, an informal free quiz does not automatically produce a validated standardized IQ score.',
  },
  {
    question: 'How do I find out my IQ?',
    answer:
      "If you want a formally interpreted IQ result, contact a qualified assessment professional who uses an appropriate standardized intelligence test. If you\u2019re simply curious about reasoning problems, an online practice test can be a useful introduction.",
  },
  {
    question: 'Can I test my IQ at home?',
    answer:
      'Yes, you can complete online reasoning practice tests at home. But home practice and professionally standardized intelligence assessment are different. An unrestricted online quiz may lack the administration procedures and normative evidence required for formal interpretation.',
  },
  {
    question: 'How do I get an official IQ test?',
    answer:
      'Find a qualified psychologist or assessment provider, explain why you need the assessment, and ask which standardized instrument is appropriate. Confirm the costs, administration method, report details, and professional interpretation before booking.',
  },
  {
    question: 'What is the most accurate IQ test?',
    answer:
      'There is no single universally best test for every person and purpose. Accuracy depends on suitable test selection, standardization, reliability, validity, administration, and interpretation. Established professional instruments include the Wechsler and Stanford\u2013Binet assessment families.',
  },
  {
    question: 'Can I take an IQ test online and get a certificate?',
    answer:
      'Some websites offer completion certificates or score reports. However, a certificate does not itself establish that the test is professionally standardized or accepted by a school, employer, psychologist, or high-IQ society. Always verify recognition with the organization requesting the result.',
  },
  {
    question: 'How much does a professional IQ test cost?',
    answer:
      'The cost depends on your country, provider, assessment type, and reporting requirements. A comprehensive evaluation can cost more than a brief assessment because of professional administration, scoring, interpretation, and report preparation. Request an itemized estimate before proceeding.',
  },
  {
    question: 'How long does an IQ test take?',
    answer:
      'Short online practice tests may take a few minutes. Professional assessments vary according to the instrument and evaluation purpose. The full appointment may include interviews, testing, breaks, scoring, and feedback. Ask your provider for the expected duration.',
  },
  {
    question: 'Can I take the same IQ test more than once?',
    answer:
      "Retesting may be possible, but repeated exposure can influence performance. Some professional assessments or organizations have retesting restrictions. Follow the relevant provider\u2019s guidelines instead of assuming an immediate retest will produce an equally interpretable score.",
  },
  {
    question: 'Does practicing IQ questions improve your score?',
    answer:
      'Practice can improve familiarity with question types and may improve performance on certain tasks. This does not necessarily represent a comparable change in general intelligence. Focus on understanding the reasoning methods rather than memorizing answer patterns.',
  },
  {
    question: 'Is a Mensa online IQ test official?',
    answer:
      "Mensa International\u2019s online IQ Challenge is not a qualifying membership assessment. Applicants must meet the organization\u2019s requirements using approved evidence of performance. Check your relevant national Mensa organization for its official testing procedures.",
  },
  {
    question: 'What should I do if I need an IQ test for school or clinical purposes?',
    answer:
      'Consult an appropriately qualified professional and explain the reason for testing. They can help determine which assessment is suitable and what additional information may be needed. An informal online quiz should not replace a comprehensive professional evaluation when important decisions are involved.',
  },
];

const SOURCES = [
  {
    num: 1,
    title: 'Mensa International \u2014 Getting Your IQ Tested',
    url: 'https://www.mensa.org/getting-your-iq-tested-faqs/',
    description:
      'Explains qualifying assessments, supervised testing, and why the online Mensa IQ Challenge cannot be used for membership qualification.',
  },
  {
    num: 2,
    title: 'Pearson \u2014 Wechsler Adult Intelligence Scale, Fifth Edition',
    url: 'https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Wechsler-Adult-Intelligence-Scale-%7C-Fifth-Edition/p/P100071002',
    description:
      'Provides information on adult assessment, administration, age ranges, and scoring.',
  },
  {
    num: 3,
    title: 'Pearson \u2014 Wechsler Intelligence Scale for Children, Fifth Edition',
    url: 'https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Wechsler-Intelligence-Scale-for-Children-%7C-Fifth-Edition-/p/100000771',
    description:
      'Provides information about standardized cognitive assessment for children.',
  },
  {
    num: 4,
    title: 'Standards for Educational and Psychological Testing',
    url: 'https://www.testingstandards.net/',
    description:
      'Provides principles concerning test validity, reliability, norms, fairness, administration, and appropriate score interpretation.',
  },
  {
    num: 5,
    title: '123test \u2014 Professional IQ Test or Practice Test?',
    url: 'https://www.123test.com/professional-iq-test-or-practice-test/',
    description:
      'Discusses differences between professional intelligence assessments and practice tests.',
  },
  {
    num: 6,
    title: '123test \u2014 IQ Test Quality',
    url: 'https://www.123test.com/iq-test-quality/',
    description:
      'Introduces considerations involved in evaluating the quality of intelligence tests.',
  },
];

/* ========================================================================= */
/* REUSABLE STYLING CONSTANTS                                                */
/* ========================================================================= */

const BODY_P = 'text-[15px] sm:text-[16.5px] leading-relaxed text-[#475569]';
const SECTION_WRAP = 'scroll-mt-20';
const H2_CLASS = 'text-[24px] sm:text-[30px] lg:text-[33px] font-extrabold tracking-tight text-[#07152F] leading-tight';
const H3_CLASS = 'text-[19px] sm:text-[22px] lg:text-[24px] font-extrabold tracking-tight text-[#07152F] leading-tight';

/* Inline Q&A box styling — subtle left-border highlight */
const QA_BOX = 'my-5 p-4 pl-5 bg-[#F8FBFF] border-l-[3px] border-[#2453FF]/40 rounded-r-xl';
const QA_Q = 'text-[#07152F] font-bold';

/* ========================================================================= */
/* MAIN ARTICLE COMPONENT                                                    */
/* ========================================================================= */

export const HowToTestArticle: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const faqRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleFAQ = (index: number) => {
    setOpenFAQ((prev) => (prev === index ? null : index));
  };

  const handleFAQKeyDown = (e: React.KeyboardEvent, index: number) => {
    let target: number | null = null;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      target = index < FAQ_ITEMS.length - 1 ? index + 1 : 0;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      target = index > 0 ? index - 1 : FAQ_ITEMS.length - 1;
    } else if (e.key === 'Home') {
      e.preventDefault();
      target = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      target = FAQ_ITEMS.length - 1;
    }
    if (target !== null) faqRefs.current[target]?.focus();
  };

  return (
    <article className="space-y-14 sm:space-y-16">
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 1: How Can You Test Your IQ?                          */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-can-you-test-your-iq" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How Can You Test Your IQ?</h2>
        </div>

        <div className="space-y-4">
          <p className={BODY_P}>
            You can test your IQ by taking an online reasoning practice test or arranging a standardized intelligence assessment with a qualified professional. The right option depends on whether you want to explore cognitive puzzles, practise for an assessment, or obtain a formally interpreted IQ result.
          </p>
          <p className={BODY_P}>
            If you&rsquo;re simply curious about your reasoning skills, an online test can be a convenient starting point. You can answer questions involving patterns, numbers, shapes, memory, or logic and review your performance.
          </p>
          <p className={BODY_P}>
            However, if you need a reliable IQ score for an important educational, clinical, or other formal purpose, a professionally administered and appropriately standardized assessment is generally the better choice.
          </p>

          {/* Inline Q&A */}
          <div className={QA_BOX}>
            <p className={BODY_P}>
              <strong className={QA_Q}>What is the easiest way to check your IQ?</strong>{' '}
              Start with a free online reasoning test to explore the question types. Treat its result as practice performance unless the provider supplies credible evidence supporting a standardized IQ interpretation.
            </p>
          </div>

          <div className={QA_BOX}>
            <p className={BODY_P}>
              <strong className={QA_Q}>What is the most appropriate way to obtain a formal IQ assessment?</strong>{' '}
              Contact a qualified psychologist or assessment professional who uses standardized tests suitable for your age and purpose.
            </p>
          </div>

          <p className={BODY_P}>
            These methods serve different needs. Understanding the difference can help you avoid misleading IQ claims and unnecessary testing expenses.
          </p>

          {/* Quick Answer: Online Practice vs. Professional Assessment */}
          <h3 className={`${H3_CLASS} mt-8 mb-4`}>Quick Answer: Online Practice vs. Professional Assessment</h3>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#E2EAF7] shadow-2xs">
            <table className="w-full text-left text-[14px] sm:text-[15px]">
              <thead>
                <tr className="bg-[#F2F7FF]">
                  <th className="px-4 sm:px-5 py-3.5 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Testing method</th>
                  <th className="px-4 sm:px-5 py-3.5 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Main purpose</th>
                  <th className="px-4 sm:px-5 py-3.5 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">What you can expect</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_TABLE_ROWS.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFCFF]'}>
                    <td className="px-4 sm:px-5 py-3.5 font-semibold text-[#07152F] border-b border-[#F0F4FA]">{row.method}</td>
                    <td className="px-4 sm:px-5 py-3.5 text-[#475569] border-b border-[#F0F4FA]">{row.purpose}</td>
                    <td className="px-4 sm:px-5 py-3.5 text-[#475569] border-b border-[#F0F4FA]">{row.expect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={BODY_P}>
            A free online quiz does not automatically provide a scientifically validated IQ score. Likewise, a supervised membership test does not necessarily provide the same detailed cognitive profile as a comprehensive psychological assessment.
          </p>
          <p className={BODY_P}>
            The best approach is to choose the type of testing that matches your actual goal.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 2: Three Ways to Test Your IQ                         */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="three-ways-to-test-your-iq" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>Three Ways to Test Your IQ</h2>
        </div>

        <p className={`${BODY_P} mb-6`}>
          There are three common routes people consider when trying to find out their IQ. Each offers a different combination of convenience, professional oversight, and score interpretation.
        </p>

        {/* Testing Pathways Diagram */}
        <div className="mb-8">
          <TestingPathwaysDiagram />
        </div>

        {/* Three method panels */}
        <div className="space-y-6">
          {/* Method 1: Online Practice */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-7 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <Monitor className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>1. Take an Online IQ Practice Test</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                An online reasoning test is the most accessible option for someone who wants to explore common IQ-style questions.
              </p>
              <p className={BODY_P}>
                These tests may include numerical sequences, visual patterns, spatial reasoning, and logical problems.
              </p>
              <p className={BODY_P}>
                You can usually take them from home using a computer, tablet, or smartphone.
              </p>
              <p className={BODY_P}>
                Our <Link href="/" className="text-[#2453FF] font-semibold hover:underline">Free IQ Test</Link> provides an informal reasoning challenge. If you prefer a shorter activity, you can try the <Link href="/quick-iq-test" className="text-[#2453FF] font-semibold hover:underline">Quick IQ Test</Link>.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Can an online IQ test tell you your exact IQ?</strong>{' '}
                  Not necessarily. A quiz needs appropriate standardization, reliable scoring, valid norms, and supporting evidence before its results can be interpreted as standardized IQ scores.
                </p>
              </div>
              <p className={BODY_P}>
                Online practice is particularly useful for learning how common reasoning questions work, even when the test does not provide a formal IQ result.
              </p>
            </div>
          </div>

          {/* Method 2: Qualified Psychologist */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-7 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <Stethoscope className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>2. Get Tested by a Qualified Psychologist</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                A psychologist or appropriately qualified assessment professional can help determine whether a formal intelligence assessment is appropriate.
              </p>
              <p className={BODY_P}>
                Professional testing may include several cognitive tasks that assess different aspects of thinking and problem-solving.
              </p>
              <p className={BODY_P}>
                Depending on the assessment, you might receive information about verbal comprehension, visual-spatial ability, working memory, processing speed, and other cognitive domains.
              </p>
              <p className={BODY_P}>
                The professional may also explain the score&rsquo;s limitations, measurement uncertainty, and relevance to your circumstances.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Where can you get a professional IQ test?</strong>{' '}
                  Options may include private psychological practices, educational assessment centers, university clinics, or other qualified providers. Availability and professional requirements differ by country.
                </p>
              </div>
              <p className={BODY_P}>
                A comprehensive assessment is particularly relevant when results may influence important educational or clinical decisions.
              </p>
            </div>
          </div>

          {/* Method 3: High-IQ Society */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-7 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <Award className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>3. Take a Supervised High-IQ Society Assessment</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                Some people want to test their cognitive ability because they are interested in joining a high-IQ society such as Mensa.
              </p>
              <p className={BODY_P}>
                Mensa membership requires evidence of performance at or above the 98th percentile on an approved intelligence test, subject to the organization&rsquo;s rules.
              </p>
              <p className={BODY_P}>
                Depending on the country, applicants may take an approved supervised test or submit qualifying results from previous testing.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Does the Mensa online IQ Challenge qualify you for membership?</strong>{' '}
                  No. Mensa International states that its online IQ Challenge is for practice or entertainment and cannot be used as a qualifying test.
                </p>
              </div>
              <p className={BODY_P}>
                Check the official Mensa organization serving your country for its current eligibility requirements, accepted tests, fees, and procedures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 3: How to Test Your IQ Online: Step-by-Step           */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-to-test-your-iq-online-step-by-step" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <ListChecks className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How to Test Your IQ Online: Step-by-Step</h2>
        </div>

        <div className="space-y-4 mb-8">
          <p className={BODY_P}>
            If your goal is to explore reasoning problems at home, online practice is a convenient place to begin.
          </p>
          <p className={BODY_P}>
            Following a clear process makes the experience more useful.
          </p>
        </div>

        {/* WebP inline image */}
        <div className="mb-8 rounded-2xl overflow-hidden border border-[#E6EEF9] bg-[#F7FAFF]">
          <img
            src="/images/iq-testing-methods.webp"
            alt="Educational illustration showing three IQ testing pathways: online practice with laptop, professional assessment with clipboard, and formal society testing with certificate"
            width={1280}
            height={720}
            className="w-full h-auto max-h-[280px] object-cover"
          />
        </div>

        {/* 5-Step Cards */}
        <div className="space-y-5">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2453FF] to-[#3B66FF] text-white flex items-center justify-center shrink-0 text-sm font-black shadow-sm">
                1
              </div>
              <h3 className={H3_CLASS}>Step 1: Choose an Appropriate Test</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                Start with a test that clearly explains what it offers.
              </p>
              <p className={BODY_P}>
                A good practice website should identify the types of questions included, whether there is a timer, and how results are calculated.
              </p>
              <p className={BODY_P}>
                It should also distinguish informal practice from professionally standardized testing.
              </p>
              <p className={BODY_P}>
                Avoid assuming that an attractive results screen or a detailed numerical score proves scientific validity.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Which online IQ test should you choose?</strong>{' '}
                  Choose one with clear instructions, suitable question types, transparent scoring, and useful answer explanations.
                </p>
              </div>
              <p className={BODY_P}>
                For introductory practice, a mixed reasoning assessment is often more useful than starting with one unfamiliar puzzle category.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2453FF] to-[#3B66FF] text-white flex items-center justify-center shrink-0 text-sm font-black shadow-sm">
                2
              </div>
              <h3 className={H3_CLASS}>Step 2: Read the Instructions</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                Before beginning, check how the test works.
              </p>
              <p className={BODY_P}>Find out whether:</p>
              <ul className="space-y-2 pl-5">
                {[
                  'Questions are timed.',
                  'You can change previous answers.',
                  'Skipping is allowed.',
                  'There is a penalty for incorrect answers.',
                  'You receive explanations after completion.',
                ].map((item, i) => (
                  <li key={i} className={`${BODY_P} flex items-start gap-2`}>
                    <CheckCircle2 className="w-4 h-4 text-[#2453FF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={BODY_P}>
                Different testing websites use different rules.
              </p>
              <p className={BODY_P}>
                Do not assume every assessment works like the last quiz you completed.
              </p>
              <p className={BODY_P}>
                If you&rsquo;re unfamiliar with the question format, consider an untimed practice session first.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2453FF] to-[#3B66FF] text-white flex items-center justify-center shrink-0 text-sm font-black shadow-sm">
                3
              </div>
              <h3 className={H3_CLASS}>Step 3: Complete the Questions</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                Work through the assessment carefully.
              </p>
              <p className={BODY_P}>
                For numerical problems, identify the relationship between values.
              </p>
              <p className={BODY_P}>
                For visual puzzles, look for changes in shape, position, orientation, or shading.
              </p>
              <p className={BODY_P}>
                For logical questions, focus on what follows from the supplied information rather than outside assumptions.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Should you guess if you don&rsquo;t know an answer?</strong>{' '}
                  Follow the test&rsquo;s scoring rules. If there is no penalty for an incorrect response, an informed guess may be reasonable; if penalties or restrictions apply, use the provider&rsquo;s instructions.
                </p>
              </div>
              <p className={BODY_P}>
                Accuracy is more useful than rushing through questions without understanding them.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2453FF] to-[#3B66FF] text-white flex items-center justify-center shrink-0 text-sm font-black shadow-sm">
                4
              </div>
              <h3 className={H3_CLASS}>Step 4: Review Your Results</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                After submitting, review the result carefully.
              </p>
              <p className={BODY_P}>An online practice assessment may report:</p>
              <ul className="space-y-2 pl-5">
                {[
                  'Correct answers.',
                  'Incorrect answers.',
                  'Percentage accuracy.',
                  'Completion time.',
                  'Category-level performance.',
                  'Worked solutions.',
                ].map((item, i) => (
                  <li key={i} className={`${BODY_P} flex items-start gap-2`}>
                    <CheckCircle2 className="w-4 h-4 text-[#2453FF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={BODY_P}>
                For example, 16 correct answers out of 20 represents 80% practice accuracy.
              </p>
              <p className={BODY_P}>
                It does not mean your IQ is 80.
              </p>
              <p className={BODY_P}>
                Similarly, a quiz cannot establish that you are in the 80th percentile without appropriate reference data and scoring evidence.
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2453FF] to-[#3B66FF] text-white flex items-center justify-center shrink-0 text-sm font-black shadow-sm">
                5
              </div>
              <h3 className={H3_CLASS}>Step 5: Understand the Limitations</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                Ask what the test result actually represents.
              </p>
              <ul className="space-y-2 pl-5">
                {[
                  'Was the assessment standardized using an appropriate reference sample?',
                  'Does the publisher provide evidence about reliability and validity?',
                  'Is the scoring model explained?',
                  'Does it evaluate a broad range of abilities or only one type of reasoning question?',
                ].map((item, i) => (
                  <li key={i} className={`${BODY_P} flex items-start gap-2`}>
                    <HelpCircle className="w-4 h-4 text-[#2453FF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Is a free online IQ score official?</strong>{' '}
                  Usually, an informal online quiz result should not be treated as a professionally interpreted IQ score unless there is evidence supporting that particular use.
                </p>
              </div>
              <p className={BODY_P}>
                For a more detailed discussion, see our guide on{' '}
                <Link href="/what-is-iq" className="text-[#2453FF] font-semibold hover:underline">What Is IQ?</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 4: How to Get an Official IQ Test                     */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-to-get-an-official-iq-test" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How to Get an Official IQ Test</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            If you need a professionally interpreted intelligence assessment, begin by finding an appropriate assessment provider rather than choosing a random online test.
          </p>
          <p className={BODY_P}>
            The exact process depends on your location and the reason for testing.
          </p>
        </div>

        <div className="space-y-6">
          {/* Find a Qualified Assessment Professional */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <Search className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>Find a Qualified Assessment Professional</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                Look for a psychologist or another appropriately qualified professional who has the training required to administer and interpret the assessment.
              </p>
              <p className={BODY_P}>
                You may find providers through professional psychology directories, educational assessment services, university clinics, or referrals from relevant organizations.
              </p>
              <p className={BODY_P}>
                Check their professional credentials and whether they offer assessments for your age group.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Can any doctor administer an IQ test?</strong>{' '}
                  Professional qualifications and authorization vary by jurisdiction and assessment. Ask specifically whether the provider is trained and permitted to administer the intelligence test being offered.
                </p>
              </div>
              <p className={BODY_P}>
                If the evaluation is for a child, ensure the professional has experience with children&rsquo;s cognitive assessments.
              </p>
            </div>
          </div>

          {/* Ask Which Test Will Be Used */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <ClipboardList className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>Ask Which Test Will Be Used</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>Common professionally developed intelligence assessments include:</p>
              <ul className="space-y-2 pl-5">
                {[
                  'Wechsler Adult Intelligence Scale (WAIS).',
                  'Wechsler Intelligence Scale for Children (WISC).',
                  'Stanford\u2013Binet Intelligence Scales.',
                  'Other appropriate standardized cognitive assessments.',
                ].map((item, i) => (
                  <li key={i} className={`${BODY_P} flex items-start gap-2`}>
                    <CheckCircle2 className="w-4 h-4 text-[#2453FF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={BODY_P}>
                The best option depends on the person&rsquo;s age, language, abilities, background, and assessment purpose.
              </p>
              <p className={BODY_P}>
                A professional should select an instrument suited to the individual rather than assuming one test is best for everyone.
              </p>
            </div>
          </div>

          {/* Discuss Cost, Duration and Accommodations */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>Discuss Cost, Duration and Accommodations</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>Before booking, ask about the practical details.</p>
              <p className={BODY_P}>Important questions include:</p>
              <ul className="space-y-2 pl-5">
                {[
                  'What is the total assessment fee?',
                  'Does the fee include a written report?',
                  'How long will the appointment take?',
                  'Will there be a follow-up discussion?',
                  'Is the assessment available in an appropriate language?',
                  'Are accommodations available when needed?',
                  'Will the resulting documentation meet the intended requirement?',
                ].map((item, i) => (
                  <li key={i} className={`${BODY_P} flex items-start gap-2`}>
                    <HelpCircle className="w-4 h-4 text-[#2453FF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>How much does an official IQ test cost?</strong>{' '}
                  There is no universal price. Costs vary by country, provider, assessment type, reporting requirements, and the amount of professional time involved.
                </p>
              </div>
              <p className={BODY_P}>
                Request an estimate from the provider before scheduling.
              </p>
            </div>
          </div>

          {/* Receive and Interpret Your Report */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className={H3_CLASS}>Receive and Interpret Your Report</h3>
            </div>
            <div className="space-y-4">
              <p className={BODY_P}>
                After testing, the professional may provide a report containing relevant standardized scores and other observations.
              </p>
              <p className={BODY_P}>Depending on the assessment, the report may include:</p>
              <ul className="space-y-2 pl-5">
                {[
                  'Full Scale IQ.',
                  'Cognitive index scores.',
                  'Percentile ranks.',
                  'Confidence intervals.',
                  'Strengths and weaknesses across tasks.',
                  'Interpretation and recommendations.',
                ].map((item, i) => (
                  <li key={i} className={`${BODY_P} flex items-start gap-2`}>
                    <CheckCircle2 className="w-4 h-4 text-[#2453FF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={BODY_P}>
                Not every test provides every type of result.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>What should you do after receiving an IQ report?</strong>{' '}
                  Ask the examiner to explain what the scores mean, how precise they are, and which conclusions are justified for your situation.
                </p>
              </div>
              <p className={BODY_P}>
                Avoid interpreting one number without considering the complete assessment context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 5: Can You Test Your IQ at Home?                      */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="can-you-test-your-iq-at-home" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <Home className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>Can You Test Your IQ at Home?</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            Yes, you can take IQ-style reasoning tests at home. However, testing at home does not automatically produce a valid standardized IQ score.
          </p>
          <p className={BODY_P}>
            A home-based practice test can be useful for curiosity, learning, and becoming familiar with cognitive questions.
          </p>
          <p className={BODY_P}>
            Formal cognitive assessment requires suitable administration and appropriate scoring evidence.
          </p>
        </div>

        {/* Two-column comparison layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left: Home Practice */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>What You Can Learn From Home Practice</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                At-home reasoning practice can help you explore how you approach different kinds of problems.
              </p>
              <p className={BODY_P}>
                For example, you might discover that numerical sequences feel easy while mental rotation questions are more challenging.
              </p>
              <p className={BODY_P}>
                You can then practise specific skills using tools such as our{' '}
                <Link href="/abstract-reasoning-test" className="text-[#2453FF] font-semibold hover:underline">Abstract Reasoning Test</Link>{' '}
                or{' '}
                <Link href="/iq-practice-questions" className="text-[#2453FF] font-semibold hover:underline">IQ Practice Questions</Link>.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Can you accurately measure your IQ by yourself?</strong>{' '}
                  Self-administered quizzes may provide useful practice feedback, but a formal IQ interpretation requires credible norms and procedures appropriate to the assessment.
                </p>
              </div>
              <p className={BODY_P}>
                Repeatedly taking the same test can also make questions more familiar, affecting performance.
              </p>
            </div>
          </div>

          {/* Right: Supervised Testing */}
          <div className="bg-[#F8FBFF] rounded-2xl border border-[#DCE7FA] p-5 sm:p-6">
            <h3 className={`${H3_CLASS} mb-4`}>When Supervised or Professionally Guided Testing Matters</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                Professional assessment is especially important when results will be used for consequential decisions.
              </p>
              <p className={BODY_P}>
                Examples include educational evaluations, clinical questions, or formal documentation requirements.
              </p>
              <p className={BODY_P}>
                Some standardized assessments may support qualified remote administration under specific publisher guidance and professional conditions.
              </p>
              <p className={BODY_P}>
                That is not the same as taking an unrestricted self-scored quiz.
              </p>
              <p className={BODY_P}>
                If you require a formal result, ask the professional whether in-person testing or an approved remote procedure is suitable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 6: Which IQ Test Should You Take?                     */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="which-iq-test-should-you-take" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <Scale className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>Which IQ Test Should You Take?</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            There is no single intelligence test that is equally suitable for every person and purpose.
          </p>
          <p className={BODY_P}>
            The right assessment depends on what you want to learn and how the results will be used.
          </p>
        </div>

        {/* WAIS, WISC and Stanford–Binet */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>WAIS, WISC and Stanford&ndash;Binet</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                The Wechsler family includes separate assessments designed for different populations.
              </p>
              <p className={BODY_P}>
                For example, Pearson&rsquo;s WAIS-5 is an adult cognitive assessment with a published age range of 16 years through 90 years and 11 months.
              </p>
              <p className={BODY_P}>
                The WISC-V is designed for children aged 6 years through 16 years and 11 months.
              </p>
              <p className={BODY_P}>
                Because the age ranges overlap at age 16, professional judgment may be needed to choose the more appropriate assessment.
              </p>
              <p className={BODY_P}>
                Stanford&ndash;Binet is another established family of intelligence assessments with its own administration and scoring procedures.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Which IQ test is best for adults?</strong>{' '}
                  There is no universal answer. The WAIS is one widely used professional option, but the appropriate instrument depends on the evaluation purpose and individual circumstances.
                </p>
              </div>
            </div>
          </div>

          {/* Nonverbal Tests */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>Nonverbal Tests and Progressive Matrices</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                Some assessments emphasize nonverbal reasoning, using shapes, patterns, and visual relationships.
              </p>
              <p className={BODY_P}>
                Raven&rsquo;s Progressive Matrices is a well-known example of a nonverbal reasoning assessment.
              </p>
              <p className={BODY_P}>
                These tests can reduce reliance on certain language-based tasks, but nonverbal does not mean completely unaffected by cultural, educational, or testing experiences.
              </p>
              <p className={BODY_P}>
                A matrix-reasoning test also does not automatically provide the same information as a comprehensive cognitive assessment.
              </p>
            </div>
          </div>

          {/* Choosing by Age and Purpose */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>Choosing by Age and Purpose</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                A useful starting point is to identify your primary goal.
              </p>

              {/* Goal/Direction Table */}
              <div className="overflow-x-auto rounded-xl border border-[#E2EAF7] shadow-2xs">
                <table className="w-full text-left text-[14px] sm:text-[15px]">
                  <thead>
                    <tr className="bg-[#F2F7FF]">
                      <th className="px-4 sm:px-5 py-3 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Your goal</th>
                      <th className="px-4 sm:px-5 py-3 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Appropriate direction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GOAL_DIRECTION_TABLE.map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFCFF]'}>
                        <td className="px-4 sm:px-5 py-3 font-semibold text-[#07152F] border-b border-[#F0F4FA]">{row.goal}</td>
                        <td className="px-4 sm:px-5 py-3 text-[#475569] border-b border-[#F0F4FA]">{row.direction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Is there one best IQ test for everyone?</strong>{' '}
                  No. Assessments differ in age coverage, cognitive domains, norms, administration, and intended uses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 7: How to Prepare for an IQ Test                      */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-to-prepare-for-an-iq-test" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <Target className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How to Prepare for an IQ Test</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            Preparation should focus on understanding the assessment process and arriving under suitable testing conditions.
          </p>
          <p className={BODY_P}>
            It should not involve trying to obtain restricted test materials or memorizing proprietary questions.
          </p>
        </div>

        <div className="space-y-6">
          {/* Sleep and Testing Conditions */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>Sleep and Testing Conditions</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                Try to get adequate rest before your assessment.
              </p>
              <p className={BODY_P}>
                Follow any preparation instructions provided by the examiner.
              </p>
              <p className={BODY_P}>
                If taking an online practice test, use a comfortable environment with minimal interruptions.
              </p>
              <p className={BODY_P}>
                Check that your device, internet connection, and display are working correctly.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Should you take an IQ test when you&rsquo;re tired?</strong>{' '}
                  If testing is optional and you are unusually tired or unwell, choosing a better time may help avoid unnecessary performance interference. For a scheduled professional evaluation, discuss concerns with the examiner.
                </p>
              </div>
            </div>
          </div>

          {/* Understand Instructions and Timing */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>Understand Instructions and Timing</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                Different assessments have different rules.
              </p>
              <p className={BODY_P}>
                Some tasks are timed, while others are not.
              </p>
              <p className={BODY_P}>
                Certain tests use verbal responses, physical materials, or computer-based interactions.
              </p>
              <p className={BODY_P}>
                Read the instructions and ask for permitted clarification when necessary.
              </p>
              <p className={BODY_P}>
                For informal practice, learning the basic task formats can make the experience less confusing.
              </p>
            </div>
          </div>

          {/* Practice Effects and Repeated Tests */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>Practice Effects and Repeated Tests</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                Repeating similar cognitive tasks can improve familiarity with their format.
              </p>
              <p className={BODY_P}>
                Performance may change because of learning, strategy use, memory for items, or reduced uncertainty.
              </p>
              <p className={BODY_P}>
                These improvements do not necessarily represent equivalent changes in general intelligence.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Can practicing IQ tests increase your IQ?</strong>{' '}
                  Practice may improve performance on certain tests or task types, but that does not establish a corresponding increase in underlying general intelligence.
                </p>
              </div>
              <p className={BODY_P}>
                If you&rsquo;re taking a professional assessment, follow the examiner&rsquo;s guidance about prior testing and retesting intervals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 8: How Long Does an IQ Test Take?                     */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-long-does-an-iq-test-take" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How Long Does an IQ Test Take?</h2>
        </div>

        <div className="space-y-4">
          <p className={BODY_P}>
            The time required depends on the test.
          </p>
          <p className={BODY_P}>
            A short online practice quiz may take only a few minutes.
          </p>
          <p className={BODY_P}>
            A longer cognitive assessment may require substantially more time, especially if several subtests, interviews, breaks, or interpretation procedures are involved.
          </p>
          <p className={BODY_P}>
            Pearson lists approximately 45 minutes for the seven-subtest WAIS-5 Full Scale IQ administration and around 60 minutes for its ten primary index subtests. Those figures describe particular administration components, not necessarily the complete appointment or evaluation.
          </p>
          <p className={BODY_P}>
            A full professional assessment process may take longer once intake, supplementary testing, breaks, scoring, and feedback are included.
          </p>
          <div className={QA_BOX}>
            <p className={BODY_P}>
              <strong className={QA_Q}>How long does an official IQ test take?</strong>{' '}
              Ask the assessment provider for an estimate specific to the chosen instrument and evaluation. There is no single duration applicable to every professional IQ test.
            </p>
          </div>
          <p className={BODY_P}>
            For online practice, the number of questions and time limit are usually displayed before you begin.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 9: How to Know Whether an IQ Test Is Credible         */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-to-know-whether-an-iq-test-is-credible" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <Eye className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How to Know Whether an IQ Test Is Credible</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            A test&rsquo;s credibility should depend on its development, evidence, and intended use&mdash;not merely on how professional its website looks.
          </p>
          <p className={BODY_P}>
            A visually attractive results dashboard cannot substitute for proper standardization.
          </p>
        </div>

        {/* Credibility Triad Diagram */}
        <div className="mb-6">
          <CredibilityTriadSVG />
        </div>

        {/* Norms, Reliability and Validity */}
        <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs mb-6">
          <h3 className={`${H3_CLASS} mb-4`}>Norms, Reliability and Validity</h3>
          <div className="space-y-4">
            <p className={BODY_P}>Three concepts matter:</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#F8FBFF] rounded-xl border border-[#DCE7FA] p-4">
                <p className="text-sm font-extrabold text-[#2453FF] mb-1">Norms</p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  The reference information used to interpret performance relative to an appropriate comparison group.
                </p>
              </div>
              <div className="bg-[#F8FBFF] rounded-xl border border-[#DCE7FA] p-4">
                <p className="text-sm font-extrabold text-[#2453FF] mb-1">Reliability</p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Evidence about the consistency or precision of test scores.
                </p>
              </div>
              <div className="bg-[#F8FBFF] rounded-xl border border-[#DCE7FA] p-4">
                <p className="text-sm font-extrabold text-[#2453FF] mb-1">Validity</p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Evidence supporting particular interpretations and uses of test scores.
                </p>
              </div>
            </div>

            <p className={BODY_P}>
              A credible assessment publisher should explain what the test measures, who it was developed for, and how its scores should be interpreted.
            </p>
            <p className={BODY_P}>
              The Standards for Educational and Psychological Testing emphasize appropriate evidence for test interpretation and use.
            </p>
            <div className={QA_BOX}>
              <p className={BODY_P}>
                <strong className={QA_Q}>How can you tell whether an IQ score is meaningful?</strong>{' '}
                Check whether the assessment uses suitable norms and provides credible reliability and validity evidence for the conclusion being made.
              </p>
            </div>
            <p className={BODY_P}>
              These considerations matter even when an assessment has a large number of questions.
            </p>
          </div>
        </div>

        {/* Warning Signs */}
        <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
          <h3 className={`${H3_CLASS} mb-4`}>Warning Signs of Misleading Online IQ Claims</h3>
          <div className="space-y-4">
            <p className={BODY_P}>Be cautious when a website:</p>
            <ul className="space-y-3 pl-1">
              {[
                'Promises an exact standardized IQ from a very short quiz without supporting evidence.',
                'Claims that a practice score is equivalent to a professional assessment.',
                'Provides no information about scoring or norms.',
                'Treats percentage accuracy as an IQ score.',
                'Claims that its result guarantees eligibility for a high-IQ society.',
                'Makes exaggerated claims about intelligence or career success.',
                'Hides important pricing or result-access conditions until after completion.',
              ].map((item, i) => (
                <li key={i} className={`${BODY_P} flex items-start gap-3`}>
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className={BODY_P}>
              Not every online test needs to be a professional psychological assessment. A practice quiz can still be useful when its purpose is clearly explained.
            </p>
            <p className={BODY_P}>
              The problem occurs when informal practice results are presented as more authoritative than the evidence supports.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 10: How to Understand Your IQ Test Results             */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="how-to-understand-your-iq-test-results" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>How to Understand Your IQ Test Results</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            When you receive a result, first identify the type of score being reported.
          </p>
          <p className={BODY_P}>
            An accuracy percentage, standardized IQ score, percentile rank, and cognitive index score are different measurements.
          </p>
          <p className={BODY_P}>
            They should not be treated as interchangeable.
          </p>
        </div>

        {/* WebP inline image */}
        <div className="mb-8 rounded-2xl overflow-hidden border border-[#E6EEF9] bg-[#F7FAFF]">
          <img
            src="/images/iq-score-results.webp"
            alt="Educational illustration of an IQ score results dashboard showing percentile gauge, bell curve, and cognitive domain comparisons"
            width={1280}
            height={720}
            className="w-full h-auto max-h-[280px] object-cover"
          />
        </div>

        <div className="space-y-6">
          {/* Raw Scores vs. Standard Scores */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>Raw Scores vs. Standard Scores</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                A raw score usually describes performance before conversion into a standardized result.
              </p>
              <p className={BODY_P}>
                For example, getting 18 out of 20 questions correct gives 90% accuracy.
              </p>
              <p className={BODY_P}>
                A standardized IQ score is produced through a test-specific scoring and norming process.
              </p>
              <p className={BODY_P}>
                On many conventional IQ scales, the reference mean is 100 and the standard deviation is 15.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Is 90% on an IQ quiz the same as IQ 90?</strong>{' '}
                  No. Percentage correct describes performance on the questions attempted, while IQ is a standardized score interpreted against a normative reference.
                </p>
              </div>
              <p className={BODY_P}>
                To understand the score distribution, visit our{' '}
                <Link href="/iq-score-chart" className="text-[#2453FF] font-semibold hover:underline">IQ Score Chart</Link>.
              </p>
            </div>
          </div>

          {/* IQ Percentiles and Confidence Intervals */}
          <div className="bg-white rounded-2xl border border-[#E2EAF7] p-5 sm:p-6 shadow-2xs">
            <h3 className={`${H3_CLASS} mb-4`}>IQ Percentiles and Confidence Intervals</h3>
            <div className="space-y-4">
              <p className={BODY_P}>
                A percentile rank describes a score&rsquo;s position within a reference distribution.
              </p>
              <p className={BODY_P}>
                Under a theoretical normal model with mean 100 and standard deviation 15:
              </p>

              {/* Percentile Table */}
              <div className="overflow-x-auto rounded-xl border border-[#E2EAF7] shadow-2xs">
                <table className="w-full text-left text-[14px] sm:text-[15px]">
                  <thead>
                    <tr className="bg-[#F2F7FF]">
                      <th className="px-4 sm:px-5 py-3 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">IQ score</th>
                      <th className="px-4 sm:px-5 py-3 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Approximate theoretical percentile</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PERCENTILE_TABLE.map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFCFF]'}>
                        <td className="px-4 sm:px-5 py-3 font-bold text-[#07152F] border-b border-[#F0F4FA]">{row.score}</td>
                        <td className="px-4 sm:px-5 py-3 text-[#475569] border-b border-[#F0F4FA]">{row.percentile}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className={BODY_P}>
                These values are statistical illustrations, not official norm-table lookups for every test.
              </p>
              <p className={BODY_P}>
                Our{' '}
                <Link href="/iq-percentile-calculator" className="text-[#2453FF] font-semibold hover:underline">IQ Percentile Calculator</Link>{' '}
                explains how theoretical score conversions work.
              </p>
              <p className={BODY_P}>
                Professional assessments may also report confidence intervals, which communicate measurement uncertainty around estimated scores.
              </p>
              <div className={QA_BOX}>
                <p className={BODY_P}>
                  <strong className={QA_Q}>Can an IQ result change between attempts?</strong>{' '}
                  Yes. Measurement variability, testing conditions, development, previous exposure, and other factors can influence results.
                </p>
              </div>
              <p className={BODY_P}>
                A single score should not be interpreted as a perfectly exact measurement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 11: Common Mistakes When Testing Your IQ              */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="common-mistakes-when-testing-your-iq" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <XCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>Common Mistakes When Testing Your IQ</h2>
        </div>

        <div className="space-y-4">
          <p className={`${BODY_P} mb-4`}>
            Some misunderstandings can make an IQ testing experience less useful.
          </p>

          {/* Mistakes Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#E2EAF7] shadow-2xs">
            <table className="w-full text-left text-[14px] sm:text-[15px]">
              <thead>
                <tr className="bg-[#F2F7FF]">
                  <th className="px-4 sm:px-5 py-3.5 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Common mistake</th>
                  <th className="px-4 sm:px-5 py-3.5 font-extrabold text-[#07152F] border-b border-[#E2EAF7]">Better approach</th>
                </tr>
              </thead>
              <tbody>
                {MISTAKES_TABLE.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFCFF]'}>
                    <td className="px-4 sm:px-5 py-3.5 text-[#475569] border-b border-[#F0F4FA]">
                      <span className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{row.mistake}</span>
                      </span>
                    </td>
                    <td className="px-4 sm:px-5 py-3.5 text-[#475569] border-b border-[#F0F4FA]">
                      <span className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{row.better}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={BODY_P}>
            The most useful question to ask is: What can this particular test legitimately tell me?
          </p>
          <p className={BODY_P}>
            A practice assessment can help you learn reasoning strategies. A properly standardized professional assessment can support broader interpretations when its validity evidence and intended use justify them.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 12: Frequently Asked Questions About IQ Testing       */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="frequently-asked-questions-about-iq-testing" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>Frequently Asked Questions About IQ Testing</h2>
        </div>

        <div className="space-y-2.5">
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openFAQ === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border transition-colors ${
                  isOpen ? 'border-[#2453FF]/30 shadow-sm' : 'border-[#E2EAF7] shadow-2xs'
                }`}
              >
                <h3>
                  <button
                    ref={(el) => { faqRefs.current[index] = el; }}
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    onKeyDown={(e) => handleFAQKeyDown(e, index)}
                    aria-expanded={isOpen}
                    className="flex items-center justify-between w-full text-left px-5 py-4 sm:py-4.5 gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2453FF] focus-visible:ring-inset rounded-2xl"
                  >
                    <span className="text-[15px] sm:text-base font-bold text-[#07152F] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2453FF] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-5 pb-5 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#475569]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SECTION 13: Sources and Testing Methodology                   */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="sources-and-testing-methodology" className={SECTION_WRAP}>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 mt-0.5">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className={H2_CLASS}>Sources and Testing Methodology</h2>
        </div>

        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            This guide distinguishes informal online reasoning practice from professionally standardized intelligence assessments.
          </p>
          <p className={BODY_P}>
            Our explanations draw on professional assessment documentation, testing standards, and official information from organizations involved in intelligence testing.
          </p>
        </div>

        {/* Main References */}
        <h3 className={`${H3_CLASS} mb-4`}>Main References</h3>
        <div className="space-y-3 mb-8">
          {SOURCES.map((source) => (
            <div
              key={source.num}
              className="bg-white rounded-xl border border-[#E2EAF7] p-4 sm:p-5 shadow-2xs flex gap-3.5"
            >
              <div className="w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#2453FF] flex items-center justify-center shrink-0 text-xs font-black mt-0.5">
                {source.num}
              </div>
              <div className="space-y-1.5 min-w-0">
                <p className="text-sm font-bold text-[#07152F] leading-snug">{source.title}</p>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2453FF] hover:underline break-all"
                >
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{source.url.replace(/^https?:\/\//, '')}</span>
                </a>
                <p className="text-sm text-[#475569] leading-relaxed">{source.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* About Our Online Practice Tests */}
        <h3 className={`${H3_CLASS} mb-4`}>About Our Online Practice Tests</h3>
        <div className="space-y-4 mb-6">
          <p className={BODY_P}>
            TheIQTest.org provides educational reasoning exercises and tools for exploring IQ-related concepts.
          </p>
          <p className={BODY_P}>
            Our practice tests are not represented as professionally standardized intelligence assessments.
          </p>
          <p className={BODY_P}>
            A practice result should be interpreted as performance on the questions provided, not as a certified IQ score, a clinical evaluation, or evidence of eligibility for a particular organization.
          </p>
          <p className={BODY_P}>
            Want to start practising? Try our{' '}
            <Link href="/" className="text-[#2453FF] font-semibold hover:underline">Free IQ Test</Link>,
            use the{' '}
            <Link href="/quick-iq-test" className="text-[#2453FF] font-semibold hover:underline">Quick IQ Test</Link>{' '}
            for a shorter challenge, or explore our{' '}
            <Link href="/iq-practice-questions" className="text-[#2453FF] font-semibold hover:underline">IQ Practice Questions</Link>{' '}
            to become familiar with different reasoning problems.
          </p>
        </div>

        {/* Educational Notice */}
        <div className="bg-[#F8FBFF] rounded-2xl border border-[#DCE7FA] p-5 sm:p-6 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#2453FF] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#475569] leading-relaxed">
            <strong className="text-[#07152F]">Educational notice:</strong> This guide provides general information about IQ testing and does not replace individualized psychological assessment or professional advice.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* Related IQ Tools — CTA                                        */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-[#07152F] to-[#0B1D40] rounded-3xl p-6 sm:p-8 text-center no-print">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
          Ready to Explore Your Reasoning Skills?
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
          Try our educational practice tests or explore IQ score references and tools.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="cta-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-r from-[#2453FF] to-[#3B66FF] hover:from-[#1B40DF] hover:to-[#2B54E6] transition-all shadow-lg shadow-blue-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <Brain className="w-4 h-4" aria-hidden="true" />
            <span>Free IQ Test</span>
          </Link>
          <Link
            href="/iq-score-chart"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
            <span>IQ Score Chart</span>
          </Link>
          <Link
            href="/what-is-iq"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>What Is IQ?</span>
          </Link>
        </div>
      </section>
    </article>
  );
};

