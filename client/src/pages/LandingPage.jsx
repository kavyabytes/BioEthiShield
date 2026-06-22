import React from 'react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 bg-slate-950/95 sticky top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="text-xl font-semibold tracking-tight text-white">BioEthiShield</div>
          <div className="hidden md:flex items-center gap-6 text-slate-300">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#features" className="hover:text-white">Features</a>
            <Link to="/login" className="hover:text-white">Login</Link>
            <Link to="/register" className="hover:text-white">Register</Link>
          </div>
          <div className="md:hidden">
            <Link to="/login" className="text-slate-300 hover:text-white">Menu</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-8">
                <div className="inline-flex rounded-full bg-emerald-500/20 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200 ring-1 ring-emerald-500/20">
                  AI-powered biosafety intelligence
                </div>
                <div className="space-y-5">
                  <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    BioEthiShield brings ethical and biosafety assessments to your biotechnology workflows.
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-slate-300">
                    Analyze projects, review biosafety risk, generate compliance recommendations, and manage assessment history in one secure AI platform built for life science teams.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link to="/register" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400">
                    Get Started
                  </Link>
                  <a href="#features" className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-base font-semibold text-slate-100 transition hover:border-slate-500 hover:text-white">
                    Learn More
                  </a>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl bg-slate-900/70 p-4 ring-1 ring-slate-700">
                    <p className="text-2xl font-semibold text-white">24/7</p>
                    <p className="mt-2 text-sm text-slate-400">Biosafety assistance</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/70 p-4 ring-1 ring-slate-700">
                    <p className="text-2xl font-semibold text-white">100+</p>
                    <p className="mt-2 text-sm text-slate-400">Point risk evaluation</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/70 p-4 ring-1 ring-slate-700">
                    <p className="text-2xl font-semibold text-white">Secure</p>
                    <p className="mt-2 text-sm text-slate-400">JWT & bcrypt protection</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-500/10 via-transparent to-slate-950 blur-3xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-slate-950/40">
                  <div className="space-y-4">
                    <div className="rounded-3xl bg-slate-950/90 p-5">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-sm uppercase tracking-[0.22em]">BioEthiShield</span>
                        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">Live AI</span>
                      </div>
                      <div className="mt-4 space-y-3">
                        <div className="h-3 w-full rounded-full bg-slate-800" />
                        <div className="h-3 w-11/12 rounded-full bg-slate-800" />
                        <div className="h-3 w-9/12 rounded-full bg-slate-800" />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-3xl bg-slate-950/95 p-5 ring-1 ring-slate-800">
                        <p className="text-sm text-slate-400">Latest risk insight</p>
                        <p className="mt-3 text-lg font-semibold text-white">Critical biosafety concern detected</p>
                      </div>
                      <div className="rounded-3xl bg-slate-950/95 p-5 ring-1 ring-slate-800">
                        <p className="text-sm text-slate-400">Compliance score</p>
                        <p className="mt-3 text-lg font-semibold text-white">89 / 100</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-slate-900 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">About BioEthiShield</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">A unified platform for biosafety, ethics, and compliance.</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
              BioEthiShield helps teams assess risk across biosafety, environmental impact, human safety, ethics and regulation. Upload your research documents, chat with an AI assistant, and create audit-ready reports without leaving the platform.
            </p>
          </div>
        </section>

        <section id="features" className="bg-slate-950 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">Intelligent Assessment</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Risk engine built for biotech</h3>
                <p className="mt-3 text-slate-400">Receive structured scoring, risk levels, and guided recommendations for biosafety and ethics compliance.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">Multi-format Input</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Upload docs, slides, images, and audio</h3>
                <p className="mt-3 text-slate-400">Extract text and analyze research files from PDFs, DOCX, PPTX, images, and voice recordings.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">Shared Reports</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Audit-ready, shareable outputs</h3>
                <p className="mt-3 text-slate-400">Generate PDF reports and public chat links for stakeholder review and regulatory oversight.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">Designed for teams</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">Modern SaaS experience for bioethics and institutional review.</h3>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-xl font-semibold text-white">Secure authentication</p>
                <p className="mt-3 text-slate-400">JWT login, hashed passwords, role-based access for students and faculty.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-xl font-semibold text-white">Responsive dashboards</p>
                <p className="mt-3 text-slate-400">Mobile-friendly views, chat history, saved assessments, and summary analytics.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-xl font-semibold text-white">Actionable insights</p>
                <p className="mt-3 text-slate-400">Clear risk levels, ethical concerns, and compliance guidance for every project.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xl font-semibold text-white">BioEthiShield</p>
              <p className="mt-2 max-w-md text-sm text-slate-400">AI-powered biosafety and bioethics assessment platform for modern biotech teams.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-slate-400">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#features" className="hover:text-white">Features</a>
              <Link to="/login" className="hover:text-white">Login</Link>
              <Link to="/register" className="hover:text-white">Register</Link>
            </div>
          </div>
          <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500">© 2026 BioEthiShield. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
