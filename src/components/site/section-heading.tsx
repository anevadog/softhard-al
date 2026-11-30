type SectionHeadingProps = {
  as?: "h1" | "h2";
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  as = "h2",
  id,
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";
  const Heading = as;

  return (
    <div className={`flex flex-col ${alignment} ${className ?? ""}`}>
      <span className="inline-flex items-center rounded-full border border-[#dfe6dc] bg-[#f7f9f4] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#627064]">
        {eyebrow}
      </span>
      <Heading
        id={id}
        className="mt-5 text-balance text-3xl font-semibold tracking-[-.04em] text-[#17231c] sm:text-5xl"
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-[#68746c] sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
