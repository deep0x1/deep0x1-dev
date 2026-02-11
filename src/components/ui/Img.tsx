import { cn } from "@/lib/utils";
import Image from "next/image";

type ImgProps = {
  src: string;
  alt?: string;
  className?: string;
};

export default function Img({ src, alt = "image", className }: ImgProps) {
  return (
    <Image
      className={cn("w-full h-auto rounded-xl", className)}
      src={src}
      alt={alt}
      width={0}
      height={0}
      sizes="100vw"
    ></Image>
  );
}
