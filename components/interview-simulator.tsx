"use client"

import { useState, useEffect, useRef } from "react"
import { Smile, Award, RefreshCw, ChevronRight, User, CheckCircle2, XCircle } from "lucide-react"

// --- CONFIGURATION ---
const INITIAL_SCORES = {
  sourire: 30,
  competence: 30,
}

const WIN_THRESHOLD = 70 // Average score needed to win

// --- SCENARIO DATA ---
const SCENARIO = [
  {
    id: 1,
    speaker: "مديرة السبا",
    text: "مرحباً. أنا المديرة. شكراً على حضوركِ. زيّكِ... مثير للاهتمام.",
    options: [
      {
        id: "A",
        text: "نعم، هذا زيّي اليومي، وأنا مرتاحة فيه.",
        feedback: "نصيحة: المظهر أساسي في الصالون. الزيّ غير المرتّب يُرسل إشارة خاطئة.",
        scoreImpact: { sourire: -10, competence: -10 },
        isCorrect: false,
      },
      {
        id: "B",
        text: "اخترتُ زيّاً نظيفاً ومهنياً كما يتطلب المجال.",
        feedback:
          "نصيحة: ممتاز. المظهر الخارجي هو أول معيار للحكم (مريول، شعر مربوط).",
        scoreImpact: { sourire: +10, competence: +10 },
        isCorrect: true,
      },
    ],
  },
  {
    id: 2,
    speaker: "مديرة السبا",
    text: "حسناً. تصل عميلة متأخرة 20 دقيقة عن موعد العناية بوجهها وهي متوتّرة جداً. ماذا تفعلين؟",
    options: [
      {
        id: "A",
        text: "أخبرها أن الوقت تأخر، عندي مواعيد أخرى.",
        feedback: "نصيحة: قلة المرونة. صرف عميلة دون حلّ يضرّ بسمعة السبا.",
        scoreImpact: { sourire: -10, competence: 0 },
        isCorrect: false,
      },
      {
        id: "B",
        text: "أستقبلها بابتسامة وأقترح جلسة أقصر حتى لا يختلّ الجدول.",
        feedback: "نصيحة: إجابة ممتازة! تُظهرين المرونة وتحافظين على الابتسامة.",
        scoreImpact: { sourire: +20, competence: +10 },
        isCorrect: true,
      },
    ],
  },
  {
    id: 3,
    speaker: "مديرة السبا",
    text: "أخبريني عن مهاراتكِ التقنية. ما الذي يُميّزكِ؟",
    options: [
      {
        id: "A",
        text: "أتقن إزالة الشعر بالشمع الساخن والبارد، وكذلك التدليك المُريح.",
        feedback: "نصيحة: جيد جداً. ذكر مهارات محدّدة يُطمئن بشأن خبرتكِ التقنية.",
        scoreImpact: { sourire: 0, competence: +20 },
        isCorrect: true,
      },
      {
        id: "B",
        text: "أتعلّم بسرعة، يمكنني فعل أيّ شيء.",
        feedback: "نصيحة: مبهم بعض الشيء. صاحبة العمل تحتاج إلى معرفة مهاراتكِ الفعلية.",
        scoreImpact: { sourire: 0, competence: -5 },
        isCorrect: false,
      },
    ],
  },
  {
    id: 4,
    speaker: "مديرة السبا",
    text: "شكراً. سؤال أخير: لماذا أختاركِ أنتِ؟",
    options: [
      {
        id: "A",
        text: "أحتاج إلى العمل.",
        feedback: "نصيحة: غياب الدافع للقطاع. تحدّثي عمّا تُضيفينه للمؤسسة.",
        scoreImpact: { sourire: -10, competence: -10 },
        isCorrect: false,
      },
      {
        id: "B",
        text: "بسبب رقّتي، صوتي المهدّئ، وشغفي براحة العميلة.",
        feedback: "نصيحة: أحسنتِ. 'لمسة الصوت' والشغف من أهمّ المؤهّلات لبناء ولاء العميلات.",
        scoreImpact: { sourire: +15, competence: +10 },
        isCorrect: true,
      },
    ],
  },
]

