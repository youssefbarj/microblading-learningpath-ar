"use client"

import { useState } from "react"
import { Trash2, Droplets, Flame, AlertTriangle, ShieldCheck, XCircle, CheckCircle, ArrowRight } from "lucide-react"

// --- DATA ---

// Simulation 1: Selective Sorting
const SORTING_ITEMS = [
  { id: 1, name: "Cuticle Nipper", material: "Metal", category: "sterilization", icon: "✂️" },
  { id: 2, name: "Used Cotton Pad", material: "Cotton/Organic", category: "trash", icon: "☁️" },
  { id: 3, name: "Wax Spatula", material: "Wood", category: "trash", icon: "🪵" },
  { id: 4, name: "Mask Bowl", material: "Plastic", category: "disinfection", icon: "🥣" },
  { id: 5, name: "Scissors", material: "Metal", category: "sterilization", icon: "✂️" },
  { id: 6, name: "Nail File", material: "Cardboard", category: "trash", icon: "📄" },
  { id: 7, name: "Pumice Stone", material: "Stone/Porous", category: "trash", icon: "🪨" },
]

const BINS = [
  {
    id: "trash",
    label: "Trash",
    sub: "Single Use / Non-Hazardous",
    color: "bg-gray-100 border-gray-300",
    icon: Trash2,
  },
  {
    id: "disinfection",
    label: "Disinfection",
    sub: "Plastic / Surfaces",
    color: "bg-blue-50 border-blue-200",
    icon: Droplets,
  },
  {
    id: "sterilization",
    label: "Sterilization",
    sub: "Metal / Critical",
    color: "bg-red-50 border-red-200",
    icon: Flame,
  },
]

// Simulation 2: Dermatology
const DERMA_CARDS = [
  { id: 1, name: "Cold Sore (Herpes)", img: "👄", contagious: true, info: "HIGHLY CONTAGIOUS (Virus). Refuse the treatment." },
  {
    id: 2,
    name: "Eczema",
    img: "🌵",
    contagious: false,
    info: "NOT CONTAGIOUS. Chronic inflammation. Treatment authorized (gentle products).",
  },
  {
    id: 3,
    name: "Nail Fungus",
    img: "💅",
    contagious: true,
    info: "CONTAGIOUS (Fungus). Refuse manicure/pedicure.",
  },
  {
    id: 4,
    name: "Psoriasis",
    img: "⚪",
    contagious: false,
    info: "NOT CONTAGIOUS. Autoimmune disease. Treatment authorized.",
  },
  { id: 5, name: "Warts", img: "✋", contagious: true, info: "CONTAGIOUS (Papillomavirus). Avoid or cover." },
  {
    id: 6,
    name: "Hives (Urticaria)",
    img: "🔴",
    contagious: false,
    info: "NOT CONTAGIOUS. Allergic reaction. Treatment authorized.",
  },
]

// Simulation 3: Waxing Safety
const EPILATION_CASES = [
  {
    id: 1,
    zone: "Underarms",
    history: "Type 1 Diabetes (insulin-dependent)",
    obs: "Healthy skin",
    correct: "orange",
    feedback:
      "Caution required: Diabetes causes slow healing and loss of sensitivity. Avoid excessively hot wax.",
  },
  {
    id: 2,
    zone: "Eyebrows",
    history: "Currently on Accutane treatment",
    obs: "Thin skin, dry lips",
    correct: "red",
    feedback:
      "Safety Ensured (Refusal): Accutane thins the skin extremely. Risk of skin tearing! PROHIBITED during treatment + 6 months after.",
  },
  {
    id: 3,
    zone: "Legs",
    history: "None",
    obs: "Significant varicose veins, painful to the touch",
    correct: "red",
    feedback:
      "Safety Ensured: Heat dilates veins. Prohibited from applying hot wax on them. Work around them or use cold strips/razor.",
  },
  {
    id: 4,
    zone: "Bikini Area",
    history: "None",
    obs: "Raised mole (Naevus) with hair",
    correct: "orange",
    feedback:
      "Caution required: Never wax over a mole (risk of trauma). Work around it or cut the hair with scissors.",
  },
  {
    id: 5,
    zone: "Upper Lip",
    history: "None",
    obs: "Healthy skin",
    correct: "green",
    feedback: "Green Light: No visible contraindication. You may proceed with the treatment.",
  },
]

// --- COMPONENTS ---

