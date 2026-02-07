import { IconMap } from "./IconSet";

export type IconSlugType = keyof typeof IconMap;

type IconProps = {
  iconSlug: IconSlugType;
  className?: string;
};

export default function Icon({ iconSlug, className }: IconProps) {
  const Icon = IconMap[iconSlug];
  return <Icon className={className} />;
}
