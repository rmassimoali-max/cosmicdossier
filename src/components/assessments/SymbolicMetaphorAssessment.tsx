import { useId, useState } from "react";
import { SYMBOLIC_PROMPTS } from "@/data/assessments/symbolicMetaphor12";
import { SYMBOLIC_ITEMS } from "@/lib/tests/symbolic-metaphor";

function shuffledValues(length: number) {
  const values = Array.from({ length }, (_, index) => index + 1);

  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j]!, values[i]!];
  }

  return values;
}

export function SymbolicMetaphorAssessment({
  onComplete,
}: {
  onComplete: (answers: Record<string, number>) => void;
}) {
  const uid = useId();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [orders] = useState(() =>
    SYMBOLIC_ITEMS.map((item) => shuffledValues(item.choices.length)),
  );

  const item = SYMBOLIC_ITEMS[index]!;
  const prompt = SYMBOLIC_PROMPTS[index]!;
  const selected = answers[item.id];
  const total = SYMBOLIC_ITEMS.length;
  const answered = SYMBOLIC_ITEMS.filter((question) => answers[question.id] !== undefined).length;

  function advance() {
    if (selected === undefined) return;

    if (index < total - 1) {
      setIndex(index + 1);
      return;
    }

    const missing = SYMBOLIC_ITEMS.findIndex((question) => answers[question.id] === undefined);

    if (missing !== -1) {
      setIndex(missing);
      return;
    }

    onComplete(answers);
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            Symbol {index + 1} of {total}
          </span>
          <span>
            {answered} of {total} responses
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Assessment completion"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={answered}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-[#C5A66A] transition-all"
            style={{ width: `${(answered / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-[#C5A66A]/30 bg-gradient-to-br from-[#171B30] to-[#21182E] p-6 text-center sm:p-8">
        <svg
          viewBox="0 0 120 120"
          className="mx-auto mb-5 h-24 w-24 text-[#C5A66A]"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="54" opacity=".25" />
          <circle cx="60" cy="60" r="43" opacity=".5" />
          <circle cx="60" cy="60" r="32" />
          <path d="M60 12 L102 84 L18 84 Z" opacity=".6" />
          <path d="M60 108 L18 36 L102 36 Z" opacity=".6" />
          <path d="M35 60 Q60 34 85 60 Q60 86 35 60Z" />
          <circle cx="60" cy="60" r="10" />
          <circle cx="60" cy="60" r="3" fill="currentColor" />
        </svg>
        <p className="font-mono text-xs uppercase tracking-widest text-[#C5A66A]">
          Symbol {String(index + 1).padStart(2, "0")}
        </p>
        <h2 className="mt-3 font-display text-3xl text-[#E9DCC4]">{prompt.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#C9C0D2]">
          Choose the image or response that resonates most naturally. There is no preferred answer.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card/50 p-5 sm:p-7">
        <fieldset className="space-y-3">
          <legend className="mb-4 font-display text-xl text-foreground">{item.text}</legend>

          {orders[index]!.map((value) => {
            const choice = item.choices[value - 1]!;
            const active = selected === value;

            return (
              <label
                key={`${item.id}-${value}`}
                className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm transition-colors ${
                  active
                    ? "border-[#C5A66A] bg-[#C5A66A]/10"
                    : "border-border bg-card/40 hover:border-[#C5A66A]/50"
                }`}
              >
                <input
                  type="radio"
                  name={`${uid}-${item.id}`}
                  value={value}
                  checked={active}
                  onChange={() =>
                    setAnswers((previous) => ({
                      ...previous,
                      [item.id]: value,
                    }))
                  }
                  className="h-4 w-4 shrink-0 accent-[#C5A66A]"
                />
                <span>{choice.text}</span>
              </label>
            );
          })}
        </fieldset>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
          className="rounded-lg border border-border px-5 py-3 text-sm disabled:opacity-30"
        >
          Previous
        </button>

        <button
          type="button"
          disabled={selected === undefined}
          onClick={advance}
          className="rounded-lg bg-[#C5A66A] px-6 py-3 text-sm font-semibold text-[#101827] hover:opacity-90 disabled:opacity-30"
        >
          {index === total - 1 ? "View My Results" : "Next Symbol"}
        </button>
      </div>
    </section>
  );
}
