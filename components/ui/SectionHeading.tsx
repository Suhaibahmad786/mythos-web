type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
  centered?: boolean;
  withDividers?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  withDividers = false,
}: SectionHeadingProps) {
  const alignment = centered ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <div className="mb-3 flex items-center gap-3">
          {withDividers ? <span className="h-px flex-1 bg-mythos-accent-gold/20" aria-hidden /> : null}
          <p className="text-app-12 font-semibold tracking-app-12 uppercase text-mythos-accent-gold">
            {eyebrow}
          </p>
          {withDividers ? <span className="h-px flex-1 bg-mythos-accent-gold/20" aria-hidden /> : null}
        </div>
      ) : null}
      <h2 className="font-heading text-app-32 leading-tight text-mythos-text-primary md:text-app-34">
        {title}
      </h2>
      <p className="mt-4 text-app-16 leading-app-24 text-mythos-text-secondary md:text-app-18 md:leading-app-28">
        {description}
      </p>
    </div>
  );
}
