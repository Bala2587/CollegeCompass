import React, { useState } from 'react'
import {
  Calculator as CalculatorIcon, DollarSign, TrendingUp, Share2, Printer,
  Info, AlertCircle, CheckCircle2, RefreshCw,
  GraduationCap, Home, Stethoscope, BookOpen, User, Globe, Building2,
  ChevronDown, ChevronUp, Settings2
} from 'lucide-react'

// ─── Constants ────────────────────────────────────────────────────────────────
const STUDENT_TYPES = [
  {
    id: 'instate',
    label: 'In-State',
    defaultCostPerCredit: 400,
    icon: Home,
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-500/15',
    border: 'border-blue-500/40',
    tag: 'Most Affordable',
  },
  {
    id: 'outstate',
    label: 'Out-of-State',
    defaultCostPerCredit: 800,
    icon: Building2,
    color: 'from-purple-500 to-indigo-500',
    bg: 'bg-purple-500/15',
    border: 'border-purple-500/40',
    tag: 'Moderate Cost',
  },
  {
    id: 'private',
    label: 'International / Private',
    defaultCostPerCredit: 1000,
    icon: Globe,
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-500/15',
    border: 'border-pink-500/40',
    tag: 'Premium Tier',
  },
]

const INFLATION_RATE = 0.0342
const DEFAULT_CREDITS = 120
const DEFAULT_YEARS_IN_SCHOOL = 4
const DEFAULT_ANNUAL_COSTS = {
  roomBoard: 18000,
  personal: 4000,
  medical: 3000,
  books: 1500,
}

// ─── Calculation Helpers ───────────────────────────────────────────────────────
function calcTodayCost(costPerCredit, credits, yearsInSchool, annual) {
  const tuition = credits * costPerCredit
  const living = (annual.roomBoard + annual.personal + annual.medical + annual.books) * yearsInSchool
  return tuition + living
}

function calcInflatedCost(baseCost, yearsToCollege) {
  return baseCost * Math.pow(1 + INFLATION_RATE, yearsToCollege)
}

function calcFutureValue(initial, monthly, cagr, years) {
  const fvLump = initial * Math.pow(1 + cagr, years)
  const monthlyRate = cagr / 12
  const months = years * 12
  const fvMonthly =
    monthlyRate > 0
      ? monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
      : monthly * months
  return fvLump + fvMonthly
}

// ─── URL State helpers ──────────────────────────────────────────────────────
function encodeState(s) {
  const p = new URLSearchParams({
    type: s.studentType,
    ytc: s.yearsToCollege,
    init: s.initialSavings,
    mo: s.monthlySavings,
    cagr: s.cagr,
    cpc: s.costPerCredit,
    cr: s.credits,
    yis: s.yearsInSchool,
    rb: s.annual.roomBoard,
    pe: s.annual.personal,
    me: s.annual.medical,
    bk: s.annual.books,
  })
  return p.toString()
}

function decodeState(search) {
  const p = new URLSearchParams(search)
  const type = p.get('type') || 'instate'
  const defaultCpc = STUDENT_TYPES.find(t => t.id === type)?.defaultCostPerCredit || 400
  return {
    studentType: type,
    yearsToCollege: Number(p.get('ytc')) || 10,
    initialSavings: Number(p.get('init')) || 5000,
    monthlySavings: Number(p.get('mo')) || 300,
    cagr: Number(p.get('cagr')) || 0.12,
    costPerCredit: Number(p.get('cpc')) || defaultCpc,
    credits: Number(p.get('cr')) || DEFAULT_CREDITS,
    yearsInSchool: Number(p.get('yis')) || DEFAULT_YEARS_IN_SCHOOL,
    annual: {
      roomBoard: Number(p.get('rb')) || DEFAULT_ANNUAL_COSTS.roomBoard,
      personal: Number(p.get('pe')) || DEFAULT_ANNUAL_COSTS.personal,
      medical: Number(p.get('me')) || DEFAULT_ANNUAL_COSTS.medical,
      books: Number(p.get('bk')) || DEFAULT_ANNUAL_COSTS.books,
    },
  }
}

