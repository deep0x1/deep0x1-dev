import { cn } from "@/lib/utils";
import Block from "./Block";
import { HorizontalLineSVG } from "../ui/LineSVG";
import FooterLink from "../ui/FooterLink";

type FooterProps = {
  className?: string;
};

export default function Footer({ className }: FooterProps) {
  return (
    <Block wide={true}>
      <div
        className={cn(
          "w-full",
          "flex flex-col items-start justify-start",
          "gap-10",
          className,
        )}
      >
        <div
          className={cn(
            "w-full",
            "flex flex-col items-start justify-start",
            "gap-2",
          )}
        >
          <div className="text-fg-900 text-base font-semibold leading-6">
            Deep0x1
          </div>
          <div
            className={cn(
              "w-full",
              "flex flex-col items-start justify-start",
              "gap-4 md:flex-row md:justify-between",
            )}
          >
            <div className="flex flex-col align-start justify-start">
              <div className="text-base leading-6 text-fg-500">
                Design and code by Dipankar Singh
              </div>
              <FooterLink
                href="https://github.com/deep0x1/"
                title="Source code at Github"
              />
              <FooterLink href="/rss" title="Follow via RSS" />
            </div>

            <div
              className={cn(
                "flex flex-col items-start justify-start",
                "md:items-end",
              )}
            >
              <FooterLink
                href="mailto:dipankar@deep0x1.dev"
                title="dipankar@deep0x1.dev"
              />
              <FooterLink href="https://github.com/deep0x1/" title="GitHub" />
              <FooterLink
                href="https://www.linkedin.com/in/deep0x1"
                title="LinkedIn"
              />
            </div>
          </div>
        </div>
        <div className="text-base leading-6 text-fg-500">© 2025</div>
      </div>
      <HorizontalLineSVG align="bottom" />
    </Block>
  );
}
