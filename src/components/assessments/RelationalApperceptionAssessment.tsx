import { useId, useState } from "react";
import { RELATIONAL_PLATES } from "@/data/assessments/relationalApperception8";
import { RELATIONAL_ITEMS } from "@/lib/tests/relational-apperception";

export function RelationalApperceptionAssessment({
  onComplete,
}: {
  onComplete: (answers: Record<string, number>) => void;
}) {
  const uid = useId();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const plateIndex = Math.floor(index / 2);
  const plate = RELATIONAL_PLATES[plateIndex]!;
  const item = RELATIONAL_ITEMS[index]!;
  const isTension = index % 2 === 0;
  const selected = answers[item.id];
  const answered = RELATIONAL_ITEMS.filter((question) => answers[question.id] !== undefined).length;

  const advance = () => {
    if (selected === undefined) return;

    if (index < RELATIONAL_ITEMS.length - 1) {
      setIndex(index + 1);
      return;
    }

    const missing = RELATIONAL_ITEMS.findIndex((question) => answers[question.id] === undefined);

    if (missing !== -1) {
      setIndex(missing);
      return;
    }

    onComplete(answers);
  };

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Plate {plateIndex + 1} of 8</span>
          <span>{answered} of 16 responses</span>
        </div>

        <div
          role="progressbar"
          aria-label="Assessment completion"
          aria-valuemin={0}
          aria-valuemax={16}
          aria-valuenow={answered}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-[#C5A66A] transition-all"
            style={{ width: `${(answered / 16) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card/50 p-4 sm:p-6">
        <div className="mx-auto aspect-[8/5] w-full max-w-lg overflow-hidden rounded-xl border border-stone-300 bg-[#E4DDD0]">
          <img
            src={plate.image}
            alt={plate.alt}
            width={640}
            height={400}
            className="block h-full w-full object-contain"
          />
        </div>

        <p className="mt-4 text-center font-mono text-xs uppercase tracking-widest text-primary">
          Plate {plate.id} · {plate.title}
        </p>

        <p className="mt-2 text-center text-sm text-muted-foreground">
          Observe the scene naturally. Choose the interpretation that feels most intuitive to you.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card/50 p-5 sm:p-7">
        <p
          aria-live="polite"
          className="mb-4 font-mono text-xs uppercase tracking-wider text-primary"
        >
          Step {isTension ? "1" : "2"} of 2 ·{" "}
          {isTension ? "Central Tension" : "Expected Resolution"}
        </p>

        <fieldset className="space-y-3">
          <legend className="mb-4 min-h-12 font-display text-xl text-foreground">
            {item.text}
          </legend>

          {item.choices.map((choice, choiceIndex) => {
            const value = choiceIndex + 1;
            const active = selected === value;

            return (
              <label
                key={`${item.id}-${value}`}
                className={`flex min-h-20 cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm transition-colors ${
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
          className="rounded-lg bg-[#C5A66A] px-6 py-3 text-sm font-semibold text-[#101827] transition-opacity hover:opacity-90 disabled:opacity-30"
        >
          {index === RELATIONAL_ITEMS.length - 1
            ? "View My Results"
            : isTension
              ? "Continue"
              : "Next Plate"}
        </button>
      </div>
    </section>
  );
}
