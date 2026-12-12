export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={
        align === "center"
          ? `mx-auto max-w-2xl text-center ${className ?? ""}`
          : `max-w-2xl ${className ?? ""}`
      }
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold tracking-widest text-brand uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl lg:text-[2.1rem] lg:leading-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
