import type { ArticleIllustration } from "@/lib/article-illustrations";

export function ArticleFigure({ illustration }: { illustration: ArticleIllustration }) {
  return (
    <figure className="mx-auto my-8 min-w-0">
      <a
        href={illustration.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full-size illustration: ${illustration.alt}`}
        className="block rounded-lg transition-opacity hover:opacity-90"
      >
        <img
          src={illustration.src}
          alt={illustration.alt}
          width={illustration.width}
          height={illustration.height}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full rounded-lg"
        />
        <span className="mt-2 block text-center text-xs text-primary/80">
          View full-size illustration ↗
        </span>
      </a>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
        {illustration.caption}
      </figcaption>
    </figure>
  );
}