export default function InterviewSimulator() {
  const [currentStep, setCurrentStep] = useState(0)
  const [history, setHistory] = useState([])
  const [scores, setScores] = useState(INITIAL_SCORES)
  const [gameState, setGameState] = useState("playing") // 'playing', 'won', 'lost'
  const bottomRef = useRef(null)

  // Auto-scroll to bottom of chat
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [history, currentStep])

  const handleChoice = (option) => {
    // 1. Update scores
    const newScores = {
      sourire: Math.min(100, Math.max(0, scores.sourire + option.scoreImpact.sourire)),
      competence: Math.min(100, Math.max(0, scores.competence + option.scoreImpact.competence)),
    }
    setScores(newScores)

    // 2. Add interaction to history
    const newHistoryItem = {
      question: SCENARIO[currentStep].text,
      answer: option.text,
      feedback: option.feedback,
      isCorrect: option.isCorrect,
      speaker: SCENARIO[currentStep].speaker,
    }
    setHistory([...history, newHistoryItem])

    // 3. Progress or End Game
    if (currentStep < SCENARIO.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      finishGame(newScores)
    }
  }

  const finishGame = (finalScores) => {
    const average = (finalScores.sourire + finalScores.competence) / 2
    if (average >= WIN_THRESHOLD) {
      setGameState("won")
    } else {
      setGameState("lost")
    }
  }

  const restartGame = () => {
    setCurrentStep(0)
    setHistory([])
    setScores(INITIAL_SCORES)
    setGameState("playing")
  }

  return (
    <div className="flex flex-col md:flex-row h-[600px] w-full max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden font-sans border border-slate-200">
      {/* --- LEFT COLUMN: AVATAR --- */}
      <div className="w-full md:w-1/3 bg-slate-50 relative flex items-center justify-center border-r border-slate-100">
        <img src="/images/spa-manager.png" alt="مديرة السبا" className="w-full h-full object-cover opacity-95" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-12">
          <h2 className="text-white font-bold text-xl">مديرة السبا</h2>
          <p className="text-pink-200 text-sm">مقابلة عمل</p>
        </div>
      </div>

      {/* --- RIGHT COLUMN: INTERFACE --- */}
      <div className="w-full md:w-2/3 flex flex-col bg-white">
        {/* HEADER: SCORES */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex gap-4">
          <div className="flex-1">
            <div className="flex justify-between mb-1">
              <span className="flex items-center text-xs font-bold text-pink-600 uppercase tracking-wider">
                <Smile className="w-3 h-3 mr-1" /> الابتسامة / الموقف
              </span>
              <span className="text-xs font-bold text-slate-600">{scores.sourire}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${scores.sourire}%` }}
              ></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex justify-between mb-1">
              <span className="flex items-center text-xs font-bold text-purple-600 uppercase tracking-wider">
                <Award className="w-3 h-3 mr-1" /> الكفاءة
              </span>
              <span className="text-xs font-bold text-slate-600">{scores.competence}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${scores.competence}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
          {/* History */}
          {history.map((item, index) => (
            <div key={index} className="space-y-4 opacity-70 hover:opacity-100 transition-opacity">
              {/* Manager Question (History) */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-slate-500" />
                </div>
                <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none text-slate-700 text-sm shadow-sm max-w-[85%]">
                  <p className="font-bold text-xs text-slate-400 mb-1">{item.speaker}</p>
                  {item.question}
                </div>
              </div>

              {/* User Answer (History) */}
              <div className="flex gap-3 flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                </div>
                <div className="bg-pink-50 p-3 rounded-2xl rounded-tr-none text-slate-800 text-sm shadow-sm border border-pink-100 max-w-[85%]">
                  {item.answer}
                </div>
              </div>

              {/* Feedback */}
              <div className="flex justify-center">
                <div
                  className={`text-xs px-3 py-1 rounded-full flex items-center gap-2 ${item.isCorrect ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
                >
                  {item.isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {item.feedback}
                </div>
              </div>

              <div className="border-b border-slate-50 w-1/2 mx-auto"></div>
            </div>
          ))}

          {/* Current Question */}
          {gameState === "playing" && (
            <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="w-10 h-10 rounded-full bg-purple-100 border-2 border-white shadow-sm flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div className="bg-white border-2 border-purple-50 p-4 rounded-2xl rounded-tl-none text-slate-800 shadow-md">
                <p className="font-bold text-xs text-purple-400 mb-1 uppercase tracking-wide">
                  {SCENARIO[currentStep].speaker}
                </p>
                <p className="text-lg leading-relaxed">{SCENARIO[currentStep].text}</p>
              </div>
            </div>
          )}

          {/* End Game Messages */}
          {gameState !== "playing" && (
            <div className="text-center p-8 bg-slate-50 rounded-2xl border border-slate-100 animate-in zoom-in-95 duration-300">
              <h3 className={`text-2xl font-bold mb-2 ${gameState === "won" ? "text-green-600" : "text-red-500"}`}>
                {gameState === "won" ? "تهانينا!" : "نعتذر..."}
              </h3>
              <p className="text-slate-600 mb-6">
                {gameState === "won"
                  ? "حصلتِ على الوظيفة. مرحباً بكِ في الفريق!"
                  : "ملفّكِ لا يستوفي بعد معاييرنا الفاخرة."}
              </p>
              <button
                onClick={restartGame}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors font-semibold"
              >
                <RefreshCw className="w-4 h-4" /> إعادة بدء المقابلة
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* INPUT AREA */}
        {gameState === "playing" && (
          <div className="p-6 bg-white border-t border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-3 tracking-wider">إجابتكِ:</p>
            <div className="space-y-3">
              {SCENARIO[currentStep].options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleChoice(option)}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-pink-300 hover:bg-pink-50/50 transition-all duration-200 group flex items-start gap-3"
                >
                  <span className="shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center group-hover:bg-pink-200 group-hover:text-pink-700 transition-colors">
                    {option.id}
                  </span>
                  <span className="text-slate-700 group-hover:text-slate-900 text-sm font-medium">{option.text}</span>
                  <ChevronRight className="w-4 h-4 text-slate-300 ml-auto group-hover:text-pink-400 opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
