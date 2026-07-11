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
        <p className="text-sm font-medium text-primary">Assessment</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Quiz</h1>
        {selectedTranscriptId && (
          <p className="mt-2 max-w-2xl text-sm text-foreground/60">
            Linked to Transcript: <code className="bg-background px-1.5 py-0.5 rounded text-primary text-xs">{selectedTranscriptId}</code>
          </p>
        )}
      </header>

      <form onSubmit={handleGenerate} className="grid gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm md:grid-cols-[1fr_180px_auto]">
        <div className="flex flex-col justify-center">
          <p className="text-sm text-foreground/60">
            {hasTranscript 
              ? `Ready to generate from transcript.` 
              : "Import or load a transcript before generating a quiz."}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-foreground/50 uppercase">Questions</span>
          <select
            value={form.numberOfQuestions}
            onChange={(event) => setForm({ ...form, numberOfQuestions: event.target.value })}
            className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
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
          className="self-end rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60 transition"
        >
          {isGenerating ? "Generating..." : "Generate Quiz"}
        </button>
      </form>

      {error && <p className="rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      {isLoading && <LoadingQuiz />}

      {!isLoading && quizzes.length > 0 && (
        <section className="grid gap-6 xl:grid-cols-[280px_1fr]">
          <aside className="space-y-3">
            <span className="text-xs font-bold text-foreground/40 uppercase">Saved Quizzes</span>
            <div className="rounded-2xl border border-border bg-surface p-3 shadow-sm max-h-[300px] overflow-y-auto space-y-1">
              {quizzes.map((quiz) => (
                <button 
                  key={quiz.id} 
                  type="button" 
                  onClick={() => startQuiz(quiz)} 
                  className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${activeQuiz?.id === quiz.id && quizState !== "idle" ? "bg-primary/10 text-primary" : "hover:bg-foreground/[0.04]"}`}
                >
                  {quiz.title}
                </button>
              ))}
            </div>
          </aside>
          
          <main className="space-y-4">
            {quizState === "idle" && activeQuiz && (
              <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-sm space-y-4">
                <h3 className="text-lg font-semibold">{activeQuiz.title}</h3>
                <p className="text-sm text-foreground/60">This quiz contains {activeQuiz.questions?.length} multiple-choice questions.</p>
                <button
                  onClick={() => startQuiz(activeQuiz)}
                  className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition shadow"
                >
                  Start Quiz
                </button>
              </div>
            )}

            {quizState === "taking" && currentQuestion && (
              <div className="space-y-4">
                <QuizProgress current={currentQuestionIndex} total={activeQuiz.questions.length} />
                
                <article className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                        Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                      </p>
                      <h2 className="mt-2 text-base font-semibold leading-7 text-foreground">
                        {currentQuestion.questionText}
                      </h2>
                    </div>
                    <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground/60">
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
                    <div className="mt-4 rounded-xl bg-background p-4 text-sm border border-border space-y-2">
                      <p className={selectedOption === currentQuestion.correctAnswer ? "font-bold text-success" : "font-bold text-error"}>
                        {selectedOption === currentQuestion.correctAnswer ? "✓ Correct Answer!" : "✗ Wrong Answer"}
                      </p>
                      <p className="text-foreground/60"><span className="font-semibold text-foreground">Correct Option:</span> {currentQuestion.correctAnswer}</p>
                      {currentQuestion.explanation && (
                        <p className="text-foreground/75 mt-2 bg-surface p-3 rounded-lg border border-border/50">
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
                        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-50 transition"
                      >
                        Submit Answer
                      </button>
                    ) : currentQuestionIndex < activeQuiz.questions.length - 1 ? (
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition"
                      >
                        Next Question
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFinishQuiz}
                        className="rounded-xl bg-success px-5 py-2.5 text-sm font-semibold text-white hover:bg-success/90 transition shadow"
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
                
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-4 text-center">
                  <h3 className="font-semibold text-lg">Quiz Completed!</h3>
                  <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                    <div className="p-3 bg-background rounded-xl">
                      <span className="block text-xs font-semibold text-foreground/50 uppercase">Correct</span>
                      <span className="block text-xl font-bold text-success mt-1">
                        {result.answers?.filter(a => a.correct).length}
                      </span>
                    </div>
                    <div className="p-3 bg-background rounded-xl">
                      <span className="block text-xs font-semibold text-foreground/50 uppercase">Wrong</span>
                      <span className="block text-xl font-bold text-error mt-1">
                        {result.answers?.filter(a => !a.correct).length}
                      </span>
                    </div>
                    <div className="p-3 bg-background rounded-xl">
                      <span className="block text-xs font-semibold text-foreground/50 uppercase">Score</span>
                      <span className="block text-xl font-bold text-primary mt-1">
                        {Math.round(result.percentage)}%
                      </span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => setQuizState("review")}
                      className="rounded-xl border border-border px-5 py-2.5 text-sm font-medium hover:bg-foreground/[0.04]"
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
                  <h3 className="font-bold text-lg">Reviewing: {activeQuiz.title}</h3>
                  <button
                    onClick={() => startQuiz(activeQuiz)}
                    className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
                  >
                    Retake Quiz
                  </button>
                </div>

                {activeQuiz.questions.map((question, index) => {
                  const userAnswerText = answers[question.id] || "";
                  const isUserCorrect = userAnswerText === question.correctAnswer;
                  
                  return (
                    <article key={question.id} className="rounded-2xl border border-border bg-surface p-5 shadow-sm space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-xs font-semibold text-primary uppercase">
                          Question {index + 1}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${isUserCorrect ? "bg-success/15 text-success" : "bg-error/15 text-error"}`}>
                          {isUserCorrect ? "Correct" : "Incorrect"}
                        </span>
                      </div>
                      <h4 className="font-semibold text-foreground">{question.questionText}</h4>
                      
                      <div className="grid gap-2">
                        {question.options?.map((option) => {
                          const isCorrect = option.correct || option.optionText === question.correctAnswer;
                          const isSelected = option.optionText === userAnswerText;
                          
                          let style = "border-border bg-background/50";
                          if (isCorrect) style = "border-success bg-success/5 font-semibold text-success-800";
                          else if (isSelected) style = "border-error bg-error/5 font-semibold text-error-800";

                          return (
                            <div key={option.id} className={`p-3 rounded-xl border text-sm flex items-center justify-between ${style}`}>
                              <span>{option.optionText}</span>
                              {isCorrect && <span className="text-xs font-bold text-success">✓ Correct Answer</span>}
                              {isSelected && !isCorrect && <span className="text-xs font-bold text-error">✗ Your Choice</span>}
                            </div>
                          );
                        })}
                      </div>

                      <div className="bg-background p-4 rounded-xl text-xs space-y-1">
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
        <section className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center shadow-sm">
          <p className="text-sm text-foreground/55 mb-4">
            {hasTranscript
              ? "No quizzes are available for this transcript yet. Click \"Generate Quiz\" above to create one."
              : "Import or load a transcript before generating a quiz."}
          </p>
        </section>
      )}
    </div>
  );
}
