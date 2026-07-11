import { AnswerOption } from "./AnswerOption.jsx";

export function QuestionCard({ question, index, selectedAnswer, onAnswer, attemptAnswer }) {
  const isChoice = Array.isArray(question.options) && question.options.length > 0;

  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Question {index + 1} · {question.questionType}
          </p>
          <h2 className="mt-2 text-base font-semibold leading-7 text-foreground">{question.questionText}</h2>
        </div>
        <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground/60">
          {question.points ?? 1} pts
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {isChoice ? (
          question.options.map((option) => (
            <AnswerOption
              key={option.id}
              option={option}
              checked={selectedAnswer === option.optionText}
              onSelect={() => onAnswer(question.id, option.optionText)}
              disabled={Boolean(attemptAnswer)}
              result={attemptAnswer && option.optionText === question.correctAnswer ? { correct: true } : attemptAnswer}
            />
          ))
        ) : (
          <textarea
            value={selectedAnswer ?? ""}
            onChange={(event) => onAnswer(question.id, event.target.value)}
            disabled={Boolean(attemptAnswer)}
            placeholder="Type your answer"
            className="min-h-28 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
        )}
      </div>

      {attemptAnswer && (
        <div className="mt-4 rounded-xl bg-background p-4 text-sm">
          <p className={attemptAnswer.correct ? "font-medium text-success" : "font-medium text-error"}>
            {attemptAnswer.correct ? "Correct" : "Needs review"}
          </p>
          <p className="mt-1 text-foreground/60">Correct answer: {question.correctAnswer}</p>
          {question.explanation && <p className="mt-2 text-foreground/70">{question.explanation}</p>}
        </div>
      )}
    </article>
  );
}
