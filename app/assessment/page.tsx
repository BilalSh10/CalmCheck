"use client";

import { useMemo, useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { HiCheckCircle, HiExclamationCircle, HiInformationCircle } from "react-icons/hi";

type Question = { id: string; text: string };
type Section = { id: string; title: string; questions: Question[] };

const INTRO =
  `The following questions are about your feelings and symptoms during the past two weeks only. ` +
  `If you experienced any of these symptoms nearly every day for two weeks or more, please answer Yes. ` +
  `Try to answer based on what you truly felt during this period.`;

const SECTIONS: Section[] = [
  {
    id: "sadness",
    title: "Sadness or depression",
    questions: [
      { id: "sadness_q1", text: "Do you feel sad or down most of the day?" },
      { id: "sadness_q2", text: "Do you feel empty or that your life is meaningless?" },
      { id: "sadness_q3", text: "Have others told you that you look sad or that you cry easily?" },
    ],
  },
  {
    id: "anhedonia",
    title: "Loss of interest or pleasure",
    questions: [
      { id: "anhedonia_q1", text: "Have you lost interest in your hobbies or favorite activities?" },
      { id: "anhedonia_q2", text: "Is it hard to enjoy things you used to like?" },
      { id: "anhedonia_q3", text: "Do you feel that everything has become \"routine\" or tasteless?" },
    ],
  },
  {
    id: "appetite",
    title: "Changes in weight or appetite",
    questions: [
      {
        id: "appetite_q1",
        text:
          "In the past two weeks, have you noticeably lost or gained weight (not due to dieting)?",
      },
      { id: "appetite_q2", text: "Has your appetite clearly increased or decreased?" },
      { id: "appetite_q3", text: "Are you eating fewer or more meals than usual each day?" },
    ],
  },
  {
    id: "sleep",
    title: "Sleep disturbances",
    questions: [
      { id: "sleep_q1", text: "Do you have difficulty falling asleep?" },
      { id: "sleep_q2", text: "Do you wake up frequently in the middle of the night?" },
      {
        id: "sleep_q3",
        text: "Do you sleep more than usual or feel a strong urge to sleep all day?",
      },
    ],
  },
  {
    id: "psychomotor",
    title: "Psychomotor agitation or retardation",
    questions: [
      { id: "psychomotor_q1", text: "Have you noticed moving or speaking much slower than usual?" },
      {
        id: "psychomotor_q2",
        text: "Do others say you are restless or that you move a lot without reason?",
      },
      {
        id: "psychomotor_q3",
        text: "Do you feel an inner nervousness that drives constant movement?",
      },
    ],
  },
  {
    id: "fatigue",
    title: "Fatigue or loss of energy",
    questions: [
      { id: "fatigue_q1", text: "Do you feel exhausted even without much effort?" },
      {
        id: "fatigue_q2",
        text: "Is it hard to get out of bed or complete daily activities?",
      },
      {
        id: "fatigue_q3",
        text: "Do you need a long time to regain energy after a small effort?",
      },
    ],
  },
  {
    id: "worthlessness",
    title: "Feelings of worthlessness or guilt",
    questions: [
      { id: "worthlessness_q1", text: "Do you feel useless or that you have let others down?" },
      { id: "worthlessness_q2", text: "Do you blame yourself for things that aren't your fault?" },
      {
        id: "worthlessness_q3",
        text: "Do you have persistent guilt or feel you deserve punishment?",
      },
    ],
  },
  {
    id: "concentration",
    title: "Difficulty concentrating or decision-making",
    questions: [
      {
        id: "concentration_q1",
        text: "Do you have trouble concentrating on reading or watching TV?",
      },
      {
        id: "concentration_q2",
        text: "Is it hard to remember simple things (like appointments or places)?",
      },
      { id: "concentration_q3", text: "Do you struggle to make even small decisions?" },
    ],
  },
  {
    id: "suicidality",
    title: "Thoughts of death or suicide",
    questions: [
      {
        id: "suicidality_q1",
        text: "Do you have recurrent thoughts about death (not just fear of dying)?",
      },
      {
        id: "suicidality_q2",
        text: "Have you thought that your life has no value or wished you were not alive?",
      },
      {
        id: "suicidality_q3",
        text: "Have you planned to harm yourself or tried that before?",
      },
    ],
  },
];

type SectionAnswers = Record<string, "yes" | "no" | undefined>;

export default function AssessmentPage() {
  const [sectionAnswers, setSectionAnswers] = useState<SectionAnswers>({});
  const [submitted, setSubmitted] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  // Calculate score: 1 point per section if ANY question in that section is "yes"
  const score = useMemo(() => {
    let sectionScore = 0;
    SECTIONS.forEach(section => {
      const hasYes = section.questions.some(q => sectionAnswers[q.id] === "yes");
      if (hasYes) sectionScore += 1;
    });
    return sectionScore;
  }, [sectionAnswers]);

  const progress = useMemo(() => {
    const totalQuestions = SECTIONS.reduce((total, section) => total + section.questions.length, 0);
    const answeredQuestions = Object.keys(sectionAnswers).length;
    return Math.round((answeredQuestions / totalQuestions) * 100);
  }, [sectionAnswers]);

  function onChange(id: string, value: "yes" | "no") {
    setSectionAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetAssessment() {
    setSectionAnswers({});
    setSubmitted(false);
    setCurrentSection(0);
  }

  const getResultData = () => {
    if (score <= 2) {
      return {
        level: "Low",
        color: "green",
        icon: HiCheckCircle,
        message: "Your responses suggest minimal symptoms. Continue practicing self-care and maintaining healthy habits.",
        recommendation: "Keep up your current wellness practices and stay connected with supportive people in your life."
      };
    } else if (score <= 5) {
      return {
        level: "Moderate",
        color: "yellow",
        icon: HiInformationCircle,
        message: "Your responses indicate some symptoms that may be affecting your daily life.",
        recommendation: "Consider speaking with a mental health professional or your healthcare provider for guidance and support."
      };
    } else {
      return {
        level: "High",
        color: "red",
        icon: HiExclamationCircle,
        message: "Your responses indicate significant symptoms that may require professional attention.",
        recommendation: "We strongly recommend consulting with a mental health professional as soon as possible."
      };
    }
  };

  const resultData = getResultData();

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <SiteHeader />
        <main className="flex-1">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">Assessment Results</h1>
              <p className="mt-3 text-slate-600">Based on your responses, here's your mental health assessment</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6">
              <div className="flex items-center justify-center mb-6">
                <div className={`rounded-full p-4 ${
                  resultData.color === 'green' ? 'bg-green-100' :
                  resultData.color === 'yellow' ? 'bg-yellow-100' : 'bg-red-100'
                }`}>
                  <resultData.icon className={`h-12 w-12 ${
                    resultData.color === 'green' ? 'text-green-600' :
                    resultData.color === 'yellow' ? 'text-yellow-600' : 'text-red-600'
                  }`} />
                </div>
              </div>

              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                  {resultData.level} Risk Level
                </h2>
                <p className="text-lg text-slate-600 mb-4">{resultData.message}</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100">
                  <span className="text-sm font-medium text-slate-700">Score: {score} out of {SECTIONS.length}</span>
                </div>
              </div>

              <div className={`rounded-xl p-4 ${
                resultData.color === 'green' ? 'bg-green-50 border border-green-200' :
                resultData.color === 'yellow' ? 'bg-yellow-50 border border-yellow-200' : 'bg-red-50 border border-red-200'
              }`}>
                <h3 className="font-semibold text-slate-900 mb-2">Recommendation</h3>
                <p className="text-slate-700">{resultData.recommendation}</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <HiInformationCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800">
                  <p className="font-medium mb-1">Important Notice</p>
                  <p>This assessment is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing thoughts of self-harm or suicide, please seek immediate help.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button
                onClick={resetAssessment}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition"
              >
                Take Assessment Again
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 transition"
              >
                Return Home
              </button>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Mental Health Self-Assessment</h1>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">{INTRO}</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Progress</span>
              <span className="text-sm text-slate-500">{progress}% complete</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div 
                className="bg-slate-900 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Warning Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
            <div className="flex items-start gap-3">
              <HiExclamationCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">Important</p>
                <p>This tool is informational and not a diagnosis. If you are in immediate danger or thinking about harming yourself, please seek emergency help immediately.</p>
              </div>
            </div>
          </div>

          {/* Assessment Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {SECTIONS.map((section, sectionIndex) => (
              <div
                key={section.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
              >
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  {sectionIndex + 1}. {section.title}
                </h2>
                
                <div className="space-y-6">
                  {section.questions.map((question, questionIndex) => (
                    <div key={question.id} className="space-y-3">
                      <p className="text-slate-700 font-medium">
                        {sectionIndex + 1}.{questionIndex + 1} {question.text}
                      </p>
                      
                      <div className="flex gap-6">
                        <label className="inline-flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name={question.id}
                            value="yes"
                            checked={sectionAnswers[question.id] === "yes"}
                            onChange={() => onChange(question.id, "yes")}
                            className="h-4 w-4 text-slate-900 border-slate-300 focus:ring-slate-500"
                          />
                          <span className="text-slate-700">Yes</span>
                        </label>
                        
                        <label className="inline-flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name={question.id}
                            value="no"
                            checked={sectionAnswers[question.id] === "no"}
                            onChange={() => onChange(question.id, "no")}
                            className="h-4 w-4 text-slate-900 border-slate-300 focus:ring-slate-500"
                          />
                          <span className="text-slate-700">No</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Submit Button */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                type="button"
                onClick={resetAssessment}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition"
              >
                Reset
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 transition"
                disabled={progress < 100}
              >
                {progress < 100 ? `Complete Assessment (${progress}%)` : 'View Results'}
              </button>
            </div>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
