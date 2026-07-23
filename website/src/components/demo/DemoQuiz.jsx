import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Circle as CircleHelp, Check, X, Loader as Loader2, Trophy } from "lucide-react";

const questions = [
  {
    question: "What is the primary purpose of backpropagation?",
    options: [
      "To initialize network weights randomly",
      "To compute gradients of the loss with respect to weights",
      "To increase the learning rate automatically",
      "To add more layers to the network",
    ],
    correct: 1,
  },
  {
    question: "What happens if the learning rate is too large?",
    options: [
      "Training becomes more accurate",
      "The model converges instantly",
      "The model may overshoot the optimal solution",
      "No effect on training",
    ],
    correct: 2,
  },
  {
    question: "Why are non-linear activation functions necessary?",
    options: [
      "They make the network faster",
      "They reduce the number of parameters",
      "Without them, deep networks can only learn linear relationships",
      "They are not actually necessary",
    ],
    correct: 2,
  },
];

export default function DemoQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [started, setStarted] = useState(false);

  const start = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setStarted(true);
    }, 1500);
  };

  const answer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[current].correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  if (!started) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CircleHelp className="h-12 w-12 text-secondary" />
        <h3 className="mt-4 text-lg font-bold">AI Quiz Generator</h3>
        <p className="mt-1 max-w-sm text-sm text-foreground/40">
          Gemini will generate multiple-choice questions from the video transcript. Try it below.
        </p>
        <button onClick={start} disabled={generating} className="btn-primary mt-5">
          {generating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating Quiz...
            </>
          ) : (
            <>
              <CircleHelp className="h-4 w-4" />
              Generate Quiz
            </>
          )}
        </button>
      </div>
    );
  }

  if (current >= questions.length - 1 && answered) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-8 text-center"
      >
        <Trophy className="h-14 w-14 text-warning" />
        <h3 className="mt-4 text-2xl font-bold">Quiz Complete!</h3>
        <p className="mt-2 text-lg text-foreground/60">
          You scored <span className="text-gradient font-bold">{score}/{questions.length}</span>
        </p>
        <button
          onClick={() => { setCurrent(0); setSelected(null); setAnswered(false); setScore(0); setStarted(false); }}
          className="btn-secondary mt-5"
        >
          Try Again
        </button>
      </motion.div>
    );
  }

  const q = questions[current];

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold">Quiz — Neural Networks</h3>
        <span className="text-sm text-foreground/40">Question {current + 1} of {questions.length}</span>
      </div>

      <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-surface-2/60">
        <motion.div
          className="h-full rounded-full bg-gradient-accent"
          animate={{ width: `${((current + (answered ? 1 : 0)) / questions.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <p className="mt-5 text-base font-medium">{q.question}</p>

      <div className="mt-4 space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correct;
          const isSelected = i === selected;
          const showResult = answered && (isCorrect || isSelected);

          return (
            <button
              key={i}
              onClick={() => answer(i)}
              disabled={answered}
              className={`flex w-full items-center gap-3 rounded-xl p-3.5 text-left text-sm transition-all duration-200 ${
                !answered
                  ? "glass-light hover:bg-surface-2/40"
                  : showResult
                  ? isCorrect
                    ? "border border-success/40 bg-success/10"
                    : "border border-error/40 bg-error/10"
                  : "glass-light opacity-50"
              }`}
            >
              <div
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border ${
                  showResult
                    ? isCorrect
                      ? "border-success bg-success text-white"
                      : isSelected
                      ? "border-error bg-error text-white"
                      : "border-border"
                    : "border-border"
                }`}
              >
                {answered && isCorrect && <Check className="h-3.5 w-3.5" />}
                {answered && isSelected && !isCorrect && <X className="h-3.5 w-3.5" />}
              </div>
              {opt}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {answered && current < questions.length - 1 && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={next}
            className="btn-primary mt-5"
          >
            Next Question
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
