"use client";

import React from "react";
import Link from "next/link";
import {
  HiArrowLeft,
  HiShieldCheck,
  HiAcademicCap,
  HiHeart,
  HiLightBulb,
  HiUsers,
  HiCheckCircle,
} from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <AboutHeader />
      <main>
        <AboutHero />
        <HowItWorks />
        <WhyTrust />
        <TeamSection />
      </main>
      <AboutFooter />
    </div>
  );
}

function AboutHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white">
            <MdPsychology className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold tracking-tight">CalmCheck</p>
            <p className="text-xs text-slate-500">
              Early screening. Real guidance.
            </p>
          </div>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </header>
  );
}

function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_60rem_at_20%_10%,#e2e8f0_10%,transparent_40%),radial-gradient(80rem_60rem_at_80%_10%,#f1f5f9_10%,transparent_40%)]" />
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-20 lg:px-6 lg:py-24">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-600">
          <HiHeart className="h-4 w-4 text-red-500" />
          Mental health awareness
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          About <span className="text-slate-500">CalmCheck</span>
        </h1>
        <p className="mt-4 mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          We believe everyone deserves accessible, evidence-based tools to understand their mental health. 
          CalmCheck provides gentle, clinically-informed self-assessments to help you take the first step 
          toward better mental wellness.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: HiAcademicCap,
      title: "Evidence-Based Questions",
      description: "Our assessments use clinically validated screening tools adapted for self-reflection."
    },
    {
      icon: HiLightBulb,
      title: "Personalized Insights",
      description: "Get a gentle summary of your responses with clear, actionable next steps."
    },
    {
      icon: HiShieldCheck,
      title: "Privacy First",
      description: "Your responses stay private. We don't store personal data or share information."
    }
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            How CalmCheck Works
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Simple, private, and designed with your wellbeing in mind
          </p>
        </div>
        
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                <step.icon className="h-8 w-8 text-slate-700" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyTrust() {
  const features = [
    "No diagnosis - just guidance and education",
    "Based on established clinical screening tools",
    "Completely anonymous and private",
    "Skip any questions you're not comfortable with",
    "Clear next steps and resources",
    "Free and accessible to everyone"
  ];

  return (
    <section className="border-t border-slate-200 bg-slate-50/60 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 lg:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Why Trust CalmCheck?
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Transparency and safety are at the core of everything we do
          </p>
        </div>
        
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <HiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span className="text-sm text-slate-700">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong className="text-slate-800">Important:</strong> CalmCheck is an educational tool, 
            not a medical service. Our assessments cannot diagnose mental health conditions. If you're 
            experiencing distress or crisis, please contact a mental health professional or emergency 
            services immediately.
          </p>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center lg:px-6">
        <div className="flex items-center justify-center gap-3 mb-6">
          <HiUsers className="h-8 w-8 text-slate-600" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Our Mission
          </h2>
        </div>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          Mental health support should be accessible, stigma-free, and empowering. We're building 
          tools that help people understand their mental wellness and connect with appropriate care 
          when needed. Every small step toward awareness matters.
        </p>
        <div className="mt-8">
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
          >
            Start Your Assessment
          </Link>
        </div>
      </div>
    </section>
  );
}

function AboutFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-grid h-8 w-8 place-items-center rounded-xl bg-slate-900 text-white">
              <MdPsychology className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold">CalmCheck</span>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            CalmCheck provides educational self‑assessments and resources.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <Link href="/articles" className="hover:text-slate-900">Articles</Link>
            <Link href="/assessment" className="hover:text-slate-900">Assessment</Link>
          </div>
        </div>
        <div className="mt-6 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} CalmCheck. Educational tool only - not medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
