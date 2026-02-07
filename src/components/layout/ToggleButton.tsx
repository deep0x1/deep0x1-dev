"use client";

import IconButton from "../ui/IconButton";

type ToggleButtonProps = {
  isActive: boolean;
  className?: string;
  handleToggle: () => void;
};

export default function ToggleButton({
  isActive,
  className,
  handleToggle,
}: ToggleButtonProps) {
  return (
    <IconButton
      iconSlug={isActive ? "cross" : "bar"}
      onClick={handleToggle}
      className={className}
    />
  );
}
