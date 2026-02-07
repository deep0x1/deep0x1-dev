"use client";

import { cn } from "@/lib/utils";
import ProfileMeta from "../ui/ProfileMeta";
import ToggleButton from "./ToggleButton";

type ProfileProps = {
  isActive: boolean;
  handleToggle: () => void;
};

export default function Profile({ isActive, handleToggle }: ProfileProps) {
  return (
    <div className={cn("w-full flex items-center justify-between")}>
      <ProfileMeta
        name="Dipankar Singh"
        title="Self taught almost at everything."
      />
      <ToggleButton
        className={cn("md:hidden")}
        isActive={isActive}
        handleToggle={handleToggle}
      />
    </div>
  );
}
