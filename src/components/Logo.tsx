import Link from "next/link";

type LogoProps = {
  /** Visual height of the mark. */
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Kept for call-site compatibility; mask-based logo does not need image priority. */
  priority?: boolean;
  linked?: boolean;
};

const sizes = {
  sm: { height: 28, width: 112, className: "h-7 w-[7rem]" },
  md: { height: 36, width: 144, className: "h-9 w-[9rem]" },
  lg: { height: 56, width: 224, className: "h-12 w-[14rem] md:h-14 md:w-[16rem]" },
} as const;

export function Logo({
  size = "md",
  className = "",
  linked = true,
}: LogoProps) {
  const dims = sizes[size];

  const mark = (
    <span
      role="img"
      aria-label="Cratus"
      className={`inline-block bg-brand-red ${dims.className}`}
      style={{
        WebkitMaskImage: "url(/brand/cratus-logo-white.png)",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        WebkitMaskSize: "contain",
        maskImage: "url(/brand/cratus-logo-white.png)",
        maskRepeat: "no-repeat",
        maskPosition: "left center",
        maskSize: "contain",
      }}
    />
  );

  if (!linked) {
    return <span className={`inline-flex items-center ${className}`}>{mark}</span>;
  }

  return (
    <Link
      href="/"
      aria-label="Cratus home"
      className={`relative inline-flex items-center ${className}`}
    >
      {mark}
    </Link>
  );
}
