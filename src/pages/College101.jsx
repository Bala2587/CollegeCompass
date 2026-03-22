import React from 'react'
import {
  BookOpen, Clock, TrendingUp, AlertTriangle, GraduationCap,
  Award, Library, Calculator, Info, ChevronRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const degreeData = [
  {
    icon: GraduationCap,
    title: "Bachelor's Degree",
    credits: '120 Credits',
    duration: '4 Years',
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    glow: 'shadow-blue-500/20',
    description:
      "The standard undergraduate degree covering a broad curriculum with depth in a chosen major. Typically structured as 30 credits per academic year across 4 years.",
    breakdown: [
      { label: 'Credits per semester', value: '15 credits' },
      { label: 'Semesters total', value: '8 semesters' },
      { label: 'Academic year', value: '30 credits' },
    ],
  },
  {
    icon: Award,
    title: "Master's Degree",
    credits: '30–60 Credits',
    duration: '1–2 Years',
    color: 'from-purple-500 to-pink-600',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    description:
      "A graduate-level degree focusing on advanced study or research in a specific discipline. Duration depends on full-time vs part-time enrollment and program intensity.",
    breakdown: [
      { label: 'Minimum credits', value: '30 credits' },
      { label: 'Maximum credits', value: '60 credits' },
      { label: 'Typical duration', value: '1.5 years' },
    ],
  },
]

const creditFacts = [
  {
    icon: Clock,
    title: '1 Credit = 1 Hour of Class',
    desc: 'Each credit represents one contact hour with your professor per week during a standard semester.',
    color: 'text-blue-400',
  },
  {
    icon: Library,
    title: '2 Hours of Self-Study',
    desc: 'For every class hour, expect 2 additional hours of reading, homework, or project work outside class.',
    color: 'text-purple-400',
  },
  {
    icon: Calculator,
    title: '3 Hours Total Per Credit',
    desc: '1 credit = 3 hours of total commitment per week. A 15-credit semester = ~45 hours of weekly academic work.',
    color: 'text-green-400',
  },
]

const inflationPoints = [
  'Public university tuition has risen at roughly 3–4% annually for decades',
  'Room & Board costs compound alongside tuition at similar rates',
  'The 3.42% rate used here is a conservative, historically-grounded estimate',
  'A $30,000/year cost today becomes ~$34,800 in just 5 years at this rate',
  'Early investment planning is the most powerful hedge against tuition inflation',
]

export default function College101() {
  const yrs = 5
  const baseCost = 30000
  const inflated = baseCost * Math.pow(1.0342, yrs)

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      {/* Hero */}
      <section className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 text-blue-300 text-sm font-medium mb-2">
          <BookOpen className="w-4 h-4" />
          Educational Guide
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          College <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">101</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Everything families need to know about degree structures, credit systems,
          and why planning for college costs <em>early</em> is so critical.
        </p>
      </section>

      {/* Degree Types */}
      <section className="space-y-4">
        <h2 className="section-title flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-blue-400" />
          Degree Types
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {degreeData.map((deg) => {
            const Icon = deg.icon
            return (
              <div
                key={deg.title}
                className={`card-glow p-6 space-y-4 ${deg.bg} border ${deg.border} shadow-xl ${deg.glow}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${deg.color} shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Duration</div>
                    <div className="font-bold text-white">{deg.duration}</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{deg.title}</h3>
                  <div className={`text-sm font-semibold bg-gradient-to-r ${deg.color} bg-clip-text text-transparent`}>
                    {deg.credits}
                  </div>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">{deg.description}</p>
                </div>

                {/* Breakdown */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  {deg.breakdown.map((b) => (
                    <div key={b.label} className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">{b.label}</span>
                      <span className="text-white font-medium">{b.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Credit Definition */}
      <section className="space-y-4">
        <h2 className="section-title flex items-center gap-2">
          <Info className="w-6 h-6 text-purple-400" />
          What Is a Credit Hour?
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {creditFacts.map((fact) => {
            const Icon = fact.icon
            return (
              <div key={fact.title} className="card p-5 space-y-3 hover:bg-white/8 transition-colors duration-200">
                <Icon className={`w-8 h-8 ${fact.color}`} />
                <h3 className="font-semibold text-white">{fact.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{fact.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Visual Formula */}
        <div className="card p-6 flex flex-wrap items-center justify-center gap-3 text-center">
          <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl px-5 py-3">
            <div className="text-2xl font-bold text-blue-300">1</div>
            <div className="text-xs text-slate-400 mt-0.5">Class Hour</div>
          </div>
          <div className="text-2xl font-bold text-slate-500">+</div>
          <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl px-5 py-3">
            <div className="text-2xl font-bold text-purple-300">2</div>
            <div className="text-xs text-slate-400 mt-0.5">Study Hours</div>
          </div>
          <div className="text-2xl font-bold text-slate-500">=</div>
          <div className="bg-green-500/20 border border-green-500/30 rounded-xl px-5 py-3">
            <div className="text-2xl font-bold text-green-300">1 Credit</div>
            <div className="text-xs text-slate-400 mt-0.5">Unit of Progress</div>
          </div>
        </div>
      </section>

      {/* Inflation Alert */}
      <section className="space-y-4">
        <h2 className="section-title flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-amber-400" />
          The Inflation Alert
        </h2>

        <div className="card border border-amber-500/30 bg-amber-500/5 p-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-500/20 rounded-xl shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">3.42% Annual College Cost Increase</h3>
              <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                College costs don't stay static. Based on historical data, tuition and related
                expenses at U.S. institutions have grown at approximately <strong className="text-amber-300">3.42% per year</strong>.
                This means a cost that seems manageable today could be substantially higher
                by the time your child is ready to enroll.
              </p>
            </div>
          </div>

          {/* Live Example */}
          <div className="bg-black/20 rounded-xl p-4 mt-2">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Real-World Example (5 Years)</div>
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <div className="text-sm text-slate-400">Today's Cost</div>
                <div className="text-xl font-bold text-white">
                  ${baseCost.toLocaleString()}
                  <span className="text-sm text-slate-400 font-normal">/year</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-amber-400" />
              <div>
                <div className="text-sm text-slate-400">In {yrs} Years at 3.42%</div>
                <div className="text-xl font-bold text-amber-300">
                  ${inflated.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  <span className="text-sm text-slate-400 font-normal">/year</span>
                </div>
              </div>
              <div className="ml-auto bg-red-500/20 border border-red-500/30 rounded-lg px-3 py-1.5">
                <div className="text-xs text-slate-400">Extra Cost</div>
                <div className="font-bold text-red-300">
                  +${(inflated - baseCost).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>

          {/* Bullet Points */}
          <ul className="space-y-2">
            {inflationPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center space-y-4 pb-4">
        <h2 className="text-xl font-bold text-white">Ready to See Your Numbers?</h2>
        <p className="text-slate-400 text-sm">
          Use the CollegeCompass Calculator to model your family's specific situation.
        </p>
        <Link to="/calculator" className="btn-primary inline-flex items-center gap-2">
          <Calculator className="w-4 h-4" />
          Open the Calculator
        </Link>
      </section>
    </main>
  )
}
