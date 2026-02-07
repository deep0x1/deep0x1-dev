import { cn } from "@/lib/utils";

type ProfileMetaProps = {
  name: string;
  title: string;
};

export default function ProfileMeta({ name, title }: ProfileMetaProps) {
  return (
    <div className={cn("flex flex-col items-start justify-start gap-0")}>
      <div className={cn("text-xl leading-7 text-fg-900 font-semibold")}>
        {name}
      </div>
      <div className={cn("text-base leading-6 text-fg-500")}>{title}</div>
    </div>
  );
}
