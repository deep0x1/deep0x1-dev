import { cn } from "@/lib/utils";

type YProps = {
  align: "left" | "right";
  className?: string;
};

type XProps = {
  align: "top" | "bottom";
  wide?: boolean;
  className?: string;
};

type ThumbnailSVGProps = {
  align: "top" | "bottom" | "left" | "right";
  className?: string;
};

export function VerticalLineSVG({ align, className }: YProps) {
  return (
    <svg
      width="1"
      height="100%"
      viewBox="0 0 1 100"
      preserveAspectRatio="none"
      className={cn(
        "absolute pointer-events-none",
        "top-0",
        align == "left" && "left-0",
        align == "right" && "right-0",
        "h-full text-gr-900 z-100",
        className,
      )}
    >
      <line
        x1="0.5"
        y1="0"
        x2="0.5"
        y2="100"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="6 6"
        vectorEffect="non-scaling-stroke"
      ></line>
    </svg>
  );
}

export function HorizontalLineSVG({ align, wide = true, className }: XProps) {
  return (
    <svg
      width="100%"
      height="1"
      viewBox="0 0 1 100"
      preserveAspectRatio="none"
      className={cn(
        "hor-line-svg",
        "absolute pointer-events-none",
        "-translate-x-1/2",
        "left-1/2",
        align == "top" && "top-0",
        align == "bottom" && "bottom-0",
        wide ? "w-screen" : "w-full",
        "text-gr-900 z-100",
        className,
      )}
    >
      <line
        x1="0"
        y1="0.5"
        x2="100"
        y2="0.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="6 6"
        vectorEffect="non-scaling-stroke"
      ></line>
    </svg>
  );
}

export function ThumbnailLineSVG({ align, className }: ThumbnailSVGProps) {
  if (align == "top" || align == "bottom") {
    return (
      <HorizontalLineSVG
        align={align}
        wide={true}
        className={cn(
          "absolute",
          align == "top" && "-top-8",
          align == "bottom" && "-bottom-8",
          "left-1/2 -translate-x-1/2",
          className,
        )}
      />
    );
  } else {
    return (
      <VerticalLineSVG
        align={align}
        className={cn(
          "absolute",
          align == "right" && "-right-8",
          align == "left" && "-left-8",
          "top-1/2 -translate-y-1/2 h-screen",
          className,
        )}
      />
    );
  }
}
