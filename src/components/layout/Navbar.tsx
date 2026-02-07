"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import Profile from "./Profile";
import NavLinks from "./NavLinks";
import Block from "./Block";

export default function Navbar() {
  const [isActive, setIsActive] = useState(false);
  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <>
      <Block wide={true}>
        <div className={cn("w-full flex items-center justify-between")}>
          <Profile isActive={isActive} handleToggle={handleToggle} />
          <NavLinks className={cn("hidden md:flex")} />
        </div>
      </Block>
      <Block
        className={cn(isActive ? "flex" : "hidden", "md:hidden")}
        wide={true}
      >
        <NavLinks className={cn("justify-between")} />
      </Block>
    </>
  );
}