// 1. Sorting Game Component
const SortingGame = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const currentItem = SORTING_ITEMS[currentIndex]

  const handleSort = (binId: string) => {
    if (completed) return

    if (binId === currentItem.category) {
      setFeedback({
        type: "success",
        message: "Excellent! That's the right container.",
      })
      setScore(score + 1)
    } else {
      const correctBinLabel = BINS.find((b) => b.id === currentItem.category)?.label
      setFeedback({
        type: "error",
        message: `Wrong! No, ${currentItem.name} is made of ${currentItem.material}. The correct choice was: ${correctBinLabel}.`,
      })
    }
  }

  const nextItem = () => {
    setFeedback(null)
    if (currentIndex < SORTING_ITEMS.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setCompleted(true)
    }
  }

  const restart = () => {
    setCurrentIndex(0)
    setScore(0)
    setCompleted(false)
    setFeedback(null)
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-center mb-2 text-slate-800">Mission: Selective Sorting</h2>
      <p className="text-center text-gray-500 mb-8 text-sm">
        Sort each item into the correct container to ensure sanitary safety.
      </p>

      {completed ? (
        <div className="text-center py-10">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Completed!</h3>
          <p className="text-gray-600 mb-6">
            Final Score: {score} / {SORTING_ITEMS.length}
          </p>
          <button
            onClick={restart}
            className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
          >
            Restart
          </button>
        </div>
      ) : (
        <>
          {/* Card to sort */}
          <div className="flex justify-center mb-10">
            <div className="bg-white border-2 border-indigo-100 p-8 rounded-2xl shadow-lg w-64 text-center transform transition-all hover:scale-105">
              <div className="text-5xl mb-4">{currentItem.icon}</div>
              <h3 className="text-xl font-bold text-slate-800">{currentItem.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{currentItem.material}</p>
            </div>
          </div>

          {/* Feedback Overlay */}
          {feedback && (
            <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-in fade-in zoom-in duration-200">
                <div
                  className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${feedback.type === "success" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                >
                  {feedback.type === "success" ? <CheckCircle size={32} /> : <XCircle size={32} />}
                </div>
                <h3
                  className={`text-xl font-bold mb-2 ${feedback.type === "success" ? "text-green-700" : "text-red-700"}`}
                >
                  {feedback.type === "success" ? "Well Done!" : "Error!"}
                </h3>
                <p className="text-gray-600 mb-6">{feedback.message}</p>
                <button
                  onClick={nextItem}
                  className="w-full py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* Bins */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BINS.map((bin) => {
              const Icon = bin.icon
              return (
                <button
                  key={bin.id}
                  onClick={() => handleSort(bin.id)}
                  className={`p-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all hover:bg-opacity-50 active:scale-95 ${bin.color} border-opacity-50 hover:border-opacity-100`}
                >
                  <Icon size={28} className="mb-2 text-gray-700" />
                  <span className="font-bold text-gray-800">{bin.label}</span>
                  <span className="text-xs text-gray-500 text-center mt-1">{bin.sub}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex justify-between text-sm text-gray-400">
            <span>
              Item {currentIndex + 1} of {SORTING_ITEMS.length}
            </span>
            <span>Score: {score}</span>
          </div>
        </>
      )}
    </div>
  )
}

// 2. Dermatology Flashcards
const DermaGame = () => {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({})

  const toggleFlip = (id: number) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-xl font-bold text-center mb-2 text-slate-800">Aesthetic Dermatology</h2>
      <p className="text-center text-gray-500 mb-8 text-sm">
        Know how to identify to avoid contamination. Click to see the verdict.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {DERMA_CARDS.map((card) => (
          <div key={card.id} className="h-48 cursor-pointer perspective group" onClick={() => toggleFlip(card.id)}>
            <div
              className={`relative w-full h-full duration-500 preserve-3d transition-transform ${flipped[card.id] ? "[transform:rotateY(180deg)]" : ""}`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front */}
              <div
                className="absolute w-full h-full bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center hover:shadow-md transition-shadow"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="text-4xl mb-4">{card.img}</div>
                <h3 className="font-bold text-lg text-slate-700">{card.name}</h3>
                <p className="text-xs text-gray-400 mt-2">Click to reveal</p>
              </div>

              {/* Back */}
              <div
                className={`absolute w-full h-full bg-white rounded-xl shadow-sm border p-6 flex flex-col items-center justify-center ${card.contagious ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}`}
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <div
                  className={`text-sm font-bold mb-2 uppercase tracking-wide ${card.contagious ? "text-red-600" : "text-green-600"}`}
                >
                  {card.contagious ? "Highly Contagious" : "Not Contagious"}
                </div>
                <p className="text-center text-sm text-gray-700 leading-relaxed">{card.info}</p>
                <div
                  className={`mt-4 px-3 py-1 rounded-full text-xs font-bold ${card.contagious ? "bg-red-200 text-red-800" : "bg-green-200 text-green-800"}`}
                >
                  {card.contagious ? "REFUSE" : "TREATMENT AUTHORIZED"}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// 3. Waxing Safety Game
const EpilationGame = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [feedback, setFeedback] = useState<{ status: string; message: string } | null>(null)

  const currentCase = EPILATION_CASES[currentIndex]

  const handleDecision = (decision: string) => {
    const isCorrect = decision === currentCase.correct

    setFeedback({
      status: isCorrect ? "correct" : "info",
      message: currentCase.feedback,
    })
  }

  const nextCase = () => {
    setFeedback(null)
    setCurrentIndex((prev) => (prev + 1) % EPILATION_CASES.length)
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Waxing Safety</h2>
          <p className="text-xs text-gray-500">
            Case {currentIndex + 1} / {EPILATION_CASES.length}
          </p>
        </div>
        {feedback && (
          <button
            onClick={nextCase}
            className="flex items-center gap-1 text-sm font-bold text-indigo-600 hover:underline"
          >
            Next Case <ArrowRight size={16} />
          </button>
        )}
      </div>

      {/* Client File */}
      <div className="bg-slate-50 rounded-lg p-5 mb-6 border border-slate-200">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Client File</h3>

        <div className="space-y-4">
          <div>
            <span className="block text-xs text-gray-500 mb-1">REQUESTED AREA</span>
            <span className="font-bold text-slate-800 text-lg">{currentCase.zone}</span>
          </div>

          <div>
            <span className="block text-xs text-gray-500 mb-1">MEDICAL HISTORY</span>
            <div className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
              <span className="text-slate-700">{currentCase.history}</span>
            </div>
          </div>

          <div>
            <span className="block text-xs text-gray-500 mb-1">VISUAL OBSERVATION</span>
            <div className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0"></span>
              <span className="text-slate-700">{currentCase.obs}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decision Buttons */}
      {!feedback ? (
        <div className="space-y-3">
          <p className="text-sm font-bold text-gray-700 mb-2">Your Safety Decision:</p>

          <button
            onClick={() => handleDecision("green")}
            className="w-full p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 font-bold flex items-center justify-center gap-2 hover:bg-green-100 transition"
          >
            <CheckCircle size={20} /> GREEN LIGHT: Wax without risk
          </button>

          <button
            onClick={() => handleDecision("orange")}
            className="w-full p-4 rounded-lg bg-orange-50 border border-orange-200 text-orange-800 font-bold flex items-center justify-center gap-2 hover:bg-orange-100 transition"
          >
            <AlertTriangle size={20} /> ORANGE: Adapt the technique
          </button>

          <button
            onClick={() => handleDecision("red")}
            className="w-full p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition"
          >
            <ShieldCheck size={20} /> RED LIGHT: Refuse the treatment
          </button>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white border-2 border-indigo-100 rounded-xl p-6 text-center shadow-lg">
            <div className="mb-4">
              {currentCase.correct === "red" && <ShieldCheck size={48} className="mx-auto text-red-500" />}
              {currentCase.correct === "orange" && <AlertTriangle size={48} className="mx-auto text-orange-500" />}
              {currentCase.correct === "green" && <CheckCircle size={48} className="mx-auto text-green-500" />}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">
              {currentCase.correct === "red"
                ? "Refusal Necessary"
                : currentCase.correct === "orange"
                  ? "Caution Required"
                  : "Safety Ensured"}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">{feedback.message}</p>
            <button
              onClick={nextCase}
              className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition"
            >
              Next Case
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// --- MAIN APP ---

export default function EsthetiquePro() {
  const [activeTab, setActiveTab] = useState("sorting")

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-black bg-gradient-to-r from-pink-500 to-violet-600 bg-clip-text text-transparent">
              Esthetics Pro
            </h1>
            <nav className="flex space-x-1">
              {[
                { id: "sorting", label: "Selective Sorting" },
                { id: "derma", label: "Diagnosis" },
                { id: "safety", label: "Waxing Safety" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                    activeTab === tab.id ? "bg-slate-900 text-white" : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="animate-in fade-in duration-500">
          {activeTab === "sorting" && <SortingGame />}
          {activeTab === "derma" && <DermaGame />}
          {activeTab === "safety" && <EpilationGame />}
        </div>
      </main>
    </div>
  )
}