// ─── Sub-Components ────────────────────────────────────────────────────────────
function SliderInput({ label, id, value, onChange, min, max, step, format, icon: Icon, color }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="label flex items-center gap-1.5">
          {Icon && <Icon className={`w-3.5 h-3.5 ${color}`} />}
          {label}
        </label>
        <span className="text-white font-semibold text-sm">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-blue-500"
        style={{
          background: `linear-gradient(to right, #3b82f6 ${pct}%, rgba(255,255,255,0.15) ${pct}%)`
        }}
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  )
}

function NumberInput({ label, value, onChange, min, max, prefix, suffix, helpText }) {
  return (
    <div className="space-y-1">
      <label className="label text-xs">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">{prefix}</span>
        )}
        <input
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            const v = Number(e.target.value)
            if (!isNaN(v) && v >= (min ?? 0)) onChange(Math.min(v, max ?? Infinity))
          }}
          className={`input-field text-sm py-2.5 ${prefix ? 'pl-7' : ''} ${suffix ? 'pr-12' : ''}`}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">{suffix}</span>
        )}
      </div>
      {helpText && <p className="text-xs text-slate-500">{helpText}</p>}
    </div>
  )
}

function CostRow({ label, value, icon: Icon, color, sub }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-2">
        {Icon && <Icon className={`w-4 h-4 ${color} shrink-0`} />}
        <div>
          <div className="text-sm text-slate-300">{label}</div>
          {sub && <div className="text-xs text-slate-500">{sub}</div>}
        </div>
      </div>
      <div className="font-semibold text-white text-sm">${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
    </div>
  )
}

