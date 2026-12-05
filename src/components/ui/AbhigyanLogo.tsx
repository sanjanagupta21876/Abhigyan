import Image from "next/image";

interface AbhigyanLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

export function AbhigyanLogo({
  variant = "dark",
  size = "md",
}: AbhigyanLogoProps) {
  const isLight = variant === "light";
  const iconSize = size === "sm" ? "h-8" : "h-9 sm:h-10";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Image
        src={
          isLight
            ? "/images/brand/abhigyan-emblem-white.png"
            : "/images/brand/abhigyan-emblem.png"
        }
        alt=""
        width={48}
        height={39}
        priority={!isLight}
        className={`${iconSize} w-auto object-contain`}
      />
      <span
        className={`h-7 w-px ${isLight ? "bg-white/30" : "bg-[#2469B5]/25"}`}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-[0.06em] sm:text-[1.2rem] ${
            isLight ? "text-white" : "text-[#2469B5]"
          }`}
        >
          ABHIGYAN
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? "text-[#E5F1FF]/85" : "text-[#2469B5]/80"
          }`}
        >
          Learning &amp; Leadership
        </span>
      </span>
    </span>
  );
}
