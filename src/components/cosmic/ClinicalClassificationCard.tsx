import type { ClinicalClassification, ClinicalCode } from "@/lib/clinical-classification";

function CodeList({ codes, note }: { codes: readonly ClinicalCode[]; note?: string | undefined }) {
  return (
    <>
      {codes.length > 0 && (
        <ul className="mt-2 space-y-2">
          {codes.map((entry) => (
            <li key={entry.code} className="break-words">
              <span className="font-semibold text-gold">{entry.code}</span>
              <span className="text-foreground/85"> — {entry.label}</span>
              {entry.related && <span className="text-muted-foreground"> (related/example)</span>}
            </li>
          ))}
        </ul>
      )}
      {note && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{note}</p>}
    </>
  );
}

export function ClinicalClassificationCard({
  classification,
}: {
  classification: ClinicalClassification;
}) {
  if (!classification.isDiagnosableCondition) return null;
  return (
    <section
      id="clinical-classification"
      className="panel mt-6 scroll-mt-24 border-primary/20 p-6 sm:p-8"
      aria-labelledby="clinical-classification-heading"
    >
      <h2
        id="clinical-classification-heading"
        className="tracking-cosmic text-xs font-semibold uppercase leading-relaxed text-gold"
      >
        Clinical Classification &amp; Diagnostic Threshold
      </h2>
      {classification.conditions.map((entry, index) => (
        <div
          key={entry.name}
          className={index > 0 ? "mt-6 border-t border-border/60 pt-6" : "mt-4"}
        >
          {classification.conditions.length > 1 && (
            <h3 className="mb-4 font-display text-lg text-foreground">{entry.name}</h3>
          )}
          <dl className="grid grid-cols-1 gap-4 text-sm leading-relaxed sm:grid-cols-2">
            <div className="min-w-0 rounded-lg border border-border/60 bg-background/30 p-4">
              <dt className="font-medium text-muted-foreground">ICD-10-CM</dt>
              <dd>
                <CodeList codes={entry.icd10Code} note={entry.icd10Note} />
              </dd>
            </div>
            <div className="min-w-0 rounded-lg border border-border/60 bg-background/30 p-4">
              <dt className="font-medium text-muted-foreground">ICD-11</dt>
              <dd>
                <CodeList codes={entry.icd11Code} note={entry.icd11Note} />
              </dd>
            </div>
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-xs font-medium text-muted-foreground">DSM-5-TR</dt>
              <dd className="mt-1 text-foreground/85">{entry.dsm5Category}</dd>
            </div>
          </dl>
          <div className="mt-4 rounded-lg border border-primary/15 bg-primary/5 p-4">
            <h3 className="text-sm font-semibold text-gold">General Diagnostic Requirements</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{entry.generalThreshold}</p>
          </div>
        </div>
      ))}
      <p className="mt-4 text-xs italic leading-relaxed text-muted-foreground">
        Codes listed for educational reference and cross-referencing clinical frameworks only; not
        for medical billing or self-diagnosis.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Framework references:{" "}
        <a
          href="https://www.cdc.gov/nchs/icd/icd-10-cm/files.html"
          className="text-primary hover:underline"
        >
          CDC ICD-10-CM
        </a>
        {" · "}
        <a
          href="https://icd.who.int/browse/2026-01/mms/en"
          className="text-primary hover:underline"
        >
          WHO ICD-11
        </a>
        {" · "}
        <a
          href="https://www.who.int/publications/i/item/9789240077263"
          className="text-primary hover:underline"
        >
          WHO clinical descriptions
        </a>
        {" · "}
        <a
          href="https://www.psychiatry.org/psychiatrists/practice/dsm"
          className="text-primary hover:underline"
        >
          APA DSM-5-TR
        </a>
        .
      </p>
    </section>
  );
}
