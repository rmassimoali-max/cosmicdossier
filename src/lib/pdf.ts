import {
  PSY5_CAPTION,
  PSY5_DOMAIN_LABELS,
  PSY5_TITLE,
  psy5FacetDescription,
  psy5ScoreLabel,
  psy5ValidityNote,
} from "./assessments/comprehensive-psy5/dossier-summary";
import { SCALE_DEFINITIONS, type ScaleId } from "@/data/evolutionaryInventory120";
import type { Dossier, PersonInput } from "./session";
import { ageFrom } from "./session";
import type { NatalChart } from "./astro";
import { isValidEnneagramWing } from "./enneagram-wing";
import { archetypeEmblemForHeadline } from "./archetypes";
import {
  dossierOpeningLength,
  dossierParagraphs,
  formatBirthLocation,
  formatDossierLabel,
} from "./dossier-typography";

type Block = { heading?: string; text?: string; gap?: number };

type DossierPdfArgs = {
  person: PersonInput;
  chart?: NatalChart | undefined;
  dossier?: Dossier | undefined;
  synastry?: Dossier | undefined;
  partner?: PersonInput | null | undefined;
};

export async function buildDossierPdf(args: DossierPdfArgs) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 56;
  const width = pageW - margin * 2;
  let y = margin;
  let lastContentPage = 1;

  const ensure = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const contentHeight = pageH - margin * 2;
  // Match write()'s font metrics, bullet indent and inter-paragraph gaps.
  const measureText = (
    text: string,
    size: number,
    style: "normal" | "bold" | "italic",
    gap = 0,
  ) => {
    doc.setFont("times", style);
    doc.setFontSize(size);
    const paragraphs = dossierParagraphs(text);
    return (
      paragraphs.reduce((height, paragraph) => {
        const bullet = /^\s*•\s+/.exec(paragraph);
        const body = bullet ? paragraph.slice(bullet[0].length) : paragraph;
        return height + doc.splitTextToSize(body, width - (bullet ? 14 : 0)).length * size * 1.4;
      }, 0) +
      Math.max(0, paragraphs.length - 1) * size * 0.55 +
      gap
    );
  };

  const write = (text: string, size: number, style: "normal" | "bold" | "italic", gap = 10) => {
    doc.setFont("times", style);
    doc.setFontSize(size);
    const lineHeight = size * 1.4;
    const paragraphs = dossierParagraphs(text);
    for (const [index, paragraph] of paragraphs.entries()) {
      const perceptualHeadings = new Set([
        "Archetype Read",
        "How You Process Ambiguity",
        "Strengths & Blind Spots",
        "Potential strengths",
        "Potential blind spots",
        "Dimension Reflections",
        "Perceptual Fingerprint",
      ]);

      const dimensionHeading =
        /^(Holistic Synthesis|Structural Control|Imaginative Ideation|Perspective Flexibility)(?: \(\d+\/100\)|: N\/A(?: \([^)]+\))?)$/.test(
          paragraph.trim(),
        );

      if (perceptualHeadings.has(paragraph.trim()) || dimensionHeading) {
        ensure(lineHeight * 6 + 10);
        y += 5;
        doc.setFont("times", "bold");
        doc.setFontSize(size + 1);
        doc.text(paragraph.trim(), margin, y);
        lastContentPage = doc.getNumberOfPages();
        y += lineHeight + 5;
        doc.setFont("times", style);
        doc.setFontSize(size);
        continue;
      }

      // Strip only an actual bullet marker; keep every character of the text.
      const bullet = /^\s*•\s+/.exec(paragraph);
      const body = bullet ? paragraph.slice(bullet[0].length) : paragraph;
      const indent = bullet ? 14 : 0;
      const lines = doc.splitTextToSize(body, width - indent) as string[];
      // Keep individual bullets intact whenever they fit on a page. Also
      // keep the final two consecutive bullets together when possible.
      if (
        bullet &&
        (index === paragraphs.length - 2 || body.trim().endsWith(":")) &&
        /^\s*•\s+/.test(paragraphs[index + 1] ?? "")
      ) {
        const pairHeight = measureText(
          paragraphs.slice(index, index + 2).join("\n\n"),
          size,
          style,
        );
        if (pairHeight <= contentHeight) ensure(pairHeight);
      }
      const fullHeight = lines.length * lineHeight;
      ensure(
        bullet && fullHeight <= contentHeight
          ? fullHeight
          : Math.min(lines.length, lines.length <= 3 ? 3 : 2) * lineHeight,
      );
      // measureText may have changed the text state; explicitly restore it.
      doc.setFont("times", style);
      doc.setFontSize(size);
      for (const [lineIndex, line] of lines.entries()) {
        if (lines.length - lineIndex === 2) ensure(2 * lineHeight);
        if (!line.trim()) continue;
        ensure(lineHeight);
        if (bullet && lineIndex === 0) {
          doc.circle(margin + 3, y - size * 0.3, 1.5, "F");
        }
        doc.text(line, margin + indent, y);
        lastContentPage = doc.getNumberOfPages();
        y += lineHeight;
      }
      if (index < paragraphs.length - 1) y += size * 0.55;
    }
    y += gap;
  };

  const sectionHeading = (heading: string, compact = false) => {
    const before = compact ? 2 : 9;
    const after = compact ? 3 : 7;
    ensure(before + measureText(heading, 14, "bold", after));
    y += before;
    doc.setTextColor(112, 83, 37);
    write(heading, 14, "bold", after);
    doc.setTextColor(0, 0, 0);
  };

  // jsPDF ignores CSS break rules. Measure the heading, introductory text
  // and first bullet with the same font, indent and spacing used by write().
  const ensureSectionOpening = (heading: string, body: string) => {
    doc.setFont("times", "bold");
    doc.setFontSize(14);
    const headingHeight = 9 + doc.splitTextToSize(heading, width).length * 14 * 1.4 + 7;
    doc.setFont("times", "normal");
    doc.setFontSize(11);
    const paragraphs = dossierParagraphs(body);
    const opening = paragraphs.slice(0, dossierOpeningLength(paragraphs));
    const lineHeight = 11 * 1.4;
    const heights = opening.map((paragraph) => {
      const bullet = /^\s*•\s+/.exec(paragraph);
      const text = bullet ? paragraph.slice(bullet[0].length) : paragraph;
      return doc.splitTextToSize(text, width - (bullet ? 14 : 0)).length * lineHeight;
    });
    const needed =
      headingHeight +
      heights.reduce((sum, height) => sum + height, 0) +
      Math.max(0, opening.length - 1) * 11 * 0.55;
    // For exceptionally long opening blocks, allow normal pagination rather
    // than adding a blank page or trying to keep more than one page together.
    ensure(
      needed <= pageH - margin * 2
        ? Math.max(68, needed)
        : Math.max(68, headingHeight + Math.min(heights[0] ?? 0, 3 * lineHeight)),
    );
  };

  const ensureCompactLens = (title: string, body: string, footer?: string) => {
    if (!title.endsWith("— Assessment Lens")) return;
    const needed =
      9 +
      measureText(title, 14, "bold", 7) +
      measureText(body, 11, "normal", 8) +
      (footer ? measureText(footer, 9, "italic", 12) : 0);
    // Avoid splitting compact cards, but don't force long lenses onto a
    // nearly empty page. Long sections can still split between whole bullets.
    if (needed <= contentHeight * 0.75) ensure(needed);
  };

  // Keep a lens notice with its last two bullets whenever they fit on one page.
  const writeSectionBody = (body: string, footer?: string) => {
    if (!footer) {
      write(body, 11, "normal", 8);
      return;
    }
    const paragraphs = dossierParagraphs(body);
    const tailCount =
      paragraphs.length >= 2 && paragraphs.slice(-2).every((p) => /^\s*•\s+/.test(p)) ? 2 : 1;
    const tail = paragraphs.splice(-tailCount);
    if (paragraphs.length) write(paragraphs.join("\n\n"), 11, "normal", 6);
    const tailText = tail.join("\n\n");
    const tailHeight = measureText(tailText, 11, "normal", 6);
    const footerHeight = measureText(footer, 9, "italic", 4);
    if (tailHeight + footerHeight <= contentHeight || tail.length <= 1) {
      if (tailHeight + footerHeight <= contentHeight) ensure(tailHeight + footerHeight);
      if (tailText) write(tailText, 11, "normal", 6);
    } else {
      // If two exceptionally long bullets cannot fit, at least keep the
      // final bullet and notice together when possible.
      write(tail[0]!, 11, "normal", 6);
      const last = tail[1]!;
      const lastHeight = measureText(last, 11, "normal", 6);
      if (lastHeight + footerHeight <= contentHeight) ensure(lastHeight + footerHeight);
      write(last, 11, "normal", 6);
    }
    doc.setTextColor(90, 90, 90);
    write(footer, 9, "italic", 4);
    doc.setTextColor(0, 0, 0);
  };

  const rule = () => {
    ensure(18);
    doc.setDrawColor(200, 164, 93);
    doc.line(margin, y, pageW - margin, y);
    y += 18;
  };

  // Rasterize SVGs locally; keep all report text selectable.
  const rasterizeSvg = async (blob: Blob, pixelWidth = 1200): Promise<string | undefined> => {
    const url = URL.createObjectURL(blob);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = pixelWidth;
      canvas.height = Math.round((pixelWidth * image.naturalHeight) / image.naturalWidth);
      const context = canvas.getContext("2d");
      if (!context) return undefined;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/png");
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const loadBrand = async (): Promise<string | undefined> => {
    try {
      const response = await fetch("/brand/full-signature.svg");
      return response.ok ? await rasterizeSvg(await response.blob()) : undefined;
    } catch {
      return undefined;
    }
  };

  const loadEmblem = async (): Promise<string | undefined> => {
    const emblem = archetypeEmblemForHeadline(args.dossier?.headline ?? "");
    if (!emblem) return undefined;
    try {
      const [{ createElement }, { renderToStaticMarkup }, { ArchetypeEmblem }] = await Promise.all([
        import("react"),
        import("react-dom/server"),
        import("@/components/cosmic/ArchetypeEmblem"),
      ]);
      // Standalone image dimensions establish the intrinsic aspect ratio for canvas.
      const markup = renderToStaticMarkup(
        createElement(ArchetypeEmblem, { archetype: emblem, variant: "medallion" }),
      ).replace("<svg ", '<svg width="200" height="240" ');
      return await rasterizeSvg(new Blob([markup], { type: "image/svg+xml" }), 800);
    } catch {
      return undefined;
    }
  };

  const [brand, emblem] = await Promise.all([loadBrand(), loadEmblem()]);
  const p = args.person;
  const age = ageFrom(p.dob);

  doc.setFillColor(11, 13, 20);
  doc.rect(margin, y - 16, width, 148, "F");
  if (brand) {
    const dimensions = doc.getImageProperties(brand);
    const scale = Math.min((width - 32) / dimensions.width, 132 / dimensions.height);
    const w = dimensions.width * scale;
    const h = dimensions.height * scale;
    doc.addImage(brand, "PNG", (pageW - w) / 2, y - 16 + (148 - h) / 2, w, h);
  } else {
    doc.setFont("times", "bold");
    doc.setFontSize(26);
    doc.setTextColor(200, 164, 93);
    doc.text("COSMIC DOSSIER", pageW / 2, y + 40, { align: "center" });
    doc.setFont("times", "italic");
    doc.setFontSize(12);
    doc.setTextColor(232, 223, 205);
    doc.text("The architecture of who you are.", pageW / 2, y + 64, { align: "center" });
  }
  y += 154;
  doc.setTextColor(11, 13, 20);
  write(p.name || "Anonymous", 18, "italic", 4);
  if (args.dossier?.headline) write(args.dossier.headline, 13, "italic", 8);
  if (emblem) {
    const emblemW = 120;
    const emblemH = 144;
    const emblemX = (pageW - emblemW) / 2;
    ensure(emblemH + 12);
    doc.setFillColor(11, 13, 20);
    doc.rect(emblemX, y, emblemW, emblemH, "F");
    doc.addImage(emblem, "PNG", emblemX, y, emblemW, emblemH, undefined, "FAST");
    lastContentPage = doc.getNumberOfPages();
    y += emblemH + 12;
  }

  write(
    "A personal exploration of psychological patterns, perceptual preferences and self-reported experience. This educational report is not a clinical evaluation, diagnosis or substitute for professional care.",
    10,
    "italic",
    8,
  );
  rule();

  const facts: Block[] = [
    args.chart
      ? {
          heading: "Born",
          text: `${p.dob} ${p.birthTime || "(time unknown)"} — ${formatBirthLocation(p.birthPlace)}`,
        }
      : {},
    { heading: "Age", text: age !== null ? String(age) : "—" },
    args.chart
      ? {
          heading: "Sun / Moon / Rising",
          text: `${args.chart.sun} · ${args.chart.moon} · ${args.chart.rising}`,
        }
      : {},
    { heading: "MBTI", text: p.mbti || "—" },
    {
      heading: "Enneagram",
      text: p.enneagramType
        ? `${p.enneagramType}${
            isValidEnneagramWing(p.enneagramType, p.enneagramWing) ? `w${p.enneagramWing}` : ""
          }${p.enneagramInstinct ? ` · ${p.enneagramInstinct}` : ""}`
        : "—",
    },
    { heading: "Attachment style", text: p.attachment || "—" },
    {
      heading: "Big Five",
      text: p.bigFive
        ? Object.entries(p.bigFive)
            .map(([k, v]) => `${k} ${v}`)
            .join(" · ")
        : "—",
    },
  ];
  for (const f of facts) {
    if (!f.heading || !f.text || f.text === "—") continue;
    write(`${f.heading}: ${f.text}`, 11, "normal", 2);
  }

  if (args.chart) {
    ensure(65);
    y += 8;
    write("Placements", 15, "bold", 4);
    // Keep each placement intact in its own cell. Measure with the actual PDF
    // font, wrap within the cell if needed, and paginate whole rows.
    doc.setFont("times", "normal");
    doc.setFontSize(10);
    const columnGap = 16;
    const columnWidth = (width - columnGap) / 2;
    const lineHeight = 14;
    const placements = args.chart.placements.map(
      (pl) =>
        doc.splitTextToSize(
          `${pl.label} in ${pl.sign} ${pl.degree}${pl.house ? ` (H${pl.house})` : ""}${
            pl.retrograde ? " (retrograde)" : ""
          }`,
          columnWidth,
        ) as string[],
    );
    for (let i = 0; i < placements.length; i += 2) {
      const row = placements.slice(i, i + 2);
      const rowHeight = Math.max(...row.map((lines) => lines.length)) * lineHeight;
      ensure(rowHeight);
      row.forEach((lines, column) => {
        lines.forEach((line, index) => {
          doc.text(line, margin + column * (columnWidth + columnGap), y + index * lineHeight);
        });
      });
      lastContentPage = doc.getNumberOfPages();
      y += rowHeight;
    }
    y += 6;
    write(
      `Elements — ${Object.entries(args.chart.elements)
        .map(([k, v]) => `${k} ${v}`)
        .join(", ")}   |   Modalities — ${Object.entries(args.chart.modalities)
        .map(([k, v]) => `${k} ${v}`)
        .join(", ")}`,
      10,
      "normal",
      4,
    );
    write(`Chart shape — ${args.chart.chartShape}`, 10, "normal", 8);
  }

  if (args.dossier) {
    const firstParagraph = dossierParagraphs(args.dossier.synthesis)[0] ?? "";
    const synthesisOpening =
      18 + measureText("Synthesis", 16, "bold", 6) + measureText(firstParagraph, 11, "normal");
    if (synthesisOpening <= contentHeight) ensure(synthesisOpening);
    else ensure(18 + measureText("Synthesis", 16, "bold", 6) + 3 * 11 * 1.4);
    rule();
    write("Synthesis", 16, "bold", 6);
    write(args.dossier.synthesis, 11, "normal", 10);
    if (args.dossier.dominantTraits.length) {
      write(
        (args.chart && !p.mbti && !p.enneagramType && !p.attachment && !p.bigFive
          ? "Symbolic chart themes: "
          : "Dominant traits: ") + args.dossier.dominantTraits.join(" · "),
        11,
        "italic",
        10,
      );
    }
    if (p.evolutionary) {
      const scoreBar = (id: string, value: number, distress = false) => {
        ensure(23);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(30, 41, 59);
        doc.text(SCALE_DEFINITIONS[id as ScaleId]?.label ?? id, margin, y);
        doc.text(value.toFixed(1), pageW - margin, y, { align: "right" });
        doc.setFillColor(232, 234, 239);
        doc.rect(margin, y + 4, width, 5, "F");
        doc.setFillColor(distress ? 100 : 181, distress ? 116 : 154, distress ? 139 : 96);
        doc.rect(margin, y + 4, width * Math.max(0, Math.min(1, (value - 20) / 65)), 5, "F");
        lastContentPage = doc.getNumberOfPages();
        y += 23;
      };
      ensure(440);
      sectionHeading("Evolutionary Personality Profile");
      write(
        "Provisional T-scores (display scale 20–85); hypothetical reference parameters, not population norms or diagnostic thresholds.",
        10,
        "normal",
        5,
      );
      if (p.evolutionary.flagged)
        write("Response-quality indicators warrant caution.", 10, "italic", 5);
      for (const [id, value] of Object.entries(p.evolutionary.personality)) scoreBar(id, value);
      ensure(145);
      sectionHeading("Motivational Polarities");
      for (const [id, value] of Object.entries(p.evolutionary.polarities)) {
        ensure(26);
        write(
          formatDossierLabel(id, " / ") + ": " + (value > 0 ? "+" : "") + value.toFixed(1),
          10,
          "normal",
          0,
        );
        doc.setFillColor(232, 234, 239);
        doc.rect(margin, y, width, 5, "F");
        const center = margin + width / 2;
        const offset = (Math.max(-1, Math.min(1, value / 65)) * width) / 2;
        doc.setFillColor(181, 154, 96);
        doc.rect(Math.min(center, center + offset), y, Math.abs(offset), 5, "F");
        doc.setDrawColor(30, 41, 59);
        doc.line(center, y - 2, center, y + 7);
        y += 12;
      }
      write(
        "Positive contrasts favor pleasure, active and self; negative contrasts favor pain, passive and other.",
        10,
        "normal",
        5,
      );
      ensure(165);
      sectionHeading("Recent Distress at Assessment Completion");
      for (const [id, value] of Object.entries(p.evolutionary.distress))
        write(formatDossierLabel(id) + ": " + value.toFixed(1), 11, "normal", 3);
      write(
        "These scores describe the two weeks preceding assessment completion, not enduring personality.",
        10,
        "normal",
        8,
      );
    }
    if (p.psy5) {
      const summary = p.psy5;
      const scaleNote =
        "Normalized response scores, not percentiles. Higher Disinhibition / Constraint scores indicate greater disinhibition.";
      const facets = summary.facets.map(
        (facet) =>
          `${facet.name} (${psy5ScoreLabel(facet)})` +
          (summary.flaggedChecks.length ? "" : ` — ${psy5FacetDescription(facet)}`),
      );
      const validity = psy5ValidityNote(summary);
      const measure = (text: string, size: number, style: "normal" | "bold", indent = 0) => {
        doc.setFont("times", style);
        doc.setFontSize(size);
        return doc.splitTextToSize(text, width - indent).length * size * 1.4;
      };
      // jsPDF does not use CSS pagination. Reserve the complete measured block
      // before drawing so every label, bar and facet stays on the same page.
      const facetHeight = facets.length
        ? facets.reduce((total, facet) => total + measure(facet, 10, "normal", 14) + 4, 0)
        : measure("No individual facets reached the Elevated or High bands.", 10, "normal") + 4;
      const requiredHeight =
        9 +
        measure(PSY5_TITLE, 14, "bold") +
        7 +
        measure(PSY5_CAPTION, 10, "normal") +
        5 +
        measure(scaleNote, 10, "normal") +
        6 +
        summary.domains.length * 23 +
        9 +
        measure("Top Facet Highlights", 14, "bold") +
        7 +
        facetHeight +
        measure(validity, 10, "normal") +
        8 +
        20;
      ensure(requiredHeight);
      sectionHeading(PSY5_TITLE);
      write(PSY5_CAPTION, 10, "normal", 5);
      write(scaleNote, 10, "normal", 6);
      for (const score of summary.domains) {
        ensure(23);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(30, 41, 59);
        doc.text(PSY5_DOMAIN_LABELS[score.domain], margin, y);
        doc.text(psy5ScoreLabel(score), pageW - margin, y, { align: "right" });
        doc.setFillColor(232, 234, 239);
        doc.rect(margin, y + 4, width, 5, "F");
        doc.setFillColor(200, 164, 93);
        doc.rect(margin, y + 4, (width * score.percentage) / 100, 5, "F");
        lastContentPage = doc.getNumberOfPages();
        y += 23;
      }
      doc.setTextColor(0, 0, 0);
      sectionHeading("Top Facet Highlights");
      if (facets.length) {
        for (const facet of facets) write("• " + facet, 10, "normal", 4);
      } else {
        write("No individual facets reached the Elevated or High bands.", 10, "normal", 4);
      }
      write(validity, 10, "normal", 8);
    }
    for (const s of args.dossier.sections) {
      if (s.title === "The Integrated Read") {
        doc.setFont("times", "normal");
        doc.setFontSize(11);

        const paragraphs = dossierParagraphs(s.body);

        const lines = paragraphs.reduce(
          (total, paragraph) => total + doc.splitTextToSize(paragraph, width).length,
          0,
        );

        const requiredHeight = lines * 15.4 + paragraphs.length * 10 + 68;

        if (requiredHeight <= pageH - margin * 2) {
          ensure(requiredHeight);
        }
      }

      ensureCompactLens(s.title, s.body, s.footer);
      ensureSectionOpening(s.title, s.body);
      sectionHeading(s.title);
      writeSectionBody(s.body, s.footer);
    }
  }

  if (args.synastry) {
    doc.addPage();
    y = margin;
    write("SYNASTRY", 24, "bold", 6);
    write(
      `${p.name || "Person 1"} & ${args.partner?.name || "Person 2"} — ${args.synastry.headline}`,
      13,
      "italic",
      8,
    );
    rule();
    write(
      "This reading explores possible relationship dynamics using the available self-reported psychological preferences and, where included, symbolic astrological interpretations. It does not predict compatibility or relationship outcomes.",
      10,
      "italic",
      8,
    );
    write(args.synastry.synthesis, 11, "normal", 10);
    for (const s of args.synastry.sections) {
      const body = s.body
        .replace(
          "Read this synthesis as an interpretive map of relationship dynamics across self-report and symbolic frameworks rather than a prediction of compatibility or relationship outcomes.",
          "",
        )
        .trim();
      ensureSectionOpening(s.title, body);
      sectionHeading(s.title);
      writeSectionBody(body, s.footer);
    }
  }

  const about = [
    "Cosmic Dossier integrates completed self-report assessments and descriptive interpretations for educational and reflective purposes. Results describe reported experiences and preferences rather than independently verified psychological characteristics.",
    "Assessment scores are not diagnoses. Original perceptual inventories are exploratory instruments, and their scores are not population percentiles or measures of psychological ability. Astrological interpretations, when included, are symbolic rather than scientific psychological evidence.",
  ];
  const aboutNotice =
    "This report does not replace individualized assessment, diagnosis or treatment by a qualified mental health professional.";
  // Measure all footer copy before printing. Use a tighter rule/heading and
  // paragraph spacing so the disclaimer cannot become an isolated final page.
  const aboutRuleGap = 14;
  const aboutHeight =
    aboutRuleGap +
    2 +
    measureText("About This Dossier", 14, "bold", 3) +
    about.reduce((sum, text) => sum + measureText(text, 10, "normal", 2), 0) +
    measureText(aboutNotice, 10, "italic", 0);
  ensure(aboutHeight);
  doc.setDrawColor(200, 164, 93);
  doc.line(margin, y, pageW - margin, y);
  y += aboutRuleGap;
  sectionHeading("About This Dossier", true);
  for (const text of about) write(text, 10, "normal", 2);
  write(aboutNotice, 10, "italic", 0);

  // A spacing-only overflow must not leave a blank trailing page.
  while (doc.getNumberOfPages() > lastContentPage) {
    doc.deletePage(doc.getNumberOfPages());
  }

  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setDrawColor(200, 164, 93);
    doc.setLineWidth(0.5);
    doc.line(margin, pageH - 40, pageW - margin, pageH - 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(112, 83, 37);
    doc.text("COSMIC DOSSIER  |  cosmicdossier.com", margin, pageH - 27);
    doc.text(`${page} / ${totalPages}`, pageW - margin, pageH - 27, { align: "right" });
    if (page > 1) {
      doc.text("COSMIC DOSSIER", margin, 29);
      doc.line(margin, 36, pageW - margin, 36);
    }
  }

  return doc;
}

export async function downloadDossierPdf(args: DossierPdfArgs) {
  const doc = await buildDossierPdf(args);
  doc.save(
    `cosmic-dossier-${(args.person.name || "report").toLowerCase().replace(/\s+/g, "-")}.pdf`,
  );
}
