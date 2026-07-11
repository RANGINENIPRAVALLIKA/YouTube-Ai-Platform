import { useEffect, useMemo, useState } from "react";
import { LoadingQuiz } from "../../components/quiz/LoadingQuiz.jsx";
import { AnswerOption } from "../../components/quiz/AnswerOption.jsx";
import { QuizProgress } from "../../components/quiz/QuizProgress.jsx";
import { QuizResult } from "../../components/quiz/QuizResult.jsx";
import { useLearningContext } from "../../hooks/useLearningContext.js";
import { useToast } from "../../hooks/useToast.js";
import { fetchQuizzes, generateQuiz, submitQuizAttempt } from "../../services/quizService.js";
import { notifyLearningDataChanged } from "../../utils/learningEvents.js";

const emptyForm = { transcriptId: "", numberOfQuestions: 5 };

function pageContent(page) {
  return Array.isArray(page?.content) ? page.content : [];
}

function apiMessage(error, fallback) {
  return error.response?.data?.message ?? fallback;
}

export function QuizPage() {
  const { notify } = useToast();
  const { selectedTranscriptId } = useLearningContext();
  const [form, setForm] = useState({ ...emptyForm, transcriptId: selectedTranscriptId ?? "" });
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);

  // Quiz Player State
  const [quizState, setQuizState] = useState("idle"); // "idle" | "taking" | "ended" | "review"
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [answers, setAnswers] = useState({}); // { questionId: selectedOptionText }
  const [result, setResult] = useState(null); // Saved attempt response from backend

  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedTranscriptId) {
      setForm((current) => ({ ...current, transcriptId: selectedTranscriptId }));
    }
  }, [selectedTranscriptId]);

  async function loadQuizzes() {
    setIsLoading(true);
    setError("");
    try {
      const data = await fetchQuizzes({ transcriptId: selectedTranscriptId ?? undefined });
      const content = pageContent(data);
      setQuizzes(content);
      if (content.length > 0) {
        setActiveQuiz(content[0]);
        // Set state to ready
        setQuizState("idle");
      }
    } catch (requestError) {
      setError(apiMessage(requestError, "Unable to load quizzes."));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadQuizzes();
  }, [selectedTranscriptId]);

  async function handleGenerate(event) {
    event.preventDefault();
    if (!form.transcriptId.trim()) {
      setError("Import or load a transcript before generating a quiz.");
      return;
    }
    setIsGenerating(true);
    setError("");
    try {
      const savedQuiz = await generateQuiz({
        transcriptId: form.transcriptId.trim(),
        numberOfQuestions: Number(form.numberOfQuestions),
      });
      // Add the generated quiz to lists and select it
      setQuizzes((current) => [savedQuiz, ...current]);
      setActiveQuiz(savedQuiz);
      setQuizState("taking");
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setAnswers({});
      setResult(null);
      notify("Quiz generated and saved successfully!");
      notifyLearningDataChanged();
    } catch (requestError) {
      setError(apiMessage(requestError, "Unable to generate quiz."));
    } finally {
      setIsGenerating(false);
    }
  }

  function handleAnswerSelect(optionText) {
    if (isAnswerSubmitted) return;
    setSelectedOption(optionText);
  }

  function handleAnswerSubmit() {
    if (!activeQuiz || selectedOption === null) return;
    const question = activeQuiz.questions[currentQuestionIndex];
    setAnswers((prev) => ({ ...prev, [question.id]: selectedOption }));
    setIsAnswerSubmitted(true);
  }

  function handleNextQuestion() {
    if (!activeQuiz) return;
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    }
  }

  async function handleFinishQuiz() {
    if (!activeQuiz) return;
    setIsLoading(true);
    try {
      // Build answers payload matchingbackend expectation
      const attemptAnswers = activeQuiz.questions.map((question) => {
        // Fallback in case they missed one somehow
        const ans = answers[question.id] || selectedOption || "";
        return {
          questionId: question.id,
          answer: ans,
        };
      });

      const attempt = await submitQuizAttempt({
        quizId: activeQuiz.id,
        answers: attemptAnswers,
      });

      setResult(attempt);
      setQuizState("ended");
      notify("Quiz submitted successfully!");
      notifyLearningDataChanged();
    } catch (requestError) {
      setError(apiMessage(requestError, "Unable to submit quiz attempt."));
    } finally {
      setIsLoading(false);
    }
  }

  function startQuiz(quizToStart = activeQuiz) {
    if (!quizToStart) return;
    setActiveQuiz(quizToStart);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setQuizState("taking");
    setResult(null);
  }

  const currentQuestion = useMemo(() => {
    if (!activeQuiz || !activeQuiz.questions || activeQuiz.questions.length === 0) {
      return null;
    }
    return activeQuiz.questions[currentQuestionIndex];
  }, [activeQuiz, currentQuestionIndex]);

  const hasTranscript = Boolean(selectedTranscriptId || form.transcriptId);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gradient">Assessment</p>
        <h1 className="mt-2 font-display text-3xl italic text-foreground">Quiz</h1>
        {selectedTranscriptId && (
          <p className="mt-2 max-w-2xl text-sm text-foreground/60">
            Linked to Transcript: <code className="rounded bg-background/60 px-1.5 py-0.5 text-xs text-primary">{selectedTranscriptId}</code>
          </p>
        )}
      </header>

      <form onSubmit={handleGenerate} className="glass grid gap-4 rounded-2xl p-4 md:grid-cols-[1fr_180px_auto]">
        <div className="flex flex-col justify-center">
          <p className="text-sm text-foreground/60">
            {hasTranscript
              ? `Ready to generate from transcript.`
              : "Import or load a transcript before generating a quiz."}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase text-foreground/50">Questions</span>
          <select
            value={form.numberOfQuestions}
            onChange={(event) => setForm({ ...form, numberOfQuestions: event.target.value })}
            className="input-field mt-0"
          >
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="15">15 Questions</option>
            <option value="20">20 Questions</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={isGenerating || !hasTranscript}
          className="btn-primary self-end"
        >
          {isGenerating ? "Generating..." : "Generate Quiz"}
        </button>
      </form>

      {error && <p className="animate-fade-in rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      {isLoading && <LoadingQuiz />}

      {!isLoading && quizzes.length > 0 && (
        <section className="grid animate-fade-in-up gap-6 xl:grid-cols-[280px_1fr]">
          <aside className="space-y-3">
            <span className="text-xs font-bold uppercase text-foreground/40">Saved Quizzes</span>
            <div className="glass max-h-[300px] space-y-1 overflow-y-auto rounded-2xl p-3">
              {quizzes.map((quiz) => (
                <button
                  key={quiz.id}
                  type="button"
                  onClick={() => startQuiz(quiz)}
                  className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors duration-300 ${activeQuiz?.id === quiz.id && quizState !== "idle" ? "bg-gradient-accent text-white shadow-glow" : "hover:bg-foreground/[0.06]"}`}
                >
                  {quiz.title}
                </button>
              ))}
            </div>
          </aside>

          <main className="space-y-4">
            {quizState === "idle" && activeQuiz && (
              <div className="glass space-y-4 rounded-2xl p-8 text-center">
                <h3 className="text-lg font-semibold">{activeQuiz.title}</h3>
                <p className="text-sm text-foreground/60">This quiz contains {activeQuiz.questions?.length} multiple-choice questions.</p>
                <button
                  onClick={() => startQuiz(activeQuiz)}
                  className="btn-primary"
                >
                  Start Quiz
                </button>
              </div>
            )}

            {quizState === "taking" && currentQuestion && (
              <div className="space-y-4">
                <QuizProgress current={currentQuestionIndex} total={activeQuiz.questions.length} />

                <article className="glass space-y-4 rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-gradient">
                        Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                      </p>
                      <h2 className="mt-2 text-base font-semibold leading-7 text-foreground">
                        {currentQuestion.questionText}
                      </h2>
                    </div>
                    <span className="rounded-full bg-background/60 px-3 py-1 text-xs font-medium text-foreground/60">
                      {currentQuestion.points ?? 10} pts
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {currentQuestion.options?.map((option) => {
                      const isCorrectOption = option.correct || option.optionText === currentQuestion.correctAnswer;
                      const isSelected = selectedOption === option.optionText;

                      const resultProp = isAnswerSubmitted
                        ? (isCorrectOption ? { correct: true } : (isSelected ? { correct: false } : null))
                        : null;

                      return (
                        <AnswerOption
                          key={option.id}
                          option={option}
                          checked={isSelected}
                          onSelect={() => handleAnswerSelect(option.optionText)}
                          disabled={isAnswerSubmitted}
                          result={resultProp}
                        />
                      );
                    })}
                  </div>

                  {isAnswerSubmitted && (
                    <div className="mt-4 animate-fade-in space-y-2 rounded-xl border border-border bg-background/50 p-4 text-sm">
                      <p className={selectedOption === currentQuestion.correctAnswer ? "font-bold text-success" : "font-bold text-error"}>
                        {selectedOption === currentQuestion.correctAnswer ? "✓ Correct Answer!" : "✗ Wrong Answer"}
                      </p>
                      <p className="text-foreground/60"><span className="font-semibold text-foreground">Correct Option:</span> {currentQuestion.correctAnswer}</p>
                      {currentQuestion.explanation && (
                        <p className="mt-2 rounded-lg border border-border/50 bg-surface/60 p-3 text-foreground/75">
                          {currentQuestion.explanation}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    {!isAnswerSubmitted ? (
                      <button
                        type="button"
                        onClick={handleAnswerSubmit}
                        disabled={selectedOption === null}
                        className="btn-primary px-5 py-2.5 disabled:opacity-50"
                      >
                        Submit Answer
                      </button>
                    ) : currentQuestionIndex < activeQuiz.questions.length - 1 ? (
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="btn-primary px-5 py-2.5"
                      >
                        Next Question
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFinishQuiz}
                        className="inline-flex items-center justify-center rounded-xl bg-success px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-success/90"
                      >
                        Finish Quiz & View Score
                      </button>
                    )}
                  </div>
                </article>
              </div>
            )}

            {quizState === "ended" && result && (
              <div className="space-y-4">
                <QuizResult result={result} onRestart={() => startQuiz(activeQuiz)} />

                <div className="glass space-y-4 rounded-2xl p-6 text-center">
                  <h3 className="text-lg font-semibold">Quiz Completed!</h3>
                  <div className="mx-auto grid max-w-md grid-cols-3 gap-4">
                    <div className="rounded-xl bg-background/50 p-3">
                      <span className="block text-xs font-semibold uppercase text-foreground/50">Correct</span>
                      <span className="mt-1 block text-xl font-bold text-success">
                        {result.answers?.filter(a => a.correct).length}
                      </span>
                    </div>
                    <div className="rounded-xl bg-background/50 p-3">
                      <span className="block text-xs font-semibold uppercase text-foreground/50">Wrong</span>
                      <span className="mt-1 block text-xl font-bold text-error">
                        {result.answers?.filter(a => !a.correct).length}
                      </span>
                    </div>
                    <div className="rounded-xl bg-background/50 p-3">
                      <span className="block text-xs font-semibold uppercase text-foreground/50">Score</span>
                      <span className="mt-1 block text-xl font-bold text-gradient">
                        {Math.round(result.percentage)}%
                      </span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => setQuizState("review")}
                      className="btn-secondary px-5 py-2.5"
                    >
                      Review Answers
                    </button>
                  </div>
                </div>
              </div>
            )}

            {quizState === "review" && activeQuiz && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Reviewing: {activeQuiz.title}</h3>
                  <button
                    onClick={() => startQuiz(activeQuiz)}
                    className="btn-primary px-4 py-2"
                  >
                    Retake Quiz
                  </button>
                </div>

                {activeQuiz.questions.map((question, index) => {
                  const userAnswerText = answers[question.id] || "";
                  const isUserCorrect = userAnswerText === question.correctAnswer;

                  return (
                    <article key={question.id} className="glass space-y-3 rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-4">
                        <span className="text-xs font-semibold uppercase text-gradient">
                          Question {index + 1}
                        </span>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${isUserCorrect ? "bg-success/15 text-success" : "bg-error/15 text-error"}`}>
                          {isUserCorrect ? "Correct" : "Incorrect"}
                        </span>
                      </div>
                      <h4 className="font-semibold text-foreground">{question.questionText}</h4>

                      <div className="grid gap-2">
                        {question.options?.map((option) => {
                          const isCorrect = option.correct || option.optionText === question.correctAnswer;
                          const isSelected = option.optionText === userAnswerText;

                          let style = "border-border bg-background/50";
                          if (isCorrect) style = "border-success bg-success/5 font-semibold text-success";
                          else if (isSelected) style = "border-error bg-error/5 font-semibold text-error";

                          return (
                            <div key={option.id} className={`flex items-center justify-between rounded-xl border p-3 text-sm transition-colors ${style}`}>
                              <span>{option.optionText}</span>
                              {isCorrect && <span className="text-xs font-bold text-success">✓ Correct Answer</span>}
                              {isSelected && !isCorrect && <span className="text-xs font-bold text-error">✗ Your Choice</span>}
                            </div>
                          );
                        })}
                      </div>

                      <div className="space-y-1 rounded-xl bg-background/50 p-4 text-xs">
                        <p className="font-semibold text-foreground/75">Explanation:</p>
                        <p className="text-foreground/60">{question.explanation || "No explanation provided."}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>
        </section>
      )}

      {!isLoading && quizzes.length === 0 && (
        <section className="glass rounded-2xl border-dashed p-12 text-center">
          <p className="mb-4 text-sm text-foreground/55">
            {hasTranscript
              ? "No quizzes are available for this transcript yet. Click \"Generate Quiz\" above to create one."
              : "Import or load a transcript before generating a quiz."}
          </p>
        </section>
      )}
    </div>
  );
}
