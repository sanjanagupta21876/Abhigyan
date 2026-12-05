import { Reveal } from "./MotionPrimitives";

interface SectionHeadingProps {
  eyebrow: string;
  titlePrimary: string;
  titleAccent?: string;
  description?: string;
  align?: "left" | "center";
  accentBar?: boolean;
}

export function SectionHeading({
  eyebrow,
  titlePrimary,
  titleAccent,
  description,
  align = "left",
  accentBar = true,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <Reveal className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D88420] ${
          isCentered ? "justify-center" : ""
        }`}
      >
        {accentBar && (
          <span className="h-[2px] w-6 rounded-full bg-[#F09A35]" aria-hidden="true" />
        )}
        <span>{eyebrow}</span>
      </div>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#2469B5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {titlePrimary}{" "}
        {titleAccent && (
          <span className="text-[#F09A35]">{titleAccent}</span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