function SuccessMeter({ pct }) {
  const clamped = Math.min(100, Math.max(0, pct))
  const color =
    clamped >= 100 ? 'from-emerald-400 to-green-500' :
    clamped >= 75  ? 'from-blue-400 to-cyan-500' :
    clamped >= 50  ? 'from-amber-400 to-yellow-500' :
                     'from-red-400 to-pink-500'
  const label =
    clamped >= 100 ? '🎉 Fully Funded!' :
    clamped >= 75  ? '💪 Almost There' :
    clamped >= 50  ? '📈 Good Progress' :
                     '🚀 Just Getting Started'

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-300">Success Meter</span>
        <span className="text-sm font-bold text-white">{clamped.toFixed(1)}% Funded</span>
      </div>
      <div className="relative h-5 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-700 ease-out relative`}
          style={{ width: `${clamped}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
        </div>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="text-slate-400">{clamped >= 100 ? 'Surplus!' : `${(100 - clamped).toFixed(1)}% gap`}</span>
      </div>
    </div>
  )
}

// ─── Main Calculator ───────────────────────────────────────────────────────────
export default function Calculator() {
  const init = decodeState(window.location.search)

  const [studentType, setStudentType]       = useState(init.studentType)
  const [yearsToCollege, setYearsToCollege] = useState(init.yearsToCollege)
  const [initialSavings, setInitialSavings] = useState(init.initialSavings)
  const [monthlySavings, setMonthlySavings] = useState(init.monthlySavings)
  const [cagr, setCagr]                     = useState(init.cagr)
  const [copied, setCopied]                 = useState(false)
  const [showCosts, setShowCosts]           = useState(false)

  // Editable cost fields
  const [costPerCredit, setCostPerCredit]   = useState(init.costPerCredit)
  const [credits, setCredits]               = useState(init.credits)
  const [yearsInSchool, setYearsInSchool]   = useState(init.yearsInSchool)
  const [annual, setAnnual]                 = useState(init.annual)

  const updateAnnual = (key, val) => setAnnual(prev => ({ ...prev, [key]: val }))

  const selectedType = STUDENT_TYPES.find((t) => t.id === studentType)

  // When student type changes, reset costPerCredit to that type's default
  const handleStudentTypeChange = (id) => {
    setStudentType(id)
    const type = STUDENT_TYPES.find(t => t.id === id)
    setCostPerCredit(type.defaultCostPerCredit)
  }

  // Calculations
  const todayCost    = calcTodayCost(costPerCredit, credits, yearsInSchool, annual)
  const inflatedCost = calcInflatedCost(todayCost, yearsToCollege)
  const investmentFV = calcFutureValue(initialSavings, monthlySavings, cagr, yearsToCollege)
  const fundingGap   = inflatedCost - investmentFV
  const coveragePct  = (investmentFV / inflatedCost) * 100

  const tuitionToday = credits * costPerCredit
  const livingToday  = (annual.roomBoard + annual.personal + annual.medical + annual.books) * yearsInSchool

  // Share link
  const handleShare = () => {
    const qs = encodeState({ studentType, yearsToCollege, initialSavings, monthlySavings, cagr, costPerCredit, credits, yearsInSchool, annual })
    navigator.clipboard.writeText(`${window.location.origin}/calculator?${qs}`).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
    window.history.replaceState({}, '', `?${qs}`)
  }

  const handlePrint = () => window.print()

  const handleReset = () => {
    setStudentType('instate')
    setYearsToCollege(10)
    setInitialSavings(5000)
    setMonthlySavings(300)
    setCagr(0.12)
    setCostPerCredit(400)
    setCredits(DEFAULT_CREDITS)
    setYearsInSchool(DEFAULT_YEARS_IN_SCHOOL)
    setAnnual({ ...DEFAULT_ANNUAL_COSTS })
    window.history.replaceState({}, '', window.location.pathname)
  }

  const fmt_dollar = (v) => `$${Number(v).toLocaleString()}`
  const fmt_pct    = (v) => `${(v * 100).toFixed(0)}%`
  const fmt_yr     = (v) => `${v} yr${v === 1 ? '' : 's'}`

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">

      {/* Hero */}
      <div className="text-center space-y-3 print-section">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 text-blue-300 text-sm font-medium">
          <CalculatorIcon className="w-4 h-4" />
          College Cost Calculator
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Plan Your{' '}
          <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            College Future
          </span>
        </h1>
        <p className="text-slate-400 text-base max-w-xl mx-auto">
          Calculate the true inflation-adjusted cost of college and model how your savings close the gap.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="no-print flex flex-wrap items-center justify-center gap-3">
        <button onClick={handleShare} className="btn-secondary flex items-center gap-2 text-sm">
          {copied
            ? <><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Link Copied!</>
            : <><Share2 className="w-4 h-4" /> Share Link</>
          }
        </button>
        <button onClick={handlePrint} className="btn-secondary flex items-center gap-2 text-sm">
          <Printer className="w-4 h-4" /> Print Report
        </button>
        <button onClick={handleReset} className="btn-secondary flex items-center gap-2 text-sm">
          <RefreshCw className="w-4 h-4" /> Reset
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* ── LEFT: Inputs ───────────────────────────────────────── */}
        <div className="space-y-6">

          {/* Student Type */}
          <div className="card-glow p-6 space-y-4">
            <h2 className="section-title text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-blue-400" /> Student Type
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {STUDENT_TYPES.map((type) => {
                const Icon = type.icon
                const active = studentType === type.id
                return (
                  <button
                    key={type.id}
                    onClick={() => handleStudentTypeChange(type.id)}
                    className={`relative flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left
                      ${active
                        ? `${type.bg} ${type.border} shadow-lg`
                        : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                      }`}
                  >
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${type.color} shadow-md`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white">{type.label}</div>
                      <div className="text-sm text-slate-400">
                        ${type.defaultCostPerCredit.toLocaleString()} default/cr · {(type.defaultCostPerCredit * DEFAULT_CREDITS).toLocaleString()} default tuition
                      </div>
                    </div>
                    {active && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                    <div className={`absolute top-2 right-2 badge text-xs
                      ${active ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-500'}`}>
                      {type.tag}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ── Customize Costs (expandable) ── */}
          <div className="card-glow overflow-hidden">
            <button
              onClick={() => setShowCosts(v => !v)}
              className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors duration-200"
            >
              <h2 className="section-title text-lg flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-violet-400" />
                Customize Costs
              </h2>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span>{showCosts ? 'Collapse' : 'Expand to edit'}</span>
                {showCosts
                  ? <ChevronUp className="w-4 h-4" />
                  : <ChevronDown className="w-4 h-4" />
                }
              </div>
            </button>

            {showCosts && (
              <div className="px-6 pb-6 space-y-5 border-t border-white/10 pt-4">
                <p className="text-xs text-slate-400">
                  Override the default values below to match your specific institution or scenario.
                </p>

                {/* Tuition */}
                <div>
                  <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> Tuition
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <NumberInput
                      label="Cost per Credit ($)"
                      value={costPerCredit}
                      onChange={setCostPerCredit}
                      min={50} max={5000}
                      prefix="$"
                      helpText={`${selectedType.label} default: $${selectedType.defaultCostPerCredit}`}
                    />
                    <NumberInput
                      label="Total Credits"
                      value={credits}
                      onChange={setCredits}
                      min={60} max={200}
                      suffix="cr"
                      helpText="Standard B.S.: 120"
                    />
                  </div>
                </div>

                {/* Living Duration */}
                <NumberInput
                  label="Years in School"
                  value={yearsInSchool}
                  onChange={setYearsInSchool}
                  min={1} max={8}
                  suffix="yrs"
                  helpText="Living costs apply for each year enrolled"
                />

                {/* Annual Costs */}
                <div>
                  <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5" /> Annual Living Costs
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <NumberInput
                      label="Room & Board / yr"
                      value={annual.roomBoard}
                      onChange={(v) => updateAnnual('roomBoard', v)}
                      min={0} max={60000}
                      prefix="$"
                    />
                    <NumberInput
                      label="Personal Expenses / yr"
                      value={annual.personal}
                      onChange={(v) => updateAnnual('personal', v)}
                      min={0} max={20000}
                      prefix="$"
                    />
                    <NumberInput
                      label="Medical / Health / yr"
                      value={annual.medical}
                      onChange={(v) => updateAnnual('medical', v)}
                      min={0} max={20000}
                      prefix="$"
                    />
                    <NumberInput
                      label="Books & Supplies / yr"
                      value={annual.books}
                      onChange={(v) => updateAnnual('books', v)}
                      min={0} max={10000}
                      prefix="$"
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    const type = STUDENT_TYPES.find(t => t.id === studentType)
                    setCostPerCredit(type.defaultCostPerCredit)
                    setCredits(DEFAULT_CREDITS)
                    setYearsInSchool(DEFAULT_YEARS_IN_SCHOOL)
                    setAnnual({ ...DEFAULT_ANNUAL_COSTS })
                  }}
                  className="text-xs text-slate-400 hover:text-white border border-white/10 hover:border-white/30 rounded-lg px-3 py-1.5 transition-all duration-200"
                >
                  Reset to defaults
                </button>
              </div>
            )}
          </div>

          {/* Savings Plan */}
          <div className="card-glow p-6 space-y-6">
            <h2 className="section-title text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-400" /> Your Savings Plan
            </h2>

            <SliderInput
              id="years"
              label="Years Until College"
              value={yearsToCollege}
              onChange={setYearsToCollege}
              min={1} max={20} step={1}
              format={fmt_yr}
              icon={GraduationCap}
              color="text-blue-400"
            />
            <SliderInput
              id="initial"
              label="Initial Savings Today"
              value={initialSavings}
              onChange={setInitialSavings}
              min={0} max={200000} step={1000}
              format={fmt_dollar}
              icon={DollarSign}
              color="text-emerald-400"
            />
            <SliderInput
              id="monthly"
              label="Monthly Savings Contribution"
              value={monthlySavings}
              onChange={setMonthlySavings}
              min={0} max={5000} step={50}
              format={fmt_dollar}
              icon={DollarSign}
              color="text-cyan-400"
            />
            <SliderInput
              id="cagr"
              label="Expected Investment Return (CAGR)"
              value={cagr}
              onChange={setCagr}
              min={0.02} max={0.20} step={0.01}
              format={fmt_pct}
              icon={TrendingUp}
              color="text-violet-400"
            />

            <div className="flex items-start gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-xs text-slate-400">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                Default CAGR is <strong className="text-blue-300">12%</strong> — a historically strong equity return.
                Adjust to match your risk profile. Returns are not guaranteed.
              </span>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Results ─────────────────────────────────────── */}
        <div className="space-y-6 print-section">

          {/* Cost Breakdown */}
          <div className="card-glow p-6 space-y-4">
            <h2 className="section-title text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" /> Cost Breakdown
            </h2>

            <div className="space-y-1">
              <CostRow
                label={`Tuition (${credits} credits @ $${costPerCredit}/cr)`}
                value={tuitionToday}
                icon={GraduationCap}
                color="text-blue-400"
                sub="Today's estimate"
              />
              <CostRow
                label="Room & Board"
                value={annual.roomBoard * yearsInSchool}
                icon={Home}
                color="text-purple-400"
                sub={`$${annual.roomBoard.toLocaleString()}/yr × ${yearsInSchool} yrs`}
              />
              <CostRow
                label="Personal Expenses"
                value={annual.personal * yearsInSchool}
                icon={User}
                color="text-cyan-400"
                sub={`$${annual.personal.toLocaleString()}/yr × ${yearsInSchool} yrs`}
              />
              <CostRow
                label="Medical / Health"
                value={annual.medical * yearsInSchool}
                icon={Stethoscope}
                color="text-rose-400"
                sub={`$${annual.medical.toLocaleString()}/yr × ${yearsInSchool} yrs`}
              />
              <CostRow
                label="Books & Supplies"
                value={annual.books * yearsInSchool}
                icon={BookOpen}
                color="text-amber-400"
                sub={`$${annual.books.toLocaleString()}/yr × ${yearsInSchool} yrs`}
              />
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Total (Today's Dollars)</span>
                <span className="font-bold text-white">${todayCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                <div>
                  <div className="text-amber-300 font-semibold text-sm">Inflation-Adjusted Total</div>
                  <div className="text-xs text-slate-400">
                    {yearsToCollege} yr{yearsToCollege !== 1 ? 's' : ''} @ {(INFLATION_RATE * 100).toFixed(2)}% annual inflation
                  </div>
                </div>
                <span className="font-extrabold text-amber-300 text-xl">
                  ${inflatedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
          </div>

          {/* Investment Projection */}
          <div className="card-glow p-6 space-y-4">
            <h2 className="section-title text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" /> Investment Projection
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {[
                ['Initial Savings (now)', `$${initialSavings.toLocaleString()}`],
                ['Monthly Deposit', `$${monthlySavings.toLocaleString()}/mo`],
                ['Growth Rate (CAGR)', `${(cagr * 100).toFixed(0)}%`],
                ['Time Horizon', `${yearsToCollege} yrs`],
              ].map(([k, v]) => (
                <div key={k} className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="text-xs text-slate-400 mb-1">{k}</div>
                  <div className="font-bold text-white">{v}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
              <div>
                <div className="text-emerald-300 font-semibold">Projected Portfolio Value</div>
                <div className="text-xs text-slate-400">At end of {yearsToCollege}-year period</div>
              </div>
              <span className="font-extrabold text-emerald-300 text-xl">
                ${investmentFV.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>

          {/* Success Meter + Funding Status */}
          <div className="card-glow p-6 space-y-5">
            <h2 className="section-title text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-400" /> Funding Status
            </h2>

            <SuccessMeter pct={coveragePct} />

            {fundingGap > 0 ? (
              <div className="flex items-start gap-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                <div className="p-2 bg-red-500/20 rounded-xl shrink-0">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-red-300 text-lg">
                    Funding Gap: ${fundingGap.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                  <div className="text-slate-400 text-sm mt-0.5">
                    Your projected savings fall short. Consider increasing monthly contributions or your timeline.
                  </div>
                  <div className="mt-2 text-xs text-slate-500">
                    To close gap at 0% return:{' '}
                    <strong className="text-red-300">
                      +${(fundingGap / (yearsToCollege * 12)).toLocaleString(undefined, { maximumFractionDigits: 0 })}/month
                    </strong>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                <div className="p-2 bg-emerald-500/20 rounded-xl shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-emerald-300 text-lg">
                    🎉 Surplus: ${Math.abs(fundingGap).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                  <div className="text-slate-400 text-sm mt-0.5">
                    Your savings plan fully covers the projected college cost — with room to spare!
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Print Summary */}
          <div className="card border border-white/10 p-5 print-section">
            <div className="text-xs text-slate-500 uppercase tracking-widest mb-3">Report Summary</div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {[
                ['Student Type', selectedType.label],
                ['Cost per Credit', `$${costPerCredit}`],
                ['Total Credits', credits.toString()],
                ['Years in School', `${yearsInSchool} yrs`],
                ['Years to College', `${yearsToCollege} years`],
                ["Today's Total", `$${todayCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
                ['Inflation-Adjusted', `$${inflatedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
                ['Projected Portfolio', `$${investmentFV.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
                ['CAGR Assumed', `${(cagr * 100).toFixed(0)}%`],
                [fundingGap > 0 ? 'Funding Gap' : 'Surplus', `$${Math.abs(fundingGap).toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-white/5 py-1.5">
                  <span className="text-slate-400">{k}</span>
                  <span className="font-medium text-white">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Generated by CollegeCompass · {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
