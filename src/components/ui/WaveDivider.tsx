interface WaveDividerProps {
  variant: "hero" | "to-charcoal" | "to-black";
  className?: string;
}

export function WaveDivider({ variant, className = "" }: WaveDividerProps) {
  if (variant === "to-charcoal") {
    return (
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[80px] sm:h-[100px] overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1280 140"
          preserveAspectRatio="none"
          className="h-full w-full block -scale-x-100 -scale-y-100"
        >
          <path
            d="M0 51.76c36.21-2.25 77.57-3.58 126.42-3.58 320 0 320 57 640 57 271.15 0 312.58-40.91 513.58-53.4V0H0z"
            fill="#fde047"
            fillOpacity="0.2"
          />
          <path
            d="M0 24.31c43.46-5.69 94.56-9.25 158.42-9.25 320 0 320 89.24 640 89.24 256.13 0 307.28-57.16 481.58-80V0H0z"
            fill="#111111"
            fillOpacity="0.6"
          />
          <path
            d="M0 0v3.4C28.2 1.6 59.4.59 94.42.59c320 0 320 84.3 640 84.3 285 0 316.17-66.85 545.58-81.49V0z"
            fill="#111111"
          />
        </svg>
      </div>
    );
  }

  const isHero = variant === "hero";
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 ${isHero ? "z-10" : "z-[1]"} h-[80px] sm:h-[100px] overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1280 140"
        preserveAspectRatio="none"
        className={`h-full w-full block ${isHero ? "-scale-x-100" : ""}`}
      >
        <path
          d="M1280 3.4C1050.59 18 1019.4 84.89 734.42 84.89c-320 0-320-84.3-640-84.3C59.4.59 28.2 1.6 0 3.4V140h1280z"
          fill="#fde047"
          fillOpacity={isHero ? "0.22" : "0.2"}
        />
        <path
          d="M0 24.31c43.46-5.69 94.56-9.25 158.42-9.25 320 0 320 89.24 640 89.24 256.13 0 307.28-57.16 481.58-80V140H0z"
          fill="#000000"
          fillOpacity="0.6"
        />
        <path
          d="M1280 51.76c-201 12.49-242.43 53.4-513.58 53.4-320 0-320-57-640-57-48.85.01-90.21 1.35-126.42 3.6V140h1280z"
          fill="#000000"
        />
      </svg>
    </div>
  );
}
