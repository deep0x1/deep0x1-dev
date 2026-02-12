"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Icon from "./Icon";

type PreProps = {
  title?: string;
  children: React.ReactNode;
};

export default function Code({ title = "Code", children }: PreProps) {
  const [isCopied, setIsCopied] = useState(false);
  const preRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    if (preRef.current) {
      const text = preRef.current.innerText;
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1000);
    }
  };

  return (
    <div
      className={cn("w-full flex flex-col gap-0", "rounded-xl overflow-hidden", "border border-gr-900")}
    >
      <div className={cn("w-full flex justify-between px-4 py-2", "bg-bg-500 border-b border-gr-900")}>
        <div className="text-fg-500 text-sm leading-6">{title}</div>
        <button onClick={handleCopy}>
          <Icon className="text-fg-500" iconSlug={isCopied ? "copyCheck" : "copy"} />
        </button>
      </div>
      <div
        ref={preRef}
        className={cn(
          "p-4 m-0 overflow-x-auto",
          "rounded-none border-0 bg-transparent",
          "text-base leading-6"
        )}
      >
        {children}
      </div>
    </div>
  );
}
