import { useId, useState } from "react";
import {
  INKBLOT_PLATES,
  LOCATION_CHOICES,
  DETERMINANT_CHOICES,
  INKBLOT_DISCLAIMER,
  scoreInkblots,
  type InkblotPlate,
  type PlateResponse,
} from "@/data/assessments/perceptualInkblot10";

type DraftResponse = Partial<Omit<PlateResponse, "plate">>;

export type InkblotResult = ReturnType<typeof scoreInkblots>;

export function InkblotImage({ plate }: { plate: InkblotPlate }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const filterId = `ink-edge-${uid}`;
  const shapeId = `ink-shape-${uid}`;

  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-xl border border-stone-300 bg-[#FAF9F6]">
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={`Abstract symmetrical inkblot, plate ${plate.id}`}
        className="block h-auto w-full"
      >
        <defs>
          <filter
            id={filterId}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.075"
              numOctaves={3}
              seed={plate.id * 17}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={3.5}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <g id={shapeId} filter={`url(#${filterId})`}>
            {plate.layers.map((layer, index) => (
              <path key={index} d={layer.path} fill={layer.fill} opacity={layer.opacity ?? 1} />
            ))}
          </g>
        </defs>

        <use href={`#${shapeId}`} />
        <use href={`#${shapeId}`} transform="translate(400 0) scale(-1 1)" />
      </svg>
    </div>
  );
}

function ChoiceGroup<T extends string>({
  name,
  question,
  choices,
  selected,
  onSelect,
}: {
  name: string;
  question: string;
  choices: readonly { value: T; text: string }[];
  selected: T | undefined;
  onSelect: (value: T) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 text-base font-medium text-foreground">{question}</legend>

      {choices.map((choice) => (
        <label
          key={choice.value}
          className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm transition-colors ${
            selected === choice.value
              ? "border-[#C5A66A] bg-[#C5A66A]/10"
              : "border-border bg-card/40 hover:border-[#C5A66A]/50"
          }`}
        >
          <input
            type="radio"
            name={name}
            value={choice.value}
            checked={selected === choice.value}
            onChange={() => onSelect(choice.value)}
            className="h-4 w-4 shrink-0 accent-[#C5A66A]"
          />
          <span>{choice.text}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function PerceptualInkblotAssessment({
  onComplete,
}: {
  onComplete: (result: InkblotResult) => void;
}) {
  const uid = useId();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, DraftResponse>>({});

  const plate = INKBLOT_PLATES[index]!;
  const current = answers[plate.id] ?? {};
  const ready = Boolean(current.location && current.determinant);

  const answered = Object.values(answers).reduce(
    (total, response) =>
      total + Number(Boolean(response.location)) + Number(Boolean(response.determinant)),
    0,
  );

  const update = (patch: DraftResponse) => {
    setAnswers((previous) => ({
      ...previous,
      [plate.id]: {
        ...previous[plate.id],
        ...patch,
      },
    }));
  };

  const moveTo = (next: number) => {
    setIndex(next);
  };

  const advance = () => {
    if (!ready) return;

    if (index < INKBLOT_PLATES.length - 1) {
      moveTo(index + 1);
      return;
    }

    const responses: PlateResponse[] = [];

    for (const item of INKBLOT_PLATES) {
      const response = answers[item.id];

      if (!response?.location || !response.determinant) {
        moveTo(item.id - 1);
        return;
      }

      responses.push({
        plate: item.id,
        location: response.location,
        determinant: response.determinant,
      });
    }

    onComplete(scoreInkblots(responses));
  };

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-xl border border-border bg-card/40 p-4 text-xs leading-relaxed text-muted-foreground">
        {INKBLOT_DISCLAIMER}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Plate {index + 1} of 10</span>
          <span>{answered} of 20 responses</span>
        </div>

        <div
          role="progressbar"
          aria-label="Assessment completion"
          aria-valuemin={0}
          aria-valuemax={20}
          aria-valuenow={answered}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-[#C5A66A] transition-all"
            style={{ width: `${answered * 5}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card/50 p-4 sm:p-6">
        <InkblotImage plate={plate} />

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Observe the image naturally. There are no correct or incorrect answers.
        </p>
      </div>

      <div className="space-y-8 rounded-2xl border border-border bg-card/50 p-5 sm:p-7">
        <ChoiceGroup<PlateResponse["location"]>
          name={`${uid}-location-${plate.id}`}
          question="Where did your eyes go first?"
          choices={LOCATION_CHOICES}
          selected={current.location}
          onSelect={(location) => update({ location })}
        />

        <div className="border-t border-border" />

        <ChoiceGroup<PlateResponse["determinant"]>
          name={`${uid}-determinant-${plate.id}`}
          question="What quality stands out most in what you see?"
          choices={DETERMINANT_CHOICES}
          selected={current.determinant}
          onSelect={(determinant) => update({ determinant })}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => moveTo(index - 1)}
          className="rounded-lg border border-border px-5 py-3 text-sm disabled:opacity-30"
        >
          Previous
        </button>

        <button
          type="button"
          disabled={!ready}
          onClick={advance}
          className="rounded-lg bg-[#C5A66A] px-6 py-3 text-sm font-semibold text-[#101827] transition-opacity hover:opacity-90 disabled:opacity-30"
        >
          {index === 9 ? "View My Results" : "Next Plate"}
        </button>
      </div>
    </section>
  );
}
