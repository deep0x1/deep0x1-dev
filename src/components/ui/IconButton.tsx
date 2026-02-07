import { cn } from "@/lib/utils";
import Icon, { IconSlugType } from "./Icon";

type IconButtonProps = {
  iconSlug: IconSlugType;
  className?: string;
  onClick?: () => void;
};

export default function IconButton({
  iconSlug,
  className,
  onClick,
}: IconButtonProps) {
  return (
    <button
      className={cn(
        "w-10 h-10",
        "flex items-center justify-center",
        "cursor-pointer rounded-full",
        "text-fg-500 bg-bg-500",
        className,
      )}
      onClick={onClick}
    >
      <Icon iconSlug={iconSlug} />
    </button>
  );
}
